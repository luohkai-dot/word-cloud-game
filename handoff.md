# 交接檔（handoff.md）

> 任何 Agent、任何電腦接手前**必讀**；收工時**必更新**。只放交接必需的精簡資訊（一頁內讀完），詳細脈絡放 Obsidian（若有 L3）。

## ⏯️ 目前做到哪
專案初始化完成（L1＋L2＋L3 藍圖＋`.gitignore`）。凱凱實玩一局「日常」關，成績成功寫入 Firestore（01:25 上傳，榜上 1 筆），真實用戶端到端驗證通過。

## 🚦 目前狀態
- ✅ 可運行：https://luohkai-dot.github.io/word-cloud-game/
- ✅ Firebase 專案 `word-cloud-game-kaikai`（Spark 免付費）：Firestore 預設庫（asia-southeast1）、Web App、rules＋indexes 已部署
- ✅ 排行榜現有 1 筆真實紀錄（無名雲客／0 分／日常）——留作紀念，灌水時再清
- ✅ 本地 git：main 與 origin 同步，工作區 clean
- 無做一半的修改

## ➡️ 下一步
1. 階段二：擴充關卡詞庫（改 `game.js` 的 `LEVELS`，按鈕詞數動態顯示）
2. 玩法候選：每日挑戰／命中音效／手機觸控優化
3. 開新一局時填暱稱，把 0 分紀錄壓下去（凱凱的尊嚴任務）

## ⚠️ 注意事項
- 本 repo 是**公開**的（凱凱指定，Pages 需要）：`firebase-config.js` 的 apiKey 屬前端公開值可入檔，其他憑證不得提交
- `firestore.rules` 開放匿名 create（排行榜設計），改規則前先想防灌水
- Firebase CLI 登入走手動授權碼；PATH 加 `~/.hermes/tools/node-26.12.1-darwin-arm64/bin`；查資料用雲端瀏覽器跑 `firebase.firestore().collection('scores').get()`（CLI 無 list 命令）
- Pages push 後要等 30–60 秒建置
- Obsidian vault 另有多檔未 commit（健康 Dashboard／agent 筆記），屬其他任務，本次收工未動

## 🕐 最後更新
- 時間：2026-12-13 17:12
- 更新者：Meili (Hermes) @ 羅秀凱的Mac Studio
- Git push：✅ 已推
