/* 文字雲大作戰 — 遊戲核心 */
'use strict';

/* ============ 詞庫（weight 1~10，越大字越大、分數越低） ============ */
const LEVELS = [
  { name: '日常', label: '🌈 日常生活的', time: 90, words: [
    ['咖啡',8],['旅行',7],['音樂',7],['電影',6],['朋友',6],['週末',5],['好吃',5],['睡覺',4],
    ['開心',4],['天氣',4],['運動',3],['逛街',3],['野餐',2],['寵物',3],['小花',2],['海邊',3],
    ['山',2],['夜貓子',2],['奶茶',5],['便當',4],['捷運',3],['雨',2],['夕陽',2],['露營',2],
    ['ktv',1],['書店',2],['早午餐',2],['慵懶',1],['小確幸',1],['放風',1]
  ]},
  { name: 'AI科技', label: '🤖 AI・科技', time: 90, words: [
    ['人工智慧',9],['大語言模型',8],['機器學習',7],['提示詞',6],['神經網路',6],['運算元',1],
    ['生成式ai',5],['代理',3],['資料庫',4],['雲端',4],['開源',3],['演算法',4],['圖像生成',3],
    ['語音辨識',3],['自駕車',2],['機器人',5],['晶片',4],['顯卡',3],['訓練',4],['推論',3],
    ['參數',2],['transformer',4],['diffusion',2],['向量',2],['微調',2],['幻覺',2],['評測',1],
    ['token',3],['rag',2],['多模態',2],['邊緣運算',1],['量子計算',1],['開源模型',2],['算力',3],['資料標註',1]
  ]},
  { name: '金融', label: '📈 金融投資', time: 90, words: [
    ['半導體',9],['流動性',7],['聯準會',6],['降息',6],['通膨',5],['加權指數',5],['台積電',8],
    ['本益比',4],['殖利率',3],['外資',4],['自營商',2],['法人',3],['多頭',3],['空頭',3],['震盪',3],
    ['期貨',2],['選擇權',2],['etf',4],['債券',3],['匯率',3],['關稅',4],['避險',2],['資產配置',2],
    ['財報',3],['毛利率',2],['現金流',2],['股利',1],['復委託',1],['除權息',2],['當沖',3],
    ['籌碼',2],['乖離率',1],['kd',1],['均線',2],['量價',1],['景氣循環',1],['供給面',1],['需求面',1]
  ]}
];

const COLORS = ['#7c6cff','#4ade80','#60a5fa','#f472b6','#fb923c','#2dd4bf','#a78bfa','#facc15'];

/* ============ DOM ============ */
const $ = id => document.getElementById(id);
const canvas = $('cloud'), ctx = canvas.getContext('2d');
const screens = { start: $('startScreen'), game: $('gameScreen'), end: $('endScreen') };

/* ============ 狀態 ============ */
let state = null;          // 當前遊戲狀態
let rafId = null;
let composing = false;     // 中文輸入法合成中

function show(name) {
  Object.values(screens).forEach(s => s.classList.add('hidden'));
  screens[name].classList.remove('hidden');
}

/* ============ 文字雲排版（螺旋演算法） ============ */
function sizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  const cssW = Math.max(320, rect.width - 44);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.style.height = (cssW * 0.58) + 'px';
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssW * 0.58 * dpr);
}

function layoutCloud(words, W, H) {
  const items = words.map(([text, weight]) => ({ text: text.trim(), weight, found: false, foundAt: 0 }));
  items.sort((a, b) => b.weight - a.weight);
  const placed = [];
  const cx = W / 2, cy = H / 2;
  const base = Math.min(W, H) / 42;

  for (const it of items) {
    const size = base + it.weight * (Math.min(W, H) / 90);
    ctx.font = `${it.weight >= 6 ? 900 : 700} ${size}px 'Noto Sans TC', sans-serif`;
    const tw = ctx.measureText(it.text).width, th = size * 1.1;
    let theta = Math.random() * Math.PI * 2, r = 0, ok = false, x = cx, y = cy;
    for (let i = 0; i < 4000; i++) {
      x = cx + r * Math.cos(theta) - tw / 2;
      y = cy + r * Math.sin(theta) * 0.72 - th / 2;
      if (x > 4 && y > 4 && x + tw < W - 4 && y + th < H - 4) {
        ok = !placed.some(p => !(x + tw + 4 < p.x || p.x + p.tw + 4 < x || y + th + 3 < p.y || p.y + p.th + 3 < y));
        if (ok) break;
      }
      theta += 0.35; r += 1.6;
    }
    if (!ok) continue; // 塞不下就略過（不影響遊戲性）
    const box = { x, y, tw, th, size, ref: it, color: COLORS[(Math.random() * COLORS.length) | 0] };
    placed.push(box);
    it.box = box;
  }
  return placed;
}

/* ============ 繪製迴圈 ============ */
function draw(now) {
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  for (const b of state.boxes) {
    const it = b.ref;
    let alpha = 1, scale = 1, color = b.color;
    if (it.found) {
      color = '#ffd166';
      const t = Math.min(1, (now - it.foundAt) / 350);
      scale = 1 + 0.35 * Math.sin(t * Math.PI) + (it.found ? 0.06 : 0);
      alpha = 0.95;
    } else if (state.deadline - Date.now() < 15000) {
      alpha = 0.85 + 0.15 * Math.sin(now / 300); // 倒數階段微微閃爍
    }
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `${it.weight >= 6 ? 900 : 700} ${b.size * scale}px 'Noto Sans TC', sans-serif`;
    ctx.fillStyle = color;
    ctx.fillText(it.text, b.x + b.tw / 2 - ctx.measureText(it.text).width / 2, b.y + b.th * 0.8);
    ctx.restore();
  }
  if (state.running) {
    const remain = Math.max(0, state.deadline - Date.now());
    $('time').textContent = Math.ceil(remain / 1000);
    $('timerFill').style.width = (remain / state.totalMs * 100) + '%';
    if (remain <= 0) return endGame();
  }
  rafId = requestAnimationFrame(draw);
}

/* ============ 遊戲流程 ============ */
function startGame(levelIdx) {
  const lvl = LEVELS[levelIdx];
  sizeCanvas();
  state = {
    levelIdx, total: lvl.words.length, foundCount: 0, score: 0, streak: 0,
    boxes: layoutCloud(lvl.words, canvas.width, canvas.height),
    deadline: Date.now() + lvl.time * 1000, totalMs: lvl.time * 1000, running: true
  };
  $('score').textContent = '0';
  $('streak').textContent = '×0';
  $('found').textContent = `0/${state.total}`;
  $('feedback').textContent = lvl.label + ' 開始！打字或貼上你看到的詞～';
  $('feedback').className = 'feedback';
  show('game');
  $('guess').value = '';
  $('guess').focus();
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(draw);
}

function pointsFor(weight) { return (11 - weight) * 10; }

function submitGuess(raw) {
  if (!state || !state.running) return;
  const word = raw.trim().toLowerCase();
  if (!word) return;
  const fb = $('feedback');
  const box = state.boxes.find(b => b.ref.text.toLowerCase() === word);
  if (!box) {
    state.streak = 0; $('streak').textContent = '×0';
    fb.textContent = `'${raw.trim()}' 不在這朵雲裡啦…再找找看！`;
    fb.className = 'feedback bad';
    shakeInput();
    return;
  }
  if (box.ref.found) {
    fb.textContent = `『${box.ref.text}』已經找到囉，換下一個！`;
    fb.className = 'feedback';
    return;
  }
  box.ref.found = true;
  box.ref.foundAt = performance.now();
  state.foundCount++;
  state.streak++;
  const pts = pointsFor(box.ref.weight) + Math.min(50, (state.streak - 1) * 5);
  state.score += pts;
  $('score').textContent = state.score;
  $('streak').textContent = '×' + state.streak;
  $('found').textContent = `${state.foundCount}/${state.total}`;
  fb.textContent = `✓ 『${box.ref.text}』+${pts} 分${state.streak > 1 ? `（${state.streak} 連擊！）` : ''}`;
  fb.className = 'feedback good';
  $('guess').value = '';
  if (state.foundCount === state.total) {
    state.score += Math.ceil((state.deadline - Date.now()) / 1000) * 5; // 全找完：剩餘時間×5 獎勵
    fb.textContent = '🌟 全部找到！剩餘時間加碼，太厲害了吧！';
    endGame();
  }
}

function shakeInput() {
  const el = $('guess');
  el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
}

async function endGame() {
  state.running = false;
  cancelAnimationFrame(rafId);
  $('finalScore').textContent = state.score;
  $('endTitle').textContent = state.foundCount === state.total ? '🌟 全找完了！' : '⏰ 時間到！';
  show('end');
  await saveScore(state.score, LEVELS[state.levelIdx].name);
  await renderBoard();
}

/* ============ Firebase 排行榜 ============ */
let db = null;
if (FIREBASE_READY) {
  try { firebase.initializeApp(FIREBASE_CONFIG); db = firebase.firestore(); }
  catch (e) { console.warn('Firebase init failed', e); }
}

async function saveScore(score, levelName) {
  const el = $('saveStatus');
  const name = ($('playerName').value.trim() || '無名雲客').slice(0, 12);
  if (!db) { el.textContent = '（排行榜離線中：尚未連接 Firebase，成績只留在本機）'; return; }
  try {
    await db.collection('scores').add({ name, score, level: levelName, ts: firebase.firestore.FieldValue.serverTimestamp() });
    el.textContent = `已以「${name}」上傳到名人堂 ✓`;
  } catch (e) {
    console.warn(e); el.textContent = '成績上傳失敗（可能網路或權限問題）';
  }
}

async function renderBoard() {
  const tbody = $('board').querySelector('tbody');
  if (!db) { tbody.innerHTML = '<tr><td colspan="4" class="muted">排行榜尚未啟用（Firebase 未連線）</td></tr>'; return; }
  try {
    const snap = await db.collection('scores').orderBy('score', 'desc').limit(10).get();
    if (snap.empty) { tbody.innerHTML = '<tr><td colspan="4" class="muted">還沒有紀錄，快來當第一位！</td></tr>'; return; }
    tbody.innerHTML = snap.docs.map((d, i) => {
      const s = d.data();
      const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
      return `<tr><td>${['🥇','🥈','🥉'][i] || i + 1}</td><td>${esc(s.name)}</td><td>${s.score}</td><td>${esc(s.level || '')}</td></tr>`;
    }).join('');
  } catch (e) {
    console.warn(e);
    tbody.innerHTML = '<tr><td colspan="4" class="muted">排行榜載入失敗（需要 Firestore compound index？稍後再試）</td></tr>';
  }
}

/* ============ 事件綁定 ============ */
document.querySelectorAll('.level-btn').forEach(btn => {
  const lvl = LEVELS[+btn.dataset.level];
  btn.querySelector('small').textContent = `${lvl.words.length} 詞・${lvl.time} 秒`;
  btn.addEventListener('click', () => startGame(+btn.dataset.level));
});

$('guess').addEventListener('compositionstart', () => composing = true);
$('guess').addEventListener('compositionend', () => { composing = false; onInputCheck(); });
$('guess').addEventListener('input', onInputCheck);
$('guess').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !composing) { submitGuess(e.target.value); }
});
$('submitBtn').addEventListener('click', () => submitGuess($('guess').value));

// 輸入完全命中詞雲中的詞 → 自動確認（中文輸入法友善）
function onInputCheck() {
  if (!state || !state.running) return;
  const v = $('guess').value.trim().toLowerCase();
  if (v && state.boxes.some(b => !b.ref.found && b.ref.text.toLowerCase() === v)) {
    submitGuess(v);
  }
}

$('replayBtn').addEventListener('click', () => startGame(state.levelIdx));
$('homeBtn').addEventListener('click', () => show('start'));
// 縮放視窗只重新排版，不重置遊戲進度
window.addEventListener('resize', () => {
  if (!state) return;
  const lvl = LEVELS[state.levelIdx];
  const foundTexts = new Set(state.boxes.filter(b => b.ref.found).map(b => b.ref.text.toLowerCase()));
  sizeCanvas();
  state.boxes = layoutCloud(lvl.words, canvas.width, canvas.height);
  const t = performance.now();
  state.boxes.forEach(b => {
    if (foundTexts.has(b.ref.text.toLowerCase())) { b.ref.found = true; b.ref.foundAt = t; }
  });
});

renderBoard();
