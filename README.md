# Coffeetprint
## 專案緣起
<a href="https://tsengtofu.github.io/coffeetprint_project/#/" target="_blank">正式網址</a>

## 專案環境設定 Project setup
- 安裝專案所需套件：``` npm install```
- 在本地端執行程式：```npm run serve```
- 在本地端打包部署：```npm run build```

## 環境變數 Environment Variables

複製 `.env.example` 為 `.env` 後填入實際值。`.env` 已被 `.gitignore` 排除，請勿提交。

| 變數 | 用途 |
| --- | --- |
| `VITE_API` | HexSchool API 服務位址 |
| `VITE_API_PATH` | HexSchool API 路徑 |
| `VITE_GOOGLE_MAP_API_KEY` | Google Maps 金鑰（地圖 iframe 使用） |
| `VITE_ENABLE_GOOGLE_MAP` | 咖啡廳地圖功能開關，值為字串 `true` 才啟用 |
| `VITE_ENABLE_GOOGLE_PHOTOS` | 咖啡廳照片功能開關，值為字串 `true` 才啟用 |

### Google Maps 金鑰限制

金鑰會被打包進前端輸出、等同公開，請於 Google Cloud Console 設定限制：

- **Application restrictions**：選 `Websites`，加入正式站網址與 `http://localhost:*/*`
- **API restrictions**：只開放 Maps Embed API

`VITE_ENABLE_GOOGLE_PHOTOS` 預設為關閉。該功能呼叫的是 Places Photo web service
（`maps.googleapis.com/maps/api/place/photo`），而 Google 不接受帶有 referrer 限制的金鑰
呼叫 web service，因此加上網站限制後此功能將無法使用。要啟用請改由後端代理該請求，
後端金鑰改採 IP 限制。

## 技術 Project Tool

### 前端
- Vue 3 + Vite 6
- Vue Router 4
- Pinia（狀態管理）
- Tailwind CSS 4 + SASS
- Axios + Zod（API 層與資料驗證）
- lucide-vue-next（Icon）
- Vue i18n（中英文國際化）

### 規劃中（後端）
- Python FastAPI → Go（學習路線，見下方）
- PostgreSQL / Supabase（資料庫）
- Google Maps 資料快取策略（定期批次更新，非即時呼叫）

---

## 後端學習計畫

### 技術選型：Python FastAPI → Go

**第一階段選 FastAPI 的原因：**
- Pydantic（後端資料驗證）與前端 Zod 概念相同，上手快
- 語法接近 TypeScript，7 年前端基礎可直接遷移
- FastAPI 自動產生 OpenAPI 文件，方便前後端對接
- 此專案規模適合，不需要 Go 的效能也足夠

**之後學 Go 的原因：**
- 高效能、靜態型別、適合高並發系統
- 有 FastAPI 後端概念打底，學 Go 會快很多
- 雲端 / 系統工程職涯天花板更高

---

### 階段總覽

| 階段 | 主題 | 週次 | 對應專案實作 |
|------|------|------|------------|
| 1 | Python 語言基礎 | W1–W2 | 無（打基礎） |
| 2 | FastAPI 核心 | W3–W5 | `/products` API |
| 3 | 資料庫 | W6–W8 | 完整 CRUD |
| 4 | Auth | W9–W10 | 登入 / Admin 保護 |
| 5 | 部署 | W11 | 上線 Railway |
| 6 | Go（進階） | W12+ | 重寫同一個後端 |

---

### 詳細每週任務

#### 階段 1：Python 語言基礎（W1–W2）

**Week 1**
- [ ] 安裝 Python 3.12+、設定虛擬環境（`uv` 或 `venv`）
- [ ] 學習變數、型別、條件、迴圈、函式
- [ ] 理解 List、Dict、Set 的用法
- [ ] 練習 Type Hints（`def get_user(id: int) -> dict:`）
- [ ] 完成 10 個小練習題（LeetCode Easy 或 Python 官方 Tutorial）

**Week 2**
- [ ] 學習 Class 與物件導向基礎
- [ ] 理解 `async / await`（與 JS 相同概念）
- [ ] 學習模組系統（`import`、套件管理）
- [ ] 閱讀 Pydantic 官方文件入門章節
- [ ] 寫一個簡單的資料驗證腳本（模擬 Zod schema）

---

#### 階段 2：FastAPI 核心（W3–W5）

**Week 3**
- [ ] 安裝 FastAPI + Uvicorn，跑起第一個 `Hello World`
- [ ] 理解路由（`@app.get`、`@app.post`）
- [ ] 學習 Path Parameter、Query Parameter
- [ ] 用 Pydantic 定義 Request / Response schema
- [ ] **專案實作**：寫出 `GET /products` 回傳假資料

**Week 4**
- [ ] 學習 Dependency Injection（FastAPI 核心概念）
- [ ] 實作 Middleware（logging、CORS）
- [ ] 理解 HTTP Status Code 的正確用法
- [ ] **專案實作**：完成 `GET /products/{id}`、`GET /articles`

**Week 5**
- [ ] 學習 Router 模組化（把 products / orders / articles 分檔）
- [ ] 理解 OpenAPI 自動文件（`/docs`）
- [ ] 前端串接測試（把 Vue 的 `baseURL` 改指向本地 FastAPI）
- [ ] **專案實作**：購物車 `POST /cart`、`DELETE /cart/{id}`

---

#### 階段 3：資料庫（W6–W8）

**Week 6**
- [ ] 學習 SQL 基礎：`SELECT`、`INSERT`、`UPDATE`、`DELETE`
- [ ] 理解 JOIN（products ↔ categories）
- [ ] 在 Supabase 建立 PostgreSQL 資料庫
- [ ] 設計 `products`、`categories` table schema

**Week 7**
- [ ] 安裝 SQLModel（FastAPI 作者開發，整合 Pydantic）
- [ ] 連接資料庫，實作 products CRUD
- [ ] 學習 Alembic migration（schema 版本控制）
- [ ] **專案實作**：`products` 完整 CRUD 接上真實 DB

**Week 8**
- [ ] 設計 `orders`、`cart`、`coupons`、`articles` schema
- [ ] 實作多表關聯查詢（訂單 ↔ 商品）
- [ ] 學習 Index 與基本查詢優化
- [ ] **專案實作**：完成所有核心 table 的 CRUD

---

#### 階段 4：Auth（W9–W10）

**Week 9**
- [ ] 理解 JWT 結構（Header / Payload / Signature）
- [ ] 手刻 JWT 登入（`/login` 回傳 token）
- [ ] 實作 token 驗證 middleware
- [ ] **專案實作**：`POST /login`、`GET /auth/check`

**Week 10**
- [ ] 實作 Refresh Token 機制
- [ ] 用 Dependency Injection 保護 Admin 路由
- [ ] 理解密碼雜湊（bcrypt）
- [ ] **專案實作**：Admin API 全部加上驗證保護

---

#### 階段 5：部署（W11）

**Week 11**
- [ ] 撰寫 `Dockerfile`，容器化 FastAPI 專案
- [ ] 設定環境變數（`.env` + Railway 環境設定）
- [ ] 部署到 Railway，串接 Supabase DB
- [ ] 更新前端 `baseURL` 指向正式後端
- [ ] 端對端測試：前端所有功能正常運作

---

#### 階段 6：Go 進階（W12+）

**Week 12–13**
- [ ] 安裝 Go，理解基本語法（變數、函式、struct）
- [ ] 學習 goroutine 與 channel 基本概念
- [ ] 理解 Go 的錯誤處理模式（`error` 回傳）
- [ ] 用 `Gin` 或 `Hono` 寫第一個 Go API

**Week 14+**
- [ ] 用 Go 重寫 coffeetprint 後端（products + auth）
- [ ] 比較 Python vs Go 在開發體驗與效能上的差異
- [ ] 學習 GORM 或 sqlc（Go ORM 工具）
- [ ] 部署 Go 後端，替換掉 FastAPI 版本

---

## 未來規劃：探店足跡網頁轉型

### 目標
在保留電商功能的前提下，將網站逐步轉型為**個人探店足跡記錄平台**，展示走訪過的咖啡廳與餐廳。

### 保留不動
- 購物車 / 訂單流程（電商核心）
- Admin 後台（管理咖啡廳資料與文章）
- 收藏功能（改名「想去清單」）
- 咖啡廳詳情頁架構

### 短期（UI 調整）
- [ ] 將「探索城市」區塊的城市圖片換成自己拍攝的照片
- [ ] 「編輯嚴選」改名為「最近探店」，顯示最新打卡的 3–5 間
- [ ] 更新首頁文案，從「尋找你的咖啡廳」改為更個人化的定位

### 中期（足跡功能）
- [ ] 每間咖啡廳加上「已拜訪 / 想去」狀態欄位
- [ ] 加入打卡日期與個人筆記欄位
- [ ] 首頁加「足跡統計」widget：去過 N 間 / N 個城市
- [ ] 個人評分取代現有星等系統

### 長期（地圖視覺化）
- [ ] 新增 `/map` 足跡地圖頁面（整合現有 `VITE_GOOGLE_MAP_API_KEY`）
- [ ] 文章系統改為個人探店日記，每篇連結對應咖啡廳詳情頁
- [ ] 考慮將靜態資料遷移至 Notion / Airtable 作為 headless CMS，減少對原 API 的依賴

---

NodeVersion
