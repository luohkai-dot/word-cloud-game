// Firebase 設定（公開值，Firebase 前端 SDK 設計上即為公開）
// 梅莉建立專案後填入。projectId 仍是佔位符時，遊戲照常可玩，只是不上雲端排行榜。
const FIREBASE_CONFIG = {
  apiKey: "__API_KEY__",
  authDomain: "__PROJECT_ID__.firebaseapp.com",
  projectId: "__PROJECT_ID__",
  storageBucket: "__PROJECT_ID__.appspot.com",
  messagingSenderId: "__SENDER_ID__",
  appId: "__APP_ID__"
};
const FIREBASE_READY = !FIREBASE_CONFIG.projectId.startsWith("__");
