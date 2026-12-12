# 文字雲大作戰（專案藍圖）

> 本檔為跨 Agent 通用的專案藍圖（AGENTS.md 開放標準）。任何 Agent（Hermes／Claude Code／Codex…）的每個 session 都應先讀本檔＋`handoff.md`。
> Hermes 使用者：專案根可另放 `.hermes.md` 寫 Hermes 專屬指令（優先級高於本檔），跨 Agent 資訊仍以本檔為準。

## 專案簡介
看文字雲、打字猜高頻詞的計時網頁遊戲（Canvas 螺旋排版＋連計分＋連擊加成），成績上傳 Firebase Firestore 名人堂 Top 10。目標：上線可玩＋雲端排行榜，並持續擴充關卡與玩法。

## 關鍵時程
- （無硬性時程）

## 目標與路線圖
- [x] 階段一：核心遊戲（文字雲排版、三關卡、90 秒計時、連擊計分、IME 相容）
- [x] 階段一：Firebase Firestore 排行榜＋安全規則（只能新增、禁改刪）
- [x] 階段一：GitHub Pages 部署上線（https://luohkai-dot.github.io/word-cloud-game/）
- [ ] 階段二：新增關卡／詞庫擴充
- [ ] 階段二：玩法擴充（候選：每日挑戰、雙人对戰、音效回饋）
- [ ] 階段二：手機體驗優化與分享功能

## 資料夾結構
- `index.html` — UI（開始／遊戲／結算三畫面）
- `game.js` — 核心邏輯：詞庫 LEVELS、螺旋排版、計分、Firebase 讀寫（saveScore/renderBoard）
- `style.css` — 深色主題響應式樣式
- `firebase-config.js` — Firebase 前端設定（公開值；專案 `word-cloud-game-kaikai`）
- `firebase.json` / `firestore.rules` / `firestore.indexes.json` — Firebase 部署設定與安全規則
- `README.md` — 玩法與開發說明

## 同步層級（本專案初始化至第 3 層級）

| 層級 | 平台 | 位置 | 讀取時機 |
|------|------|------|---------|
| L1 | 本地（建議雲端硬碟資料夾） | `AGENTS.md`＋`handoff.md` | 每個 session |
| L2 | GitHub | luohkai-dot/word-cloud-game（公開，Pages 來源） | 指定時 |
| L3 | Obsidian | word-cloud-game/專案工作流程.md（vault：ai-agent-basics） | 有需要時 |

## 工作約定
- 任何 Agent、任何電腦：**開工先讀 `handoff.md`，收工必更新 `handoff.md`**
- 修改共用檔案前先讀最新內容，避免覆蓋其他 Agent 的變更
- 所有回應與文件使用繁體中文
- 修改前先確認計畫，優先保留原有資料結構
- Firebase 操作：PATH 需加 `~/.hermes/tools/node-26.12.1-darwin-arm64/bin`；CLI v15 用手動授權碼登入（session 代碼見 handoff）

## 安全與隱私（不可違反）
- **不把 API key、密碼、憑證寫進 repo**，也不要貼進 `AGENTS.md`／`handoff.md`；一律放 `.env` 並列入 `.gitignore`
- 個人資料（姓名、學號、照片、聯絡方式）不入檔，用代號
- 要公開分享前，先確認沒有上述兩類內容
