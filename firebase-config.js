// Firebase 設定（公開值，Firebase 前端 SDK 設計上即為公開）
// 寫入權限由 firestore.rules 控管：僅允許新增驗證通過的成績，禁止改刪。
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyA6Y4E4taE1A61u_L1X6xxB4M9oZMIxufs",
  authDomain: "word-cloud-game-kaikai.firebaseapp.com",
  projectId: "word-cloud-game-kaikai",
  storageBucket: "word-cloud-game-kaikai.firebasestorage.app",
  messagingSenderId: "1072539687205",
  appId: "1:1072539687205:web:021472ac6d9f0294f562cc"
};
const FIREBASE_READY = !FIREBASE_CONFIG.projectId.startsWith("__");
