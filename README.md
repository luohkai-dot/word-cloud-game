# ☁️ 文字雲大作戰 Word Cloud Game

看文字雲、打字猜高頻詞的計時小遊戲。字越小的詞越難找、分數越高，連續命中有連擊加分。

## 玩法
1. 選關卡（日常／AI科技／金融投資），輸入你的暱稱
2. 90 秒內打字猜出雲中的詞（中文輸入法友善：打完自動確認）
3. 分數 = (11 − 權重) × 10 + 連擊加成；全找完另有剩餘時間 ×5 加碼
4. 成績自動上傳 Firebase Firestore 名人堂 Top 10

## 技術棧
- 純前端：HTML + CSS + Canvas（螺旋排版演算法自動避讓重疊）
- Firebase Firestore：排行榜（rules 限制只能新增、驗證欄位格式）
- GitHub Pages 部署

## 本地開發
```bash
python3 -m http.server 8765
# 開 http://localhost:8765
```

## Firebase 設定
`firebase-config.js` 內為前端公開設定（Firebase SDK 設計上即公開）。
寫入權限由 `firestore.rules` 控管：僅允許建立符合格式的一筆成績，禁止改刪。

```bash
firebase deploy --only firestore:rules
```

---
By 凱凱 × 梅莉 2026
