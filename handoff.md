# 交接檔（handoff.md）

> 任何 Agent、任何電腦接手前**必讀**；收工時**必更新**。只放交接必需的精簡資訊（一頁內讀完），詳細脈絡放 Obsidian（若有 L3）。

## ⏯️ 目前做到哪
專案初始化完成（L1＋L2＋L3 藍圖建立）。遊戲已上線並端到端實測過：Firestore 寫入＋排行榜讀取皆通過，測試資料已清理。

## 🚦 目前狀態
- ✅ 可運行：https://luohkai-dot.github.io/word-cloud-game/ （HTTP 200 驗證）
- ✅ Firebase 專案 `word-cloud-game-kaikai`（Spark 免付費）：Firestore 預設庫（asia-southeast1）、Web App、rules＋indexes 已部署
- ✅ 本地 git：main 分支，與 origin 同步
- 無做一半的修改

## ➡️ 下一步
1. 階段二：擴充關卡詞庫（改 `game.js` 的 LEVELS 即可，按鈕詞數會動態顯示）
2. 玩法候選：每日挑戰／音效回饋／手機優化
3. 收工時記得更新本檔＋AGENTS.md 路線圖

## ⚠️ 注意事項
- 本 repo 是**公開**的（凱凱指定，Pages 需要）：`firebase-config.js` 的 apiKey 屬 Firebase 前端公開值可入檔，但其他任何憑證不得提交
- `firestore.rules` 刻意開放 create（匿名排行榜），改規則前先想清楚防灌水條件
- Firebase CLI v15 登入走手動授權碼流程（`firebase login` → URL → `firebase login <代碼>`）；PATH 要加 `~/.hermes/tools/node-26.12.1-darwin-arm64/bin`
- Pages 更新約需 30–60 秒建置，push 後別急著驗收

## 🕐 最後更新
- 時間：2026-12-13 01:27
- 更新者：Meili (Hermes) @ 羅秀凱的Mac Studio
- Git push：✅ 已推
