#!/usr/bin/env node
/**
 * 店家營業狀態盤點
 *
 * 從 HexSchool API 取得所有上架店家，取出各店的 Google place_id，
 * 向 Google Places 查詢目前的營業狀態，輸出報告到 reports/。
 *
 * 用法：
 *   pnpm check:cafes              實際查詢 Google（會用到 Places API 額度）
 *   pnpm check:cafes --dry-run    只檢查店家資料與 place_id，不呼叫 Google
 *
 * 環境變數（由 node --env-file=.env 載入，腳本不會印出任何值）：
 *   VITE_API、VITE_API_PATH       HexSchool API
 *   GOOGLE_PLACES_SERVER_KEY      建議：另建一把「不設網站限制、只開 Places API」的金鑰
 *   VITE_GOOGLE_MAP_API_KEY       沒有上面那把時的備援（若設了網站限制會被 Google 拒絕）
 *
 * 其他選項：
 *   --products-file <path>        改從本機 JSON 讀店家清單（測試用）
 *   --api <new|legacy>            指定 Places API 版本，預設先試新版、失敗再退回舊版
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const DRY_RUN = flag('--dry-run');
const PRODUCTS_FILE = option('--products-file');
const FORCED_API = option('--api');
const KEY = process.env.GOOGLE_PLACES_SERVER_KEY || process.env.VITE_GOOGLE_MAP_API_KEY || '';
const DELAY_MS = 150;

const STATUS_LABEL = {
  OPERATIONAL: '營業中',
  CLOSED_TEMPORARILY: '暫停營業',
  CLOSED_PERMANENTLY: '永久歇業',
  NOT_FOUND: 'Google 查不到',
  NO_PLACE_ID: '沒有 place_id',
  UNKNOWN: '狀態不明',
  ERROR: '查詢失敗',
  SKIPPED: '未查詢（dry-run）',
};
const STATUS_ORDER = [
  'CLOSED_PERMANENTLY', 'CLOSED_TEMPORARILY', 'NOT_FOUND', 'NO_PLACE_ID',
  'ERROR', 'UNKNOWN', 'OPERATIONAL', 'SKIPPED',
];

/** 任何要印出或寫入檔案的訊息都先經過這裡，避免金鑰或 API 路徑外洩 */
function redact(text) {
  let out = String(text ?? '');
  for (const secret of [KEY, process.env.VITE_API_PATH, process.env.VITE_API]) {
    if (secret) out = out.split(secret).join('***');
  }
  return out;
}

class FatalError extends Error {}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function loadProducts() {
  if (PRODUCTS_FILE) {
    const raw = JSON.parse(await readFile(path.resolve(PRODUCTS_FILE), 'utf8'));
    return Array.isArray(raw) ? raw : Object.values(raw.products ?? {});
  }
  const { VITE_API, VITE_API_PATH } = process.env;
  if (!VITE_API || !VITE_API_PATH) {
    throw new FatalError('缺少 VITE_API 或 VITE_API_PATH，請確認 .env 已設定。');
  }
  let res;
  try {
    res = await fetch(`${VITE_API}/api/${VITE_API_PATH}/products/all`);
  } catch {
    throw new FatalError('連不上 HexSchool API，請檢查網路或 VITE_API。');
  }
  if (!res.ok) throw new FatalError(`HexSchool API 回應 HTTP ${res.status}。`);
  const data = await res.json();
  if (!data.success) throw new FatalError('HexSchool API 回傳 success: false。');
  // products 可能是陣列，也可能是以 id 為 key 的物件
  return Array.isArray(data.products) ? data.products : Object.values(data.products ?? {});
}

/** 從店家資料裡取出後台當年貼上的 Google Place 快照 */
function readSnapshot(product) {
  if (!product.place_json) return { placeId: null, problem: '沒有 place_json' };
  let parsed;
  try {
    parsed = typeof product.place_json === 'string'
      ? JSON.parse(product.place_json)
      : product.place_json;
  } catch {
    return { placeId: null, problem: 'place_json 不是合法的 JSON' };
  }
  const result = parsed?.result ?? parsed ?? {};
  if (!result.place_id) return { placeId: null, problem: 'place_json 裡沒有 place_id' };
  return {
    placeId: result.place_id,
    snapshotName: result.name ?? null,
    snapshotStatus: result.business_status ?? null,
    snapshotAddress: result.formatted_address ?? null,
  };
}

async function queryNew(placeId) {
  const res = await fetch(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=zh-TW`,
    {
      headers: {
        'X-Goog-Api-Key': KEY,
        'X-Goog-FieldMask': 'id,displayName,businessStatus,googleMapsUri',
      },
    },
  );
  const body = await res.json().catch(() => ({}));
  if (res.ok) {
    return {
      status: body.businessStatus ?? 'UNKNOWN',
      currentName: body.displayName?.text ?? null,
      currentPlaceId: body.id ?? placeId,
      mapsUrl: body.googleMapsUri ?? null,
    };
  }
  const code = body.error?.status ?? `HTTP_${res.status}`;
  const message = body.error?.message ?? '';
  const reasons = (body.error?.details ?? []).map((d) => d.reason).filter(Boolean);
  const keyProblem = reasons.some((r) => /API_KEY|SERVICE_DISABLED|BILLING|REFERRER|IP_ADDRESS/.test(r));
  if (res.status === 404 || code === 'NOT_FOUND') return { status: 'NOT_FOUND' };
  if (res.status === 400 && !keyProblem) {
    return { status: 'NOT_FOUND', note: `place_id 格式無效或已失效（${message}）` };
  }
  if (keyProblem || res.status === 403 || res.status === 401) {
    const err = new Error(message);
    err.denied = true;
    throw err;
  }
  if (res.status === 429) throw new FatalError('Google 回應超過額度（429），請稍後再試。');
  return { status: 'ERROR', note: `${code} ${message}`.trim() };
}

async function queryLegacy(placeId) {
  const url = new URL('https://maps.googleapis.com/maps/api/place/details/json');
  url.searchParams.set('place_id', placeId);
  url.searchParams.set('fields', 'place_id,name,business_status,url');
  url.searchParams.set('language', 'zh-TW');
  url.searchParams.set('key', KEY);
  const res = await fetch(url);
  const body = await res.json().catch(() => ({}));
  switch (body.status) {
    case 'OK':
      return {
        status: body.result?.business_status ?? 'UNKNOWN',
        currentName: body.result?.name ?? null,
        currentPlaceId: body.result?.place_id ?? placeId,
        mapsUrl: body.result?.url ?? null,
      };
    case 'NOT_FOUND':
    case 'ZERO_RESULTS':
      return { status: 'NOT_FOUND' };
    case 'INVALID_REQUEST':
      return { status: 'NOT_FOUND', note: 'place_id 格式無效或已失效' };
    case 'REQUEST_DENIED': {
      const err = new Error(body.error_message ?? 'REQUEST_DENIED');
      err.denied = true;
      throw err;
    }
    case 'OVER_QUERY_LIMIT':
      throw new FatalError('Google 回應超過額度（OVER_QUERY_LIMIT），請稍後再試。');
    default:
      return { status: 'ERROR', note: `${body.status ?? `HTTP_${res.status}`} ${body.error_message ?? ''}`.trim() };
  }
}

function deniedHelp(newMsg, legacyMsg) {
  return [
    'Google 拒絕了這把金鑰，沒有查到任何店家。',
    newMsg ? `  Places API (New)：${redact(newMsg)}` : null,
    legacyMsg ? `  Places API（舊版）：${redact(legacyMsg)}` : null,
    '',
    '常見原因與處理：',
    '  0. 金鑰本身無效或已刪除 → 確認 .env 裡的值是最新的。',
    '  1. 金鑰設了「網站（HTTP referrer）」限制 → 這類金鑰不能從腳本呼叫 Places。',
    '     請在 Google Cloud Console 另建一把金鑰：應用程式限制選「無」或「IP 位址」，',
    '     API 限制只勾 Places API，然後在 .env 加一行 GOOGLE_PLACES_SERVER_KEY=新金鑰。',
    '  2. 專案沒有啟用 Places API (New) → 到「API 和服務 > 程式庫」啟用。',
    '  3. 專案沒有綁定帳單帳戶。',
  ].filter((line) => line !== null).join('\n');
}

/** 回傳查詢函式；第一次呼叫時決定用新版還是舊版 API */
function createQuerier() {
  let mode = FORCED_API ?? null;
  return {
    get mode() { return mode; },
    async query(placeId) {
      if (mode === 'new') return queryNew(placeId);
      if (mode === 'legacy') return queryLegacy(placeId);
      let newMsg;
      try {
        const result = await queryNew(placeId);
        mode = 'new';
        return result;
      } catch (err) {
        if (!err.denied) throw err;
        newMsg = err.message;
      }
      try {
        const result = await queryLegacy(placeId);
        mode = 'legacy';
        return result;
      } catch (err) {
        if (!err.denied) throw err;
        throw new FatalError(deniedHelp(newMsg, err.message));
      }
    },
  };
}

function toMarkdown(rows, meta) {
  const counts = {};
  for (const row of rows) counts[row.status] = (counts[row.status] ?? 0) + 1;
  const lines = [
    `# 店家營業狀態盤點（${meta.date}）`,
    '',
    `- 店家總數：${rows.length}（只含 HexSchool API 上「已啟用」的店家）`,
    `- 查詢方式：${meta.mode}`,
    '',
    '## 總覽',
    '',
    '| 狀態 | 家數 |',
    '|---|---|',
    ...STATUS_ORDER.filter((s) => counts[s]).map((s) => `| ${STATUS_LABEL[s]} | ${counts[s]} |`),
    '',
  ];
  for (const status of STATUS_ORDER) {
    const group = rows.filter((row) => row.status === status);
    if (group.length === 0) continue;
    lines.push(`## ${STATUS_LABEL[status]}（${group.length}）`, '');
    lines.push('| 店名 | 地區 | 分類 | Google 目前名稱 | 備註 | 地圖 |', '|---|---|---|---|---|---|');
    for (const row of group) {
      const cell = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
      lines.push(`| ${cell(row.title)} | ${cell(row.area)} | ${cell(row.category)} | ${cell(row.currentName)} | ${cell(row.notes.join('；'))} | ${row.mapsUrl ? `[開啟](${row.mapsUrl})` : ''} |`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

async function main() {
  if (FORCED_API && !['new', 'legacy'].includes(FORCED_API)) {
    throw new FatalError('--api 只接受 new 或 legacy。');
  }
  if (!DRY_RUN && !KEY) {
    throw new FatalError('找不到 Google 金鑰：請在 .env 設定 GOOGLE_PLACES_SERVER_KEY（或 VITE_GOOGLE_MAP_API_KEY）。');
  }

  const products = await loadProducts();
  console.log(`取得 ${products.length} 家店${DRY_RUN ? '（dry-run，不呼叫 Google）' : ''}`);

  const querier = createQuerier();
  const rows = [];
  for (const [index, product] of products.entries()) {
    const snap = readSnapshot(product);
    const row = {
      productId: product.id,
      title: product.title,
      area: product.area ?? '',
      category: product.category ?? '',
      placeId: snap.placeId,
      snapshotName: snap.snapshotName ?? null,
      status: 'SKIPPED',
      currentName: null,
      currentPlaceId: null,
      mapsUrl: null,
      notes: [],
    };
    if (!snap.placeId) {
      row.status = 'NO_PLACE_ID';
      row.notes.push(snap.problem);
    } else if (!DRY_RUN) {
      try {
        const result = await querier.query(snap.placeId);
        row.status = STATUS_LABEL[result.status] ? result.status : 'UNKNOWN';
        row.currentName = result.currentName ?? null;
        row.currentPlaceId = result.currentPlaceId ?? null;
        row.mapsUrl = result.mapsUrl ?? null;
        if (result.note) row.notes.push(redact(result.note));
        if (row.currentPlaceId && row.currentPlaceId !== snap.placeId) {
          row.notes.push('Google 已更換 place_id，需更新');
        }
      } catch (err) {
        if (err instanceof FatalError) throw err;
        row.status = 'ERROR';
        row.notes.push(err.denied ? redact(err.message) : '網路或連線錯誤');
      }
      await sleep(DELAY_MS);
    }
    rows.push(row);
    console.log(`  [${String(index + 1).padStart(2, ' ')}/${products.length}] ${STATUS_LABEL[row.status]}  ${row.title}`);
  }

  const date = new Date().toISOString().slice(0, 10);
  const mode = DRY_RUN
    ? 'dry-run（未呼叫 Google）'
    : querier.mode === 'legacy' ? 'Places API（舊版）' : 'Places API (New)';
  const outDir = path.join(ROOT, 'reports');
  await mkdir(outDir, { recursive: true });
  const base = path.join(outDir, `cafe-status-${date}${DRY_RUN ? '-dry-run' : ''}`);
  await writeFile(`${base}.json`, `${JSON.stringify({ date, mode, rows }, null, 2)}\n`);
  await writeFile(`${base}.md`, `${toMarkdown(rows, { date, mode })}\n`);

  const counts = {};
  for (const row of rows) counts[row.status] = (counts[row.status] ?? 0) + 1;
  console.log('\n總覽：');
  for (const status of STATUS_ORDER) {
    if (counts[status]) console.log(`  ${STATUS_LABEL[status]}：${counts[status]}`);
  }
  console.log(`\n報告已寫入：\n  ${path.relative(ROOT, `${base}.md`)}\n  ${path.relative(ROOT, `${base}.json`)}`);
}

main().catch((err) => {
  if (err instanceof FatalError) {
    console.error(`\n${err.message}`);
  } else {
    console.error(`\n未預期的錯誤：${redact(err?.message ?? err)}`);
  }
  process.exitCode = 1;
});
