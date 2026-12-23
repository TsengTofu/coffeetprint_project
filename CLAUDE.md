# Coffeetprint Project

## 專案概述

Vue 3 + Vite 6 SPA，用於咖啡廳探索與電商功能。後端目前使用 HexSchool API，未來規劃自建 Python/Go 後端。

## 常用指令

```bash
pnpm serve      # 啟動開發伺服器
pnpm build      # 正式環境建置
pnpm preview    # 預覽建置結果
pnpm lint       # oxlint 檢查 src/
pnpm lint:fix   # oxlint 自動修正
pnpm commit     # commitizen 互動式 commit
```

**只用 `pnpm`，不用 `npm` 或 `yarn`。**

## 目錄架構

```
src/
  components/
    ui/          # Shadcn/Reka UI 元件 — 由 CLI 自動產生，不要手動修改
    Admin/       # 後台管理元件
    Front/       # 前台使用者元件
    Core/        # 共用 Layout 元件
  views/
    Admin/       # 後台路由頁面
    Front/       # 前台路由頁面
    Core/        # 共用頁面（404 等）
  stores/        # Pinia 狀態管理
  router/        # Vue Router（hash history）
  services/      # Axios API 層 + Zod schema
  i18n/          # vue-i18n（zh-TW / en）
  types/         # TypeScript 全域型別宣告
  lib/           # 工具函式（cn() for Tailwind）
  assets/
    styles/      # main.css — Tailwind CSS v4 入口
```

## 關鍵慣例

- **TypeScript** `strict: false`。`src/components/ui/` 為純 `.js` 檔，不要轉成 TS。
- **路徑 alias**：`@/` → `src/`
- **Tailwind CSS v4**：無 `tailwind.config.js`，所有設定在 `src/assets/styles/main.css` 用 `@theme`/`@layer`。
- **引號**：TS/Vue 檔案用單引號。`src/components/ui/` 自動產生的檔案用雙引號，保留原樣。
- **Git commit**：必須用 `pnpm commit`（commitizen），不要用 `git commit -m "..."` 自由格式。
- **Pre-commit hook**：自動執行 lint，不要加 `--no-verify` 跳過。
- **Linter**：oxlint（已取代 ESLint）。不要安裝或建議加回 eslint/prettier。

## 環境變數

`.env` 已 commit（非敏感 dev API）。重要變數：
- `VITE_API`, `VITE_API_PATH` — HexSchool API
- `VITE_GOOGLE_MAP_API_KEY` — Google Maps
- `VITE_ENABLE_GOOGLE_MAP`, `VITE_ENABLE_GOOGLE_PHOTOS` — 功能開關

## 禁止事項

- 不要執行 `shadcn-vue add` — 會覆寫 `components/ui/` 的客製化內容
- 不要將 `tsconfig.json` 的 `strict` 改為 `true` — 會產生大量型別錯誤
- 不要安裝 `prettier` 或 `eslint`
- 不要 `git push` — 需由使用者手動執行
