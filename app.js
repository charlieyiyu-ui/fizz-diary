const STORAGE_KEY = 'iron_log_state_v2';
const CLOUD_CFG_KEY = 'fizz_supabase_cfg_v1';
// 填好你的 Supabase Project URL 和 Anon Key 后可写死在这里，新手机直接登录即可
const DEFAULT_SUPABASE_URL = 'https://nvzpqkahfqtffvzzzeyk.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_9pd2V-o-puoFWYP3PVwVBw_uTuBtH2q';

const BODY_PARTS = ['胸', '背', '肩中', '肩前', '肩后', '二头', '三头', '腿', '核心'];

const EXERCISE_LIBRARY = {
  胸: [
    { name: '平板卧推', targetReps: '8-12', restSec: 120, unilateral: false, note: '沉肩起杠，控制下放' },
    { name: '史密斯上斜卧推', targetReps: '8-12', restSec: 90, unilateral: false, note: '上胸优先，落至锁骨下方' },
    { name: '器械下斜推胸', targetReps: '10-12', restSec: 90, unilateral: false, note: '专注下胸挤压' },
    { name: '双杠臂屈伸', targetReps: '8-12', restSec: 90, unilateral: false, note: '身体微前倾练下胸' },
    { name: '蝴蝶机夹胸', targetReps: '12-15', restSec: 60, unilateral: false, note: '顶峰挤压停顿 1 秒' },
    { name: '龙门架绳索夹胸', targetReps: '12-15', restSec: 60, unilateral: false, note: '双臂画弧内收' }
  ],
  背: [
    { name: '高位下拉', targetReps: '10-12', restSec: 90, unilateral: false, note: '先沉肩再拉肘' },
    { name: '坐姿器械划船', targetReps: '10-12', restSec: 90, unilateral: false, note: '控制回放不借腰' },
    { name: '单臂哑铃划船', targetReps: '10-12', restSec: 60, unilateral: true, note: '右手先拉，左手同次数' },
    { name: '直臂下压', targetReps: '12-15', restSec: 60, unilateral: false, note: '手臂微屈锁死，背阔肌下压' },
    { name: '引体向上', targetReps: '6-12', restSec: 120, unilateral: false, note: '胸口去靠横杠' }
  ],
  肩中: [
    { name: '绳索单臂侧平举', targetReps: '12-15', restSec: 60, unilateral: true, note: '滑轮手腕高 · 右手先做 · 左手同次数' },
    { name: '哑铃侧平举 / 飞鸟', targetReps: '15-20', restSec: 60, unilateral: false, note: '沉肩肘外推，末组可切递减' },
    { name: '器械侧平举', targetReps: '15-20', restSec: 60, unilateral: false, note: '肘抵软垫防前臂代偿' },
    { name: '宽握绳索直立划船', targetReps: '12-15', restSec: 75, unilateral: false, note: '拉到胸口高度即停，肘不过肩' }
  ],
  肩前: [
    { name: '史密斯推肩', targetReps: '8-12', restSec: 90, unilateral: false, note: '盯住右手发力速度，不锁死肘' },
    { name: '坐姿哑铃推举', targetReps: '8-12', restSec: 90, unilateral: false, note: '手臂略前收呈微 V 字' }
  ],
  肩后: [
    { name: '蝴蝶机反向飞鸟', targetReps: '15-20', restSec: 50, unilateral: false, note: '热身或后束收尾，留余力' },
    { name: '下胸反手绳索拉', targetReps: '12-15', restSec: 60, unilateral: true, note: '画弧线不屈肘 · 右手先做' },
    { name: '绳索面拉', targetReps: '15-20', restSec: 60, unilateral: false, note: '拉向额头两侧，外旋收紧' }
  ],
  二头: [
    { name: '杠铃弯举', targetReps: '8-12', restSec: 90, unilateral: false, note: '总重含 20kg 杆（如左右各 5kg 填 30）' },
    { name: '哑铃锤式弯举', targetReps: '10-15', restSec: 60, unilateral: true, note: '右手先做，增强手臂厚度与前臂' },
    { name: '哑铃交替弯举', targetReps: '10-12', restSec: 60, unilateral: true, note: '右手先做，纠正左右偏差' },
    { name: '龙门架绳索弯举', targetReps: '12-15', restSec: 60, unilateral: false, note: '全程保持张力' }
  ],
  三头: [
    { name: '绳索过顶臂屈伸', targetReps: '10-15', restSec: 60, unilateral: false, note: '弯后伸直练三头长头' },
    { name: '直杆绳索下压', targetReps: '12-15', restSec: 60, unilateral: false, note: '大臂夹紧两侧，只动前臂' },
    { name: '麻绳三头下压', targetReps: '12-15', restSec: 60, unilateral: false, note: '底端向两侧掰开锁定' }
  ],
  腿: [
    { name: '杠铃深蹲', targetReps: '6-10', restSec: 120, unilateral: false, note: '先练腿再练手臂' },
    { name: '倒蹬腿举', targetReps: '10-12', restSec: 120, unilateral: false, note: '下放不过度卷尾椎' },
    { name: '坐姿腿屈伸', targetReps: '12-15', restSec: 60, unilateral: false, note: '股四头孤立，顶端停半秒' },
    { name: '俯卧腿弯举', targetReps: '12-15', restSec: 60, unilateral: false, note: '髋部贴紧垫子' },
    { name: '保加利亚分腿蹲', targetReps: '10-12', restSec: 75, unilateral: true, note: '弱侧腿先蹲' }
  ],
  核心: [
    { name: '悬垂举腿', targetReps: '12-15', restSec: 60, unilateral: false, note: '骨盆后卷发力' },
    { name: '绳索跪姿卷腹', targetReps: '15-20', restSec: 60, unilateral: false, note: '弓背挤压下腹' }
  ]
};

function makeSets(count, unilateral, firstType = 'normal') {
  return Array.from({ length: count }, (_, idx) => {
    const type = idx === 0 ? firstType : 'normal';
    return unilateral
      ? { type, weight: '', repsR: '', repsL: '', done: false }
      : { type, weight: '', reps: '', done: false };
  });
}

const DEFAULT_TEMPLATES = [
  {
    id: 'chest',
    name: '胸',
    exercises: [
      { id: 'ex_c1', name: '平板卧推', bodyPart: '胸', targetReps: '8-12', restSec: 120, unilateral: false, note: '第1组可标热身，沉肩核心收紧', sets: makeSets(4, false, 'warmup') },
      { id: 'ex_c2', name: '史密斯上斜卧推', bodyPart: '胸', targetReps: '8-12', restSec: 90, unilateral: false, note: '强化上胸饱满度', sets: makeSets(4, false) },
      { id: 'ex_c3', name: '器械推胸 / 下斜', bodyPart: '胸', targetReps: '10-12', restSec: 90, unilateral: false, note: '控制离心下放', sets: makeSets(3, false) },
      { id: 'ex_c4', name: '蝴蝶机夹胸', bodyPart: '胸', targetReps: '12-15', restSec: 60, unilateral: false, note: '顶峰挤压停顿 1 秒', sets: makeSets(3, false) }
    ]
  },
  {
    id: 'back',
    name: '背',
    exercises: [
      { id: 'ex_b1', name: '高位下拉', bodyPart: '背', targetReps: '10-12', restSec: 90, unilateral: false, note: '先沉肩再拉肘，不耸肩', sets: makeSets(4, false, 'warmup') },
      { id: 'ex_b2', name: '坐姿器械划船', bodyPart: '背', targetReps: '10-12', restSec: 90, unilateral: false, note: '感受中背部收紧，不借腰力', sets: makeSets(4, false) },
      { id: 'ex_b3', name: '单臂哑铃划船', bodyPart: '背', targetReps: '10-12', restSec: 60, unilateral: true, note: '向髋部斜后拉，弱侧先做', sets: makeSets(3, true) },
      { id: 'ex_b4', name: '直臂下压', bodyPart: '背', targetReps: '12-15', restSec: 60, unilateral: false, note: '大臂微屈锁死，背阔肌孤立收尾', sets: makeSets(3, false) }
    ]
  },
  {
    id: 'shoulder',
    name: '肩',
    exercises: [
      { id: 'ex_s1', name: '蝴蝶机反向飞鸟', bodyPart: '肩后', targetReps: '15-20', restSec: 50, unilateral: false, note: '激活后束与稳定肩关节，不力竭', sets: makeSets(3, false, 'warmup') },
      { id: 'ex_s2', name: '绳索单臂侧平举', bodyPart: '肩中', targetReps: '12-15', restSec: 60, unilateral: true, note: '滑轮手腕高，向斜前方 20° 抬起', sets: makeSets(4, true) },
      { id: 'ex_s3', name: '哑铃侧平举 / 飞鸟', bodyPart: '肩中', targetReps: '15-20', restSec: 60, unilateral: false, note: '沉肩肘外推，末组可切递减组', sets: makeSets(4, false) },
      { id: 'ex_s4', name: '史密斯推肩', bodyPart: '肩前', targetReps: '8-12', restSec: 90, unilateral: false, note: '控制下放，顶端不锁死肘关节', sets: makeSets(3, false) }
    ]
  },
  {
    id: 'arms',
    name: '手臂',
    exercises: [
      { id: 'ex_a1', name: '绳索过顶臂屈伸', bodyPart: '三头', targetReps: '10-15', restSec: 60, unilateral: false, note: '大臂固定，充分拉伸三头长头', sets: makeSets(3, false, 'warmup') },
      { id: 'ex_a2', name: '直杆绳索下压', bodyPart: '三头', targetReps: '12-15', restSec: 60, unilateral: false, note: '大臂夹紧两侧，只动前臂', sets: makeSets(3, false) },
      { id: 'ex_a3', name: '杠铃弯举', bodyPart: '二头', targetReps: '8-12', restSec: 90, unilateral: false, note: '标准杆 20kg + 配重片填总重', sets: makeSets(3, false) },
      { id: 'ex_a4', name: '哑铃锤式弯举', bodyPart: '二头', targetReps: '10-15', restSec: 60, unilateral: true, note: '弱侧先做，增强手臂厚度', sets: makeSets(3, true) }
    ]
  },
  {
    id: 'legs',
    name: '腿',
    exercises: [
      { id: 'ex_l1', name: '杠铃深蹲', bodyPart: '腿', targetReps: '6-10', restSec: 120, unilateral: false, note: '核心收紧，下蹲至大腿平行地面', sets: makeSets(4, false, 'warmup') },
      { id: 'ex_l2', name: '倒蹬腿举', bodyPart: '腿', targetReps: '10-12', restSec: 120, unilateral: false, note: '下放不过度卷尾椎', sets: makeSets(4, false) },
      { id: 'ex_l3', name: '坐姿腿屈伸', bodyPart: '腿', targetReps: '12-15', restSec: 60, unilateral: false, note: '股四头孤立，顶端停半秒', sets: makeSets(3, false) },
      { id: 'ex_l4', name: '俯卧腿弯举', bodyPart: '腿', targetReps: '12-15', restSec: 60, unilateral: false, note: '髋部贴紧垫子练腘绳肌', sets: makeSets(3, false) }
    ]
  }
];

function defaultCarbPlan(weight = 70, goal = 'cut') {
  const w = Math.max(40, Math.min(150, parseFloat(weight) || 70));
  const p = Math.round(w * 2.0);
  const base = {
    weight: w,
    goal,
    autoBySplit: true,
    weekPattern: ['mid', 'mid', 'low', 'high', 'low', 'high', 'low'],
    overrides: {},
    logs: {}
  };
  if (goal === 'bulk') {
    return {
      ...base,
      macros: {
        high: { c: Math.round(w * 3.8), p, f: Math.round(w * 0.55) },
        mid: { c: Math.round(w * 2.4), p, f: Math.round(w * 0.75) },
        low: { c: Math.round(w * 1.1), p, f: Math.round(w * 1.0) }
      }
    };
  }
  if (goal === 'maintain') {
    return {
      ...base,
      macros: {
        high: { c: Math.round(w * 3.3), p, f: Math.round(w * 0.55) },
        mid: { c: Math.round(w * 2.0), p, f: Math.round(w * 0.75) },
        low: { c: Math.round(w * 0.9), p, f: Math.round(w * 0.95) }
      }
    };
  }
  return {
    ...base,
    goal: 'cut',
    macros: {
      high: { c: Math.round(w * 3.0), p, f: Math.round(w * 0.5) },
      mid: { c: Math.round(w * 1.8), p, f: Math.round(w * 0.7) },
      low: { c: Math.round(w * 0.8), p, f: Math.round(w * 0.9) }
    }
  };
}

function normalizeState(parsed) {
  if (!Array.isArray(parsed.bodyWeights)) parsed.bodyWeights = [];
  if (!Array.isArray(parsed.measurements)) parsed.measurements = [];
  if (!Array.isArray(parsed.history)) parsed.history = [];
  if (parsed.goalWeight === undefined) parsed.goalWeight = '';
  if (!parsed.carbPlan) {
    const latestW = parsed.bodyWeights.length > 0 ? parsed.bodyWeights[parsed.bodyWeights.length - 1].weight : 70;
    parsed.carbPlan = defaultCarbPlan(latestW, 'cut');
  }
  if (parsed.carbPlan.autoBySplit === undefined) parsed.carbPlan.autoBySplit = true;
  if (!parsed.updatedAt) parsed.updatedAt = 0;
  if (parsed.ownerUserId === undefined) parsed.ownerUserId = '';

  // 将旧版合并的「手臂+腿」自动拆分为「手臂」与独立「腿」
  if (Array.isArray(parsed.templates)) {
    const combIdx = parsed.templates.findIndex((t) => t.id === 'arms_legs' || t.name === '手臂+腿');
    if (combIdx !== -1) {
      const comb = parsed.templates[combIdx];
      const legExs = (comb.exercises || []).filter((e) => e.bodyPart === '腿');
      const armExs = (comb.exercises || []).filter((e) => e.bodyPart !== '腿');
      const defaultLegs = JSON.parse(JSON.stringify(DEFAULT_TEMPLATES.find((t) => t.id === 'legs').exercises));
      const defaultArms = JSON.parse(JSON.stringify(DEFAULT_TEMPLATES.find((t) => t.id === 'arms').exercises));
      const armsSplit = { id: 'arms', name: '手臂', exercises: armExs.length ? armExs : defaultArms };
      const legsSplit = { id: 'legs', name: '腿', exercises: legExs.length >= 2 ? legExs : defaultLegs };
      const hasLegs = parsed.templates.some((t) => t.name === '腿' || t.id === 'legs');
      parsed.templates.splice(combIdx, 1, armsSplit, ...(hasLegs ? [] : [legsSplit]));
      if (parsed.activeSplitId === 'arms_legs') parsed.activeSplitId = 'arms';
    }
  }
  return parsed;
}

function makeFreshState(ownerUserId = '') {
  return {
    activeSplitId: 'chest',
    templates: JSON.parse(JSON.stringify(DEFAULT_TEMPLATES)),
    history: [],
    bodyWeights: [],
    measurements: [],
    goalWeight: '',
    updatedAt: 0,
    ownerUserId,
    carbPlan: defaultCarbPlan(70, 'cut')
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.templates) && parsed.templates.length > 0) {
        return normalizeState(parsed);
      }
    }
  } catch (e) {
    console.error(e);
  }
  return makeFreshState('');
}

let state = loadState();
let currentTab = 'today'; // 'today' | 'routines' | 'carb' | 'stats'
let restTimer = null;
let restEndAt = 0;
let restExId = '';
let restTotalSec = 90;
let restPaused = false;
let restPausedRemain = 0;
let sharedAudioCtx = null;
let libFilterPart = '胸';
let editingExIdx = -1;

function saveState(skipCloud = false) {
  if (!skipCloud) state.updatedAt = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (!skipCloud) scheduleCloudPush();
}

function getActiveSplit() {
  return state.templates.find((t) => t.id === state.activeSplitId) || state.templates[0];
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateCN(date = new Date()) {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const wk = ['日', '一', '二', '三', '四', '五', '六'][date.getDay()];
  return `${m}月${d}日 · 星期${wk}`;
}

function getMondayDate(date = new Date()) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

function getMonIndex(date = new Date()) {
  const d = date.getDay();
  return d === 0 ? 6 : d - 1; // 0=周一 .. 6=周日
}

function getTodayCarbLevel() {
  const key = toLocalDateKey();
  const cp = state.carbPlan;
  if (cp.overrides && cp.overrides[key]) return cp.overrides[key];
  if (cp.autoBySplit) {
    const split = getActiveSplit();
    const parts = split.exercises.map((e) => e.bodyPart || '');
    const name = split.name || '';
    if (parts.includes('腿') || parts.includes('背') || name.includes('腿') || name.includes('背')) {
      return 'high';
    }
    if (name.includes('休')) return 'low';
    return 'mid';
  }
  return cp.weekPattern[getMonIndex()] || 'mid';
}

function getCarbMeta(level) {
  if (level === 'high') return { label: '高碳日', short: '高', tip: '适合腿/背等大肌群冲重量' };
  if (level === 'low') return { label: '低碳日', short: '低', tip: '适合休息日控脂，多吃蔬菜和优质脂肪' };
  return { label: '中碳日', short: '中', tip: '适合胸/肩训练日，稳定供能' };
}

function unlockAudio() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
  } catch (e) {}
}

function playBeep() {
  try {
    const ctx = sharedAudioCtx;
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    [880, 1046].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.16);
      osc.stop(ctx.currentTime + idx * 0.16 + 0.15);
    });
  } catch (e) {}
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2200);
}

function formatMinSec(secondsLeft) {
  const safe = Math.max(0, Math.floor(secondsLeft));
  const m = Math.floor(safe / 60);
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function getRestRemainSec() {
  if (restPaused) return Math.max(0, Math.ceil(restPausedRemain));
  if (!restEndAt) return 0;
  return Math.max(0, Math.ceil((restEndAt - Date.now()) / 1000));
}

function getInlineRestHtml(ex) {
  const remain = getRestRemainSec();
  const total = Math.max(1, restTotalSec || ex.restSec || 90);
  const progress = Math.max(0, Math.min(1, remain / total));
  const offset = (43.98 * (1 - progress)).toFixed(2);
  return `
    <div class="inline-rest-pill ${restPaused ? 'paused' : ''}" id="inlineRest_${escapeHtml(ex.id)}">
      <svg class="inline-rest-ring-svg" viewBox="0 0 18 18" aria-hidden="true">
        <circle class="inline-rest-track" cx="9" cy="9" r="7"/>
        <circle class="inline-rest-progress" cx="9" cy="9" r="7" style="stroke-dashoffset:${offset}"/>
      </svg>
      <button class="inline-rest-time dot-num" data-action="togglePauseRest" title="${restPaused ? '继续计时' : '暂停计时'}">${formatMinSec(remain)}</button>
      <button class="inline-rest-stop" data-action="stopInlineRest" title="结束休息">×</button>
    </div>
  `;
}

function restoreInlineFooterLeft(exId) {
  if (!exId) return;
  const split = getActiveSplit();
  const ex = split && split.exercises.find((e) => e.id === exId);
  const slot = document.querySelector(`.ex-footer-left[data-ex-id="${CSS.escape(exId)}"]`);
  if (!slot || !ex) return;
  slot.innerHTML = `<span class="imbalance-pill">休${ex.restSec || 60}s</span>`;
}

function updateInlineRestDom(remain) {
  if (!restExId) return;
  const pill = document.getElementById(`inlineRest_${restExId}`);
  if (!pill) return;
  pill.classList.toggle('paused', restPaused);
  const timeBtn = pill.querySelector('.inline-rest-time');
  const ring = pill.querySelector('.inline-rest-progress');
  const total = Math.max(1, restTotalSec || 90);
  const progress = Math.max(0, Math.min(1, remain / total));
  if (timeBtn) {
    timeBtn.textContent = formatMinSec(remain);
    timeBtn.title = restPaused ? '继续计时' : '暂停计时';
  }
  if (ring) {
    ring.style.strokeDashoffset = (43.98 * (1 - progress)).toFixed(2);
  }
}

function stopRestTimer() {
  const prevExId = restExId;
  clearInterval(restTimer);
  restTimer = null;
  restEndAt = 0;
  restExId = '';
  restPaused = false;
  restPausedRemain = 0;
  document.getElementById('restBar').classList.add('hidden');
  restoreInlineFooterLeft(prevExId);
}

function syncRestTimer() {
  if (restPaused) {
    updateRestDisplay(restPausedRemain);
    updateInlineRestDom(restPausedRemain);
    return;
  }
  if (!restEndAt) return;
  const remain = Math.ceil((restEndAt - Date.now()) / 1000);
  if (remain <= 0) {
    stopRestTimer();
    playBeep();
    if (navigator.vibrate) navigator.vibrate([150, 80, 150]);
    showToast('休息结束，准备下一组！');
    return;
  }
  updateRestDisplay(remain);
  updateInlineRestDom(remain);
}

function togglePauseRestTimer() {
  if (!restExId) return;
  if (restPaused) {
    const sec = Math.max(1, restPausedRemain);
    restPaused = false;
    restEndAt = Date.now() + sec * 1000;
    clearInterval(restTimer);
    restTimer = setInterval(syncRestTimer, 250);
    syncRestTimer();
  } else {
    restPausedRemain = Math.max(1, getRestRemainSec());
    restPaused = true;
    restEndAt = 0;
    clearInterval(restTimer);
    restTimer = null;
    syncRestTimer();
  }
}

function startRestTimer(seconds, exId = '') {
  const prevExId = restExId;
  clearInterval(restTimer);
  if (prevExId && prevExId !== exId) {
    restoreInlineFooterLeft(prevExId);
  }
  restTotalSec = Math.max(1, Number(seconds) || 90);
  restExId = exId || '';
  restPaused = false;
  restPausedRemain = restTotalSec;
  restEndAt = Date.now() + restTotalSec * 1000;
  if (restExId) {
    const slot = document.querySelector(`.ex-footer-left[data-ex-id="${CSS.escape(restExId)}"]`);
    const ex = getActiveSplit().exercises.find((e) => e.id === restExId);
    if (slot && ex) slot.innerHTML = getInlineRestHtml(ex);
  }
  document.getElementById('restBar').classList.remove('hidden');
  syncRestTimer();
  restTimer = setInterval(syncRestTimer, 250);
}

function updateRestDisplay(secondsLeft) {
  const m = String(Math.floor(Math.max(0, secondsLeft) / 60)).padStart(2, '0');
  const s = String(Math.floor(Math.max(0, secondsLeft)) % 60).padStart(2, '0');
  document.getElementById('restTimeDisplay').textContent = `${m}:${s}`;
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && (restEndAt || restPaused)) syncRestTimer();
});

function getLastExerciseRecord(exName) {
  for (const session of state.history) {
    const found = session.exercises.find((e) => e.name === exName);
    if (found && found.sets.some((s) => s.done)) return found;
  }
  return null;
}

function formatLastPerformance(exName) {
  const found = getLastExerciseRecord(exName);
  if (!found) return '';
  const doneSets = found.sets.filter((s) => s.done && s.type !== 'warmup');
  const target = doneSets.length > 0 ? doneSets : found.sets.filter((s) => s.done);
  if (found.unilateral) {
    return '上次: ' + target.map((s) => `${s.weight || 0}kg(右${s.repsR || 0}/左${s.repsL || 0})`).join(' · ');
  }
  return '上次: ' + target.map((s) => `${s.weight || 0}kg×${s.reps || 0}`).join(' · ');
}

function calcVolume(split) {
  let totalSets = 0;
  let doneSets = 0;
  let volume = 0;
  split.exercises.forEach((ex) => {
    ex.sets.forEach((s) => {
      totalSets += 1;
      if (s.done) {
        doneSets += 1;
        if (s.type === 'warmup') return;
        const w = parseFloat(s.weight) || 0;
        if (ex.unilateral) {
          volume += w * ((parseFloat(s.repsR) || 0) + (parseFloat(s.repsL) || 0));
        } else {
          volume += w * (parseFloat(s.reps) || 0);
        }
      }
    });
  });
  return { totalSets, doneSets, volume: Math.round(volume) };
}

function renderBodyMapSvg(parts, ratio = 0, isComplete = false) {
  const has = (p) => parts.includes(p);
  const clampedRatio = Math.max(0, Math.min(1, ratio));
  const activeOpacity = clampedRatio <= 0 ? '0.16' : (0.3 + clampedRatio * 0.7).toFixed(2);
  const activeStrokeOpacity = isComplete ? '1' : '0.92';
  const mAttr = (active) =>
    active
      ? `class="hero-muscle-shape" data-target="1" fill="#F8C947" fill-opacity="${activeOpacity}" stroke="#141414" stroke-width="1.6" stroke-opacity="${activeStrokeOpacity}" stroke-linejoin="round"`
      : `class="hero-muscle-shape" data-target="0" fill="rgba(20,20,20,0.08)" fill-opacity="1" stroke="rgba(20,20,20,0.3)" stroke-width="1.1" stroke-linejoin="round"`;

  const isBack = has('背');
  const isChest = has('胸');
  const isShoulder = has('肩中') || has('肩前') || has('肩后');
  const isArm = has('二头') || has('三头');
  const isCore = has('核心');
  const isLeg = has('腿');

  if (isBack && !isChest) {
    return `
      <svg viewBox="0 0 64 76" width="100%" height="100%" aria-hidden="true">
        <circle cx="32" cy="9" r="5" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        <!-- 上背斜方肌 / 菱形肌 -->
        <path d="M24 16 L32 13 L40 16 L36 30 L32 34 L28 30 Z" ${mAttr(true)}/>
        <!-- 左背阔肌 倒三角轮廓 -->
        <path d="M12 22 C16 17 22 17 27 21 L30 36 L25 46 C19 40 14 31 12 22 Z" ${mAttr(true)}/>
        <!-- 右背阔肌 倒三角轮廓 -->
        <path d="M52 22 C48 17 42 17 37 21 L34 36 L39 46 C45 40 50 31 52 22 Z" ${mAttr(true)}/>
        <!-- 手臂与下肢浅色参考轮廓 -->
        <path d="M11 24 L7 42 L11 43 L16 30 Z" ${mAttr(isArm)}/>
        <path d="M53 24 L57 42 L53 43 L48 30 Z" ${mAttr(isArm)}/>
        <path d="M24 47 L40 47 L42 69 L35 69 L32 54 L29 69 L22 69 Z" ${mAttr(isLeg)}/>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 64 76" width="100%" height="100%" aria-hidden="true">
      <circle cx="32" cy="9" r="5" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
      <!-- 肩部三角肌 -->
      <path d="M15 20 C12 21 11 25 13 28 L18 26 L19 19 Z" ${mAttr(isShoulder)}/>
      <path d="M49 20 C52 21 53 25 51 28 L46 26 L45 19 Z" ${mAttr(isShoulder)}/>
      <!-- 胸肌左右块 -->
      <path d="M20 19 L31 20 L31 31 L20 29 C19 25 19 22 20 19 Z" ${mAttr(isChest)}/>
      <path d="M44 19 L33 20 L33 31 L44 29 C45 25 45 22 44 19 Z" ${mAttr(isChest)}/>
      <!-- 核心腹肌 -->
      <path d="M23 32 L41 32 L39 46 L25 46 Z" ${mAttr(isCore)}/>
      <!-- 手臂 -->
      <path d="M12 29 L17 28 L16 44 L10 43 Z" ${mAttr(isArm)}/>
      <path d="M52 29 L47 28 L48 44 L54 43 Z" ${mAttr(isArm)}/>
      <!-- 下肢腿部 -->
      <path d="M24 48 L31 48 L30 70 L22 70 Z" ${mAttr(isLeg)}/>
      <path d="M33 48 L40 48 L42 70 L34 70 Z" ${mAttr(isLeg)}/>
    </svg>
  `;
}

function getTrainedDateKeys() {
  const set = new Set();
  state.history.forEach((h) => {
    if (h.dateKey) set.add(h.dateKey);
    else if (h.id) set.add(toLocalDateKey(new Date(h.id)));
  });
  return set;
}

function hasTodayInProgressSets() {
  return state.templates.some((t) =>
    t.exercises.some((ex) => ex.sets.some((s) => s.done))
  );
}

function renderWeekStrip() {
  const monday = getMondayDate();
  const mondayKey = toLocalDateKey(monday);
  const todayKey = toLocalDateKey();
  const trainedKeys = getTrainedDateKeys();
  const hasTodayDone = hasTodayInProgressSets();
  const wkNames = ['一', '二', '三', '四', '五', '六', '日'];
  const stripEl = document.getElementById('weekStrip');
  let weekTrained = 0;

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    const key = toLocalDateKey(d);
    const isToday = key === todayKey;
    const isTrained = trainedKeys.has(key);
    const hasLog = isTrained || (isToday && hasTodayDone);
    if (hasLog) weekTrained += 1;
    return { key, num: d.getDate(), wk: wkNames[i], isToday, isTrained, hasLog };
  });

  if (stripEl.dataset.weekStart !== mondayKey || stripEl.children.length !== 7) {
    stripEl.dataset.weekStart = mondayKey;
    stripEl.innerHTML = days
      .map(
        (day) => `
        <div class="day-pill ${day.isToday ? 'today' : ''} ${day.isTrained ? 'trained' : ''} ${day.hasLog ? 'has-log' : ''}" data-day-key="${day.key}">
          <span class="day-wk">${day.wk}</span>
          <span class="day-num">${day.num}</span>
          <span class="day-dot"></span>
        </div>
      `
      )
      .join('');
  } else {
    days.forEach((day, idx) => {
      const pill = stripEl.children[idx];
      if (!pill) return;
      pill.classList.toggle('today', day.isToday);
      pill.classList.toggle('trained', day.isTrained);
      pill.classList.toggle('has-log', day.hasLog);
    });
  }

  document.getElementById('weekTrainedBadge').textContent = `已练 ${weekTrained} 天`;
}

function renderTodayCarbBanner() {
  const level = getTodayCarbLevel();
  const meta = getCarbMeta(level);
  const m = state.carbPlan.macros[level];
  const todayKey = toLocalDateKey();
  const done = !!(state.carbPlan.logs && state.carbPlan.logs[todayKey]);

  const banner = document.getElementById('todayCarbBanner');
  banner.innerHTML = `
    <div class="carb-bento-top">
      <span class="card-kicker">${meta.label}</span>
      <button class="ios-switch ${done ? 'on' : ''}" id="btnQuickCarbDone" aria-label="饮食打卡"></button>
    </div>
    <div>
      <div class="carb-bento-val dot-num">${m.c}<span style="font-size:14px;margin-left:2px;">g</span></div>
      <div class="carb-bento-meta">蛋 ${m.p}g · 脂 ${m.f}g · ${done ? '✓ 已达标' : '点切碳水'}</div>
    </div>
  `;

  banner.onclick = (e) => {
    if (e.target.id === 'btnQuickCarbDone') {
      e.stopPropagation();
      state.carbPlan.logs[todayKey] = !done;
      saveState();
      renderTodayCarbBanner();
      showToast(!done ? '今日碳循环饮食已达标 ✓' : '已取消今日饮食打卡');
      return;
    }
    currentTab = 'carb';
    render();
  };
}

function renderSplitTabs() {
  const container = document.getElementById('splitTabs');
  container.innerHTML = '';
  state.templates.forEach((tpl) => {
    const btn = document.createElement('button');
    btn.className = `split-tab ${state.activeSplitId === tpl.id ? 'active' : ''}`;
    btn.textContent = tpl.name;
    btn.onclick = () => {
      state.activeSplitId = tpl.id;
      saveState();
      render();
    };
    container.appendChild(btn);
  });
}

function getCollectedStampSvg() {
  const now = new Date();
  const dateText = `${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
  return `
    <svg viewBox="0 0 84 52" width="100%" height="100%" aria-label="已收录">
      <rect x="2" y="2" width="80" height="48" rx="7" fill="#F8C947" stroke="#141414" stroke-width="2"/>
      <rect x="6" y="6" width="72" height="40" rx="4.5" fill="none" stroke="#141414" stroke-width="1"/>
      <text x="42" y="25" text-anchor="middle" fill="#141414" font-size="14" font-weight="700" letter-spacing="2">已收录</text>
      <text x="42" y="39" text-anchor="middle" fill="#141414" font-size="9.5" font-weight="700" letter-spacing="1.2">${dateText}</text>
    </svg>
  `;
}

function getTodayCardioSummary(dateKey = toLocalDateKey()) {
  const logs = Array.isArray(state.cardioLogs) ? state.cardioLogs.filter((l) => l && l.dateKey === dateKey) : [];
  const totalKcal = logs.reduce((acc, l) => acc + (Number(l.kcal) || 0), 0);
  const totalMin = logs.reduce((acc, l) => acc + (Number(l.minutes) || 0), 0);
  return { logs, totalKcal, totalMin };
}

function renderTodayHero(split) {
  const { totalSets, doneSets, volume } = calcVolume(split);
  const cardio = getTodayCardioSummary();
  const isCardioOnly = totalSets === 0 && (split.name || '').includes('有氧');
  const hasCardio = cardio.logs.length > 0;
  const parts = Array.from(new Set(split.exercises.map((e) => e.bodyPart)));
  const ratio = totalSets > 0 ? doneSets / totalSets : (isCardioOnly && hasCardio ? 1 : 0);
  const isComplete = totalSets > 0 ? doneSets === totalSets : (isCardioOnly && hasCardio);
  const partsKey = parts.join(',');
  const heroBigText = isCardioOnly ? `${cardio.totalKcal} kcal` : `${doneSets}/${totalSets}`;
  const heroUnitText = isCardioOnly
    ? (hasCardio ? `有氧 ${cardio.logs.length} 项 · ${cardio.totalMin} 分钟 · ${cardio.totalKcal} kcal` : '未记有氧 · 在下方「有氧记录」点记有氧')
    : split.exercises.length === 0
      ? '暂无动作 · 点下方「添加动作」开始编排'
      : (hasCardio ? `动作 ${split.exercises.length} · 容量 ${volume} kg · 有氧 ${cardio.totalKcal} kcal` : `动作 ${split.exercises.length} · 容量 ${volume} kg`);
  const card = document.getElementById('todayHeroCard');

  if (card.dataset.splitId !== split.id || !document.getElementById('heroDotBig')) {
    card.dataset.splitId = split.id;
    card.innerHTML = `
      <div class="hero-top-bar">
        <span class="hero-kicker">今日 · ${escapeHtml(split.name)}训练</span>
        <div class="hero-body-mini" id="heroBodyMini" data-parts="${escapeHtml(partsKey)}">${renderBodyMapSvg(parts, ratio, isComplete)}</div>
      </div>
      <div class="hero-dot-big dot-num" id="heroDotBig">${heroBigText}</div>
      <div class="hero-unit" id="heroUnitText">${heroUnitText}</div>
      <div class="collected-stamp ${isComplete ? 'stamped' : ''}" id="todayCollectedStamp">${getCollectedStampSvg()}</div>
      <svg class="hero-wave-svg" viewBox="0 0 300 44" preserveAspectRatio="none">
        <path d="M 10 38 Q 75 6 140 38" fill="none" stroke="rgba(20,20,20,0.3)" stroke-width="1.4" stroke-dasharray="2 4.5"/>
        <path d="M 80 38 Q 150 2 220 38" fill="none" stroke="rgba(20,20,20,0.4)" stroke-width="1.4" stroke-dasharray="2 4.5"/>
        <path d="M 160 38 Q 225 10 290 38" fill="none" stroke="rgba(20,20,20,0.28)" stroke-width="1.4" stroke-dasharray="2 4.5"/>
        <circle cx="75" cy="22" r="2.6" fill="#F8C947" stroke="#141414" stroke-width="1"/>
        <circle cx="150" cy="20" r="3" fill="#FFF7EA" stroke="#141414" stroke-width="1"/>
        <circle cx="225" cy="24" r="2.6" fill="#F8C947" stroke="#141414" stroke-width="1"/>
      </svg>
    `;
    const bodyMini = document.getElementById('heroBodyMini');
    if (bodyMini) bodyMini.classList.toggle('complete', isComplete);
    return;
  }

  document.getElementById('heroDotBig').textContent = heroBigText;
  document.getElementById('heroUnitText').textContent = heroUnitText;
  const bodyMini = document.getElementById('heroBodyMini');
  if (bodyMini) {
    if (bodyMini.dataset.parts !== partsKey) {
      bodyMini.dataset.parts = partsKey;
      bodyMini.innerHTML = renderBodyMapSvg(parts, ratio, isComplete);
    } else {
      const activeOpacity = ratio <= 0 ? '0.05' : (0.16 + Math.min(1, ratio) * 0.84).toFixed(2);
      const strokeOpacity = isComplete ? '1' : '0.9';
      bodyMini.querySelectorAll('.hero-muscle-shape[data-target="1"]').forEach((el) => {
        el.setAttribute('fill-opacity', activeOpacity);
        el.setAttribute('stroke-opacity', strokeOpacity);
      });
    }
    bodyMini.classList.toggle('complete', isComplete);
  }
  const stamp = document.getElementById('todayCollectedStamp');
  if (stamp) stamp.classList.toggle('stamped', isComplete);
}

function getImbalanceBadge(ex) {
  if (!ex.unilateral) return '';
  let sumR = 0;
  let sumL = 0;
  let counted = 0;
  ex.sets.forEach((s) => {
    if (s.type === 'warmup') return;
    const r = parseFloat(s.repsR);
    const l = parseFloat(s.repsL);
    if (!isNaN(r) || !isNaN(l)) {
      sumR += r || 0;
      sumL += l || 0;
      counted += 1;
    }
  });
  if (counted === 0) return `<span class="imbalance-pill">单边模式 · 右手先练</span>`;
  const diff = sumL - sumR;
  if (diff === 0) return `<span class="imbalance-pill ok">✓ 左右次数已对齐 (${sumR}/${sumL})</span>`;
  if (diff > 0) return `<span class="imbalance-pill warn">左手多出 ${diff} 次，看齐右手</span>`;
  return `<span class="imbalance-pill ok">右手多 ${-diff} 次，追赶进度棒!</span>`;
}

function getSetLabel(s, idx) {
  if (s.type === 'warmup') return { text: '热', cls: 'warmup' };
  if (s.type === 'drop') return { text: '降', cls: 'drop' };
  return { text: String(idx + 1), cls: '' };
}

function getBestExerciseRecord(exName) {
  let bestWeight = 0;
  let bestWeightReps = 0;
  let bestVol = 0;
  let foundAny = false;
  state.history.forEach((session) => {
    const ex = session.exercises.find((e) => e.name === exName);
    if (!ex) return;
    ex.sets.forEach((s) => {
      if (!s.done || s.type === 'warmup') return;
      const w = parseFloat(s.weight) || 0;
      const r = ex.unilateral
        ? Math.min(parseFloat(s.repsR) || 0, parseFloat(s.repsL) || 0) || (parseFloat(s.repsR) || parseFloat(s.repsL) || 0)
        : (parseFloat(s.reps) || 0);
      if (w <= 0 || r <= 0) return;
      foundAny = true;
      if (w > bestWeight || (w === bestWeight && r > bestWeightReps)) {
        bestWeight = w;
        bestWeightReps = r;
      }
      if (w * r > bestVol) bestVol = w * r;
    });
  });
  return foundAny ? { bestWeight, bestWeightReps, bestVol } : null;
}

function getCheckBtnInnerSvg() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle class="check-circle" cx="12" cy="12" r="9.5"/><path class="check-tick" d="M8.2 12.4 L10.9 15.1 L16.2 9.4"/></svg>`;
}

function renderExercises(split) {
  const list = document.getElementById('exerciseList');
  list.innerHTML = '';

  split.exercises.forEach((ex, exIdx) => {
    const card = document.createElement('div');
    card.className = 'exercise-card';

    const lastRec = getLastExerciseRecord(ex.name);
    const lastText = lastRec ? formatLastPerformance(ex.name) : '';
    const bestRec = getBestExerciseRecord(ex.name);

    const headerHtml = `
      <div class="ex-header">
        <div class="ex-title-wrap">
          <div class="ex-title">
            <span>${exIdx + 1}. ${escapeHtml(ex.name)}</span>
            <span class="badge part">${escapeHtml(ex.bodyPart || '全身')}</span>
            <span class="badge">${escapeHtml(ex.targetReps)}次</span>
            ${ex.unilateral ? '<span class="badge unilateral">L/R</span>' : ''}
          </div>
          ${ex.note ? `<div class="ex-note">${escapeHtml(ex.note)}</div>` : ''}
          ${bestRec ? `<div class="ex-pr">🏆 历史最佳: ${bestRec.bestWeight}kg × ${bestRec.bestWeightReps}次</div>` : ''}
          ${
            lastText
              ? `<div class="ex-last-row">
                  <div class="ex-last">${escapeHtml(lastText)}</div>
                  <button class="mini-btn lime-text" data-action="copyLast">沿用上次</button>
                 </div>`
              : ''
          }
        </div>
        <div class="ex-actions">
          <button class="mini-btn" data-action="editEx" title="编辑动作与顺序">✎</button>
          <button class="mini-btn" data-action="delEx">删</button>
        </div>
      </div>
    `;

    const colHeaderHtml = ex.unilateral
      ? `<div class="sets-header uni"><span>组型</span><span>重量kg</span><span>右(先)</span><span>左</span><span>完成</span></div>`
      : `<div class="sets-header std"><span>组型</span><span>重量kg</span><span>次数</span><span>完成</span></div>`;

    const rowsHtml = ex.sets
      .map((s, sIdx) => {
        const doneClass = s.done ? 'done' : '';
        const lbl = getSetLabel(s, sIdx);
        const typeBtn = `<button class="set-type-btn ${lbl.cls}" data-action="cycleType" title="切换：正式/热身/递减">${lbl.text}</button>`;

        if (ex.unilateral) {
          return `
            <div class="set-row uni ${doneClass}" data-sidx="${sIdx}">
              ${typeBtn}
              <input class="set-input" type="number" step="0.5" inputmode="decimal" placeholder="kg" data-field="weight" value="${escapeHtml(s.weight)}" />
              <input class="set-input" type="number" inputmode="numeric" placeholder="右" data-field="repsR" value="${escapeHtml(s.repsR || '')}" />
              <input class="set-input" type="number" inputmode="numeric" placeholder="左" data-field="repsL" value="${escapeHtml(s.repsL || '')}" />
              <button class="check-btn ${s.done ? 'checked' : ''}" data-action="toggleDone" aria-label="完成该组">${getCheckBtnInnerSvg()}</button>
            </div>
          `;
        }
        return `
          <div class="set-row std ${doneClass}" data-sidx="${sIdx}">
            ${typeBtn}
            <input class="set-input" type="number" step="0.5" inputmode="decimal" placeholder="kg" data-field="weight" value="${escapeHtml(s.weight)}" />
            <input class="set-input" type="number" inputmode="numeric" placeholder="次数" data-field="reps" value="${escapeHtml(s.reps || '')}" />
            <button class="check-btn ${s.done ? 'checked' : ''}" data-action="toggleDone" aria-label="完成该组">${getCheckBtnInnerSvg()}</button>
          </div>
        `;
      })
      .join('');

    const footerLeftHtml = restExId === ex.id && (restEndAt || restPaused)
      ? getInlineRestHtml(ex)
      : `<span class="imbalance-pill">休${ex.restSec || 60}s</span>`;

    const footerHtml = `
      <div class="ex-footer">
        <div class="ex-footer-left" data-ex-id="${escapeHtml(ex.id)}">${footerLeftHtml}</div>
        <div class="set-row-btns">
          <button class="mini-btn" data-action="removeSet">- 减组</button>
          <button class="mini-btn" data-action="addSet">+ 加组</button>
        </div>
      </div>
    `;

    card.innerHTML = headerHtml + `<div class="sets-table">${colHeaderHtml}${rowsHtml}</div>` + footerHtml;

    card.querySelectorAll('.set-input').forEach((input) => {
      input.addEventListener('input', (e) => {
        const sIdx = Number(e.target.closest('.set-row').dataset.sidx);
        const field = e.target.dataset.field;
        ex.sets[sIdx][field] = e.target.value;
        saveState();
        renderTodayHero(split);
      });
    });

    card.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;

      if (action === 'toggleDone') {
        const row = btn.closest('.set-row');
        const sIdx = Number(row.dataset.sidx);
        const setObj = ex.sets[sIdx];
        setObj.done = !setObj.done;
        if (setObj.done && setObj.weight && ex.sets[sIdx + 1] && !ex.sets[sIdx + 1].weight) {
          ex.sets[sIdx + 1].weight = setObj.weight;
          const nextRow = card.querySelector(`.set-row[data-sidx="${sIdx + 1}"] input[data-field="weight"]`);
          if (nextRow) nextRow.value = setObj.weight;
        }
        saveState();

        row.classList.toggle('done', setObj.done);
        btn.classList.toggle('checked', setObj.done);
        if (setObj.done) {
          btn.classList.remove('just-checked');
          void btn.offsetWidth;
          btn.classList.add('just-checked');
          setTimeout(() => btn.classList.remove('just-checked'), 240);
        } else {
          btn.classList.remove('just-checked');
        }

        renderWeekStrip();
        renderTodayHero(split);
        renderSplashData();

        if (setObj.done) {
          unlockAudio();
          startRestTimer(ex.restSec || 60, ex.id);
          // 检测是否打破历史最佳 PR
          if (bestRec && setObj.type !== 'warmup') {
            const w = parseFloat(setObj.weight) || 0;
            const r = ex.unilateral
              ? Math.min(parseFloat(setObj.repsR) || 0, parseFloat(setObj.repsL) || 0) || (parseFloat(setObj.repsR) || parseFloat(setObj.repsL) || 0)
              : (parseFloat(setObj.reps) || 0);
            if (w > 0 && r > 0 && (w > bestRec.bestWeight || (w === bestRec.bestWeight && r > bestRec.bestWeightReps) || w * r > bestRec.bestVol)) {
              showToast(`🏆 新纪录！${ex.name} ${w}kg×${r}`);
            }
          }
        }
      } else if (action === 'togglePauseRest') {
        togglePauseRestTimer();
      } else if (action === 'stopInlineRest') {
        stopRestTimer();
      } else if (action === 'editEx') {
        openEditExerciseModal(exIdx);
      } else if (action === 'cycleType') {
        const sIdx = Number(btn.closest('.set-row').dataset.sidx);
        const order = ['normal', 'warmup', 'drop'];
        const cur = ex.sets[sIdx].type || 'normal';
        ex.sets[sIdx].type = order[(order.indexOf(cur) + 1) % order.length];
        saveState();
        render();
      } else if (action === 'copyLast' && lastRec) {
        ex.sets.forEach((s, i) => {
          const src = lastRec.sets[i] || lastRec.sets[lastRec.sets.length - 1];
          if (!src) return;
          s.weight = src.weight || '';
          if (ex.unilateral) {
            s.repsR = src.repsR || src.reps || '';
            s.repsL = src.repsL || src.reps || '';
          } else {
            s.reps = src.reps || src.repsR || '';
          }
        });
        saveState();
        render();
        showToast('已填入上次重量和次数');
      } else if (action === 'addSet') {
        const last = ex.sets[ex.sets.length - 1] || {};
        ex.sets.push(
          ex.unilateral
            ? { type: 'normal', weight: last.weight || '', repsR: '', repsL: '', done: false }
            : { type: 'normal', weight: last.weight || '', reps: '', done: false }
        );
        saveState();
        render();
      } else if (action === 'removeSet') {
        if (ex.sets.length > 1) {
          ex.sets.pop();
          saveState();
          render();
        }
      } else if (action === 'toggleUni') {
        ex.unilateral = !ex.unilateral;
        ex.sets = ex.sets.map((s) =>
          ex.unilateral
            ? { type: s.type || 'normal', weight: s.weight || '', repsR: s.reps || '', repsL: s.reps || '', done: s.done }
            : { type: s.type || 'normal', weight: s.weight || '', reps: s.repsR || s.reps || '', done: s.done }
        );
        saveState();
        render();
      } else if (action === 'delEx') {
        if (confirm(`确定删除「${ex.name}」吗？`)) {
          split.exercises.splice(exIdx, 1);
          saveState();
          render();
        }
      }
    });

    list.appendChild(card);
  });
}

function upsertBodyWeight(dateKey, weightVal) {
  const cleanVal = parseFloat(weightVal).toFixed(1).replace(/\.0$/, '');
  const existing = state.bodyWeights.find((b) => b.dateKey === dateKey);
  if (existing) existing.weight = cleanVal;
  else state.bodyWeights.push({ dateKey, weight: cleanVal });
  state.bodyWeights.sort((a, b) => a.dateKey.localeCompare(b.dateKey));
  if (state.bodyWeights.length > 0) {
    state.carbPlan.weight = parseFloat(state.bodyWeights[state.bodyWeights.length - 1].weight);
  }
}

function getWeightChangeStats() {
  const bws = state.bodyWeights || [];
  if (bws.length === 0) return { latest: null, prevDiff: null, totalDiff: null, goalDiff: null };
  const latest = parseFloat(bws[bws.length - 1].weight);
  const first = parseFloat(bws[0].weight);
  const prev = bws.length >= 2 ? parseFloat(bws[bws.length - 2].weight) : null;
  const goal = parseFloat(state.goalWeight);
  return {
    latest,
    prevDiff: prev !== null ? +(latest - prev).toFixed(1) : null,
    totalDiff: bws.length >= 2 ? +(latest - first).toFixed(1) : null,
    goalDiff: !isNaN(goal) ? +(latest - goal).toFixed(1) : null
  };
}

function renderBodyWeightChartSvg(list, large = false) {
  const h = large ? 112 : 54;
  const w = 320;
  const goal = parseFloat(state.goalWeight);
  const hasGoal = !isNaN(goal);

  if (!list || list.length === 0) {
    return `<svg class="${large ? 'bw-chart-lg' : 'bw-chart-svg'}" viewBox="0 0 ${w} ${h}"><line x1="10" y1="${h * 0.6}" x2="${w - 10}" y2="${h * 0.6}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4"/><text x="${w / 2}" y="${h * 0.45}" fill="#8b919d" font-size="11" text-anchor="middle">记录 2 次以上体重即可生成变化曲线</text></svg>`;
  }

  const slice = list.slice(large ? -20 : -10);
  const pts = slice.map((b) => parseFloat(b.weight)).filter((v) => !isNaN(v));
  const allVals = hasGoal ? [...pts, goal] : pts;
  const min = Math.min(...allVals) - 0.6;
  const max = Math.max(...allVals) + 0.6;
  const span = max - min || 1;
  const padTop = large ? 18 : 8;
  const padBot = large ? 20 : 8;
  const plotH = h - padTop - padBot;

  const yFor = (val) => (padTop + plotH - ((val - min) / span) * plotH).toFixed(1);

  let goalLine = '';
  if (hasGoal && large) {
    const gy = yFor(goal);
    goalLine = `<line x1="12" y1="${gy}" x2="${w - 12}" y2="${gy}" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.75"/><text x="14" y="${Math.max(11, Number(gy) - 4)}" fill="#38bdf8" font-size="10">目标 ${goal}kg</text>`;
  }

  if (pts.length === 1) {
    const cy = yFor(pts[0]);
    return `<svg class="${large ? 'bw-chart-lg' : 'bw-chart-svg'}" viewBox="0 0 ${w} ${h}">${goalLine}<line x1="14" y1="${cy}" x2="${w - 14}" y2="${cy}" stroke="#fb923c" stroke-width="2.2" stroke-dasharray="2 3"/><circle cx="${w - 14}" cy="${cy}" r="4.5" fill="#ffffff"/></svg>`;
  }

  const coords = pts.map((v, i) => {
    const x = (16 + (i / (pts.length - 1)) * (w - 32)).toFixed(1);
    const y = yFor(v);
    return [x, y, v, slice[i].dateKey.slice(5)];
  });
  const lineD = coords.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const areaD = `${lineD} L${coords[coords.length - 1][0]},${h - padBot + 4} L${coords[0][0]},${h - padBot + 4} Z`;
  const last = coords[coords.length - 1];
  const first = coords[0];
  const dots = large
    ? coords.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="#ffffff"/>`).join('') +
      `<text x="${first[0]}" y="${h - 4}" fill="#98a0b0" font-size="10" text-anchor="start">${first[3]}</text>` +
      `<text x="${last[0]}" y="${h - 4}" fill="#fed7aa" font-size="10" text-anchor="end">${last[3]} · ${last[2]}kg</text>`
    : `<circle cx="${last[0]}" cy="${last[1]}" r="4" fill="#ffffff"/>`;

  return `
    <svg class="${large ? 'bw-chart-lg' : 'bw-chart-svg'}" viewBox="0 0 ${w} ${h}">
      <defs>
        <linearGradient id="${large ? 'bwGradLg' : 'bwGrad'}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fb923c" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#fb923c" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${goalLine}
      <path d="${areaD}" fill="url(#${large ? 'bwGradLg' : 'bwGrad'})"/>
      <path d="${lineD}" fill="none" stroke="#fdba74" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}
    </svg>
  `;
}

const CARDIO_TYPES = [
  { id: 'stair', name: '爬楼机', met: 8.8, paramLabel: '档位', paramUnit: '档', defMin: 25, defParam: 8, factor: 0.04 },
  { id: 'run', name: '跑步', met: 9.5, paramLabel: '速度', paramUnit: 'km/h', defMin: 30, defParam: 9, factor: 0.08 },
  { id: 'incline', name: '爬坡', met: 7.2, paramLabel: '坡度', paramUnit: '%', defMin: 30, defParam: 12, factor: 0.05 },
  { id: 'swim', name: '游泳', met: 7.8, paramLabel: '速度/趟', paramUnit: '级', defMin: 35, defParam: 2, factor: 0.08 },
  { id: 'walk', name: '散步', met: 3.6, paramLabel: '步速', paramUnit: 'km/h', defMin: 40, defParam: 4.5, factor: 0.05 }
];
let cardioSelectedId = 'stair';
let cardioMinutes = 25;
let cardioParamVal = 8;

function estimateCardioKcal(typeObj, minutes, paramVal) {
  const latestBw = state.bodyWeights && state.bodyWeights.length
    ? parseFloat(state.bodyWeights[state.bodyWeights.length - 1].weight)
    : NaN;
  const bw = !isNaN(latestBw) && latestBw > 30 ? latestBw : (state.carbPlan?.weight || 70);
  const min = Math.max(0, Number(minutes) || 0);
  const delta = (Number(paramVal) || typeObj.defParam) - typeObj.defParam;
  const effMet = Math.max(2.0, typeObj.met * (1 + delta * typeObj.factor));
  return { kcal: Math.round(effMet * bw * (min / 60)), bw };
}

function renderBodyWeightCard() {
  if (!Array.isArray(state.cardioLogs)) state.cardioLogs = [];
  const todayKey = toLocalDateKey();
  const typeObj = CARDIO_TYPES.find((c) => c.id === cardioSelectedId) || CARDIO_TYPES[0];
  const { kcal, bw } = estimateCardioKcal(typeObj, cardioMinutes, cardioParamVal);
  const todayLogs = state.cardioLogs.filter((l) => l.dateKey === todayKey);
  const todayTotalKcal = todayLogs.reduce((acc, l) => acc + (Number(l.kcal) || 0), 0);

  document.getElementById('bodyWeightCard').innerHTML = `
    <div class="bw-header">
      <div>
        <div class="card-kicker">有氧记录</div>
        <div class="bw-val"><span class="dot-num" id="cardioEstKcal">${kcal}</span> <span style="font-size:13px;font-weight:700;">kcal 预计</span></div>
      </div>
      <span class="card-meta">${todayTotalKcal > 0 ? `今日累计 ${todayTotalKcal} kcal` : `按体重 ${bw}kg 估算`}</span>
    </div>
    <div class="cardio-pills" id="cardioPills">
      ${CARDIO_TYPES.map((c) => `<button class="cardio-pill ${c.id === cardioSelectedId ? 'active' : ''}" data-cid="${c.id}">${c.name}</button>`).join('')}
    </div>
    <div class="cardio-inputs">
      <div class="cardio-field">
        <label>时长 (分钟)</label>
        <input type="number" id="cardioMinInput" inputmode="numeric" min="1" value="${cardioMinutes}" />
      </div>
      <div class="cardio-field">
        <label>${typeObj.paramLabel} (${typeObj.paramUnit})</label>
        <input type="number" id="cardioParamInput" inputmode="decimal" step="0.5" value="${cardioParamVal}" />
      </div>
      <button class="mini-lime-btn" id="btnLogCardio" style="padding:10px 14px;align-self:end;">记有氧</button>
    </div>
    ${
      todayLogs.length
        ? `<div class="cardio-log-list">${todayLogs
            .map(
              (item) =>
                `<span class="cardio-log-chip">${escapeHtml(item.name)} ${item.minutes}分钟 (${item.param}${escapeHtml(item.unit)}) · ${item.kcal}kcal <button data-del-cardio="${item.id}" title="删除">×</button></span>`
            )
            .join('')}</div>`
        : ''
    }
  `;

  document.querySelectorAll('#cardioPills .cardio-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      cardioSelectedId = btn.dataset.cid;
      const next = CARDIO_TYPES.find((c) => c.id === cardioSelectedId) || CARDIO_TYPES[0];
      cardioMinutes = next.defMin;
      cardioParamVal = next.defParam;
      renderBodyWeightCard();
    });
  });

  const updateEst = () => {
    const { kcal: k } = estimateCardioKcal(typeObj, cardioMinutes, cardioParamVal);
    const el = document.getElementById('cardioEstKcal');
    if (el) el.textContent = k;
  };

  document.getElementById('cardioMinInput')?.addEventListener('input', (e) => {
    cardioMinutes = Math.max(0, parseFloat(e.target.value) || 0);
    updateEst();
  });
  document.getElementById('cardioParamInput')?.addEventListener('input', (e) => {
    cardioParamVal = parseFloat(e.target.value) || 0;
    updateEst();
  });

  document.getElementById('btnLogCardio')?.addEventListener('click', () => {
    if (cardioMinutes <= 0) {
      showToast('请输入有氧时长');
      return;
    }
    const { kcal: loggedKcal } = estimateCardioKcal(typeObj, cardioMinutes, cardioParamVal);
    state.cardioLogs.unshift({
      id: Date.now(),
      dateKey: todayKey,
      type: typeObj.id,
      name: typeObj.name,
      minutes: cardioMinutes,
      param: cardioParamVal,
      unit: typeObj.paramUnit,
      kcal: loggedKcal
    });
    saveState();
    renderBodyWeightCard();
    renderTodayHero(getActiveSplit());
    showToast(`已记录 ${typeObj.name} ${cardioMinutes} 分钟 · 约 ${loggedKcal} kcal`);
  });

  document.querySelectorAll('[data-del-cardio]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.delCardio);
      state.cardioLogs = state.cardioLogs.filter((l) => l.id !== id);
      saveState();
      renderBodyWeightCard();
      renderTodayHero(getActiveSplit());
    });
  });
}

function renderRoutinesView() {
  const container = document.getElementById('routineList');
  container.innerHTML = state.templates.map((tpl) => {
    const parts = Array.from(new Set(tpl.exercises.map((e) => e.bodyPart)));
    const names = tpl.exercises.map((e) => e.name).join(' · ') || '暂无动作，点击进入添加';
    const isActive = tpl.id === state.activeSplitId;
    return `
      <div class="routine-card ${isActive ? 'active-routine' : ''}" data-splitid="${tpl.id}">
        <div class="routine-info">
          <div class="routine-name">
            <span>${escapeHtml(tpl.name)}</span>
            ${isActive ? '<span class="badge part">当前</span>' : ''}
            <span class="badge">${tpl.exercises.length} 动作</span>
          </div>
          <div class="routine-ex-preview">${escapeHtml(names)}</div>
        </div>
        <div class="routine-body-box">${renderBodyMapSvg(parts)}</div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.routine-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.activeSplitId = card.dataset.splitid;
      currentTab = 'today';
      saveState();
      render();
    });
  });
}

const FOOD_MACRO_DB = [
  { name: '熟米饭', c: 25.9, p: 2.6, f: 0.3, defG: 200 },
  { name: '鸡胸肉 (熟)', c: 0.0, p: 31.0, f: 3.6, defG: 150 },
  { name: '瘦牛肉 (熟)', c: 0.0, p: 26.0, f: 5.5, defG: 150 },
  { name: '全蛋 (去壳)', c: 1.1, p: 12.6, f: 10.6, defG: 100 },
  { name: '蛋白粉', c: 6.0, p: 76.0, f: 4.0, defG: 30 },
  { name: '燕麦片 (干)', c: 66.0, p: 13.5, f: 6.7, defG: 60 },
  { name: '红薯 / 紫薯 (熟)', c: 20.1, p: 1.6, f: 0.2, defG: 200 },
  { name: '全麦面包', c: 43.0, p: 9.5, f: 3.2, defG: 80 },
  { name: '香蕉 (去皮)', c: 22.8, p: 1.1, f: 0.3, defG: 120 },
  { name: '三文鱼', c: 0.0, p: 20.4, f: 13.4, defG: 150 },
  { name: '脱脂牛奶', c: 5.0, p: 3.4, f: 0.2, defG: 250 },
  { name: '牛油果', c: 8.5, p: 2.0, f: 14.7, defG: 100 },
  { name: '杏仁 / 坚果', c: 21.6, p: 21.2, f: 49.9, defG: 25 },
  { name: '橄榄油', c: 0.0, p: 0.0, f: 100.0, defG: 10 }
];
let calcFoodIdx = 0;
let calcFoodGrams = FOOD_MACRO_DB[0].defG;

function calcFoodItemMacros(food, grams) {
  const ratio = Math.max(0, Number(grams) || 0) / 100;
  const c = +(food.c * ratio).toFixed(1);
  const p = +(food.p * ratio).toFixed(1);
  const f = +(food.f * ratio).toFixed(1);
  const kcal = Math.round(c * 4 + p * 4 + f * 9);
  return { c, p, f, kcal };
}

function renderCarbView() {
  const cp = state.carbPlan;
  if (!cp.foodLogs) cp.foodLogs = {};
  const todayKey = toLocalDateKey();
  const level = getTodayCarbLevel();
  const meta = getCarbMeta(level);
  const m = cp.macros[level];
  const kcal = Math.round(m.c * 4 + m.p * 4 + m.f * 9);
  const done = !!(cp.logs && cp.logs[todayKey]);
  const selectedFood = FOOD_MACRO_DB[calcFoodIdx] || FOOD_MACRO_DB[0];
  const calc = calcFoodItemMacros(selectedFood, calcFoodGrams);
  const todayFoods = Array.isArray(cp.foodLogs[todayKey]) ? cp.foodLogs[todayKey] : [];
  const totalLogged = todayFoods.reduce(
    (acc, item) => ({
      c: +(acc.c + item.c).toFixed(1),
      p: +(acc.p + item.p).toFixed(1),
      f: +(acc.f + item.f).toFixed(1),
      kcal: acc.kcal + item.kcal
    }),
    { c: 0, p: 0, f: 0, kcal: 0 }
  );

  document.getElementById('carbTodayCard').innerHTML = `
    <div class="card-top-row">
      <span class="card-kicker">今日执行 · ${meta.label}</span>
      <span class="card-meta">${kcal} kcal</span>
    </div>
    <div class="carb-level-tabs">
      <button class="carb-level-btn high ${level === 'high' ? 'active' : ''}" data-level="high">高碳日</button>
      <button class="carb-level-btn mid ${level === 'mid' ? 'active' : ''}" data-level="mid">中碳日</button>
      <button class="carb-level-btn low ${level === 'low' ? 'active' : ''}" data-level="low">低碳日</button>
    </div>
    <div class="macro-grid">
      <div class="macro-box"><div class="macro-num lime">${m.c}g</div><div class="macro-lbl">碳水</div></div>
      <div class="macro-box"><div class="macro-num">${m.p}g</div><div class="macro-lbl">蛋白质</div></div>
      <div class="macro-box"><div class="macro-num">${m.f}g</div><div class="macro-lbl">脂肪</div></div>
      <div class="macro-box"><div class="macro-num">${kcal}</div><div class="macro-lbl">总热量</div></div>
    </div>
    <div class="food-calc-box">
      <div class="food-calc-head">
        <span>食物营养计算器</span>
        <span id="calcTodaySumLabel">${todayFoods.length ? `已算合计: 碳${totalLogged.c} · 蛋${totalLogged.p} · 脂${totalLogged.f}g` : '按每100g自动换算'}</span>
      </div>
      <div class="food-calc-controls">
        <select id="calcFoodSelect">
          ${FOOD_MACRO_DB.map((item, idx) => `<option value="${idx}" ${idx === calcFoodIdx ? 'selected' : ''}>${escapeHtml(item.name)}</option>`).join('')}
        </select>
        <input type="number" id="calcFoodGrams" inputmode="decimal" min="0" step="5" value="${calcFoodGrams}" placeholder="克数" />
        <button class="mini-lime-btn" id="btnAddFoodEntry">+ 记入</button>
      </div>
      <div class="food-calc-result" id="calcResultRow">
        <div class="food-calc-stat"><strong>${calc.c}g</strong><span>碳水</span></div>
        <div class="food-calc-stat"><strong>${calc.p}g</strong><span>蛋白质</span></div>
        <div class="food-calc-stat"><strong>${calc.f}g</strong><span>脂肪</span></div>
        <div class="food-calc-stat"><strong>${calc.kcal}</strong><span>kcal</span></div>
      </div>
      <div class="food-calc-quick">
        <div class="food-calc-chips">
          <button class="mini-btn" data-g="50">50g</button>
          <button class="mini-btn" data-g="100">100g</button>
          <button class="mini-btn" data-g="150">150g</button>
          <button class="mini-btn" data-g="200">200g</button>
        </div>
        <span class="small-text muted">${selectedFood.name} / 100g</span>
      </div>
      ${
        todayFoods.length
          ? `<div class="food-log-list">${todayFoods
              .map(
                (f, idx) =>
                  `<span class="food-log-chip">${escapeHtml(f.name)} ${f.grams}g (${f.kcal}卡) <button data-del-food="${idx}" title="移除">×</button></span>`
              )
              .join('')}</div>`
          : ''
      }
    </div>
    <button class="${done ? 'btn-outline' : 'btn-lime'} full-width" id="btnCarbDoneToday">
      ${done ? '✓ 今日碳循环已打卡完成（点击撤销）' : '打卡：今日饮食已达标 ✓'}
    </button>
  `;

  const updateCalcPreview = () => {
    const food = FOOD_MACRO_DB[calcFoodIdx] || FOOD_MACRO_DB[0];
    const res = calcFoodItemMacros(food, calcFoodGrams);
    const row = document.getElementById('calcResultRow');
    if (row) {
      row.innerHTML = `
        <div class="food-calc-stat"><strong>${res.c}g</strong><span>碳水</span></div>
        <div class="food-calc-stat"><strong>${res.p}g</strong><span>蛋白质</span></div>
        <div class="food-calc-stat"><strong>${res.f}g</strong><span>脂肪</span></div>
        <div class="food-calc-stat"><strong>${res.kcal}</strong><span>kcal</span></div>
      `;
    }
  };

  document.getElementById('calcFoodSelect')?.addEventListener('change', (e) => {
    calcFoodIdx = Number(e.target.value) || 0;
    const food = FOOD_MACRO_DB[calcFoodIdx] || FOOD_MACRO_DB[0];
    calcFoodGrams = food.defG;
    const gInput = document.getElementById('calcFoodGrams');
    if (gInput) gInput.value = calcFoodGrams;
    updateCalcPreview();
  });

  document.getElementById('calcFoodGrams')?.addEventListener('input', (e) => {
    calcFoodGrams = Math.max(0, parseFloat(e.target.value) || 0);
    updateCalcPreview();
  });

  document.querySelectorAll('.food-calc-chips [data-g]').forEach((btn) => {
    btn.addEventListener('click', () => {
      calcFoodGrams = Number(btn.dataset.g) || 100;
      const gInput = document.getElementById('calcFoodGrams');
      if (gInput) gInput.value = calcFoodGrams;
      updateCalcPreview();
    });
  });

  document.getElementById('btnAddFoodEntry')?.addEventListener('click', () => {
    const food = FOOD_MACRO_DB[calcFoodIdx] || FOOD_MACRO_DB[0];
    const res = calcFoodItemMacros(food, calcFoodGrams);
    if (!cp.foodLogs[todayKey]) cp.foodLogs[todayKey] = [];
    cp.foodLogs[todayKey].push({ name: food.name, grams: calcFoodGrams, ...res });
    saveState();
    renderCarbView();
  });

  document.querySelectorAll('[data-del-food]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.delFood);
      if (Array.isArray(cp.foodLogs[todayKey])) {
        cp.foodLogs[todayKey].splice(idx, 1);
        saveState();
        renderCarbView();
      }
    });
  });

  document.querySelectorAll('.carb-level-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      cp.overrides[todayKey] = btn.dataset.level;
      saveState();
      renderCarbView();
      showToast(`今日已手动切换为${getCarbMeta(btn.dataset.level).label}`);
    });
  });

  document.getElementById('btnCarbDoneToday').addEventListener('click', () => {
    cp.logs[todayKey] = !done;
    saveState();
    renderCarbView();
    showToast(!done ? '今日饮食打卡成功！' : '已取消今日饮食打卡');
  });

  // 本周 7 天碳循环排班表
  const wkNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  const todayIdx = getMonIndex();
  const counts = { high: 0, mid: 0, low: 0 };
  cp.weekPattern.forEach((lv) => { counts[lv] = (counts[lv] || 0) + 1; });

  document.getElementById('carbScheduleCard').innerHTML = `
    <div class="card-top-row">
      <span class="card-kicker">本周碳循环排班</span>
      <span class="card-meta">${cp.autoBySplit ? '已开启练法联动' : `${counts.high}高 · ${counts.mid}中 · ${counts.low}低`}</span>
    </div>
    <div class="carb-mode-row">
      <span class="muted">按今日训练日自动匹配高/中碳</span>
      <button class="${cp.autoBySplit ? 'mini-lime-btn' : 'mini-btn'}" id="btnToggleAutoCarb">${cp.autoBySplit ? '✓ 自动联动' : '按星期排班'}</button>
    </div>
    <div class="carb-schedule-grid">
      ${cp.weekPattern
        .map((lv, idx) => {
          const metaLv = getCarbMeta(lv);
          return `
            <div class="carb-day-cell ${idx === todayIdx ? 'today-col' : ''}" data-dayidx="${idx}">
              <span class="carb-day-wk">${wkNames[idx]}</span>
              <span class="carb-day-badge ${lv}">${metaLv.short}</span>
            </div>
          `;
        })
        .join('')}
    </div>
  `;

  document.getElementById('btnToggleAutoCarb').addEventListener('click', () => {
    cp.autoBySplit = !cp.autoBySplit;
    if (cp.overrides[todayKey]) delete cp.overrides[todayKey];
    saveState();
    renderCarbView();
    showToast(cp.autoBySplit ? '已开启：按今日练什么自动配碳' : '已切换：按周一至周日固定排班');
  });

  document.querySelectorAll('.carb-day-cell').forEach((cell) => {
    cell.addEventListener('click', () => {
      const idx = Number(cell.dataset.dayidx);
      const order = ['high', 'mid', 'low'];
      const cur = cp.weekPattern[idx] || 'mid';
      cp.weekPattern[idx] = order[(order.indexOf(cur) + 1) % order.length];
      // 若改的是今天且之前手动覆盖过，清除今天覆盖保持同步
      if (idx === todayIdx && cp.overrides[todayKey]) delete cp.overrides[todayKey];
      saveState();
      renderCarbView();
    });
  });

  // 自动计算 + 手动微调宏量
  document.getElementById('carbConfigCard').innerHTML = `
    <div class="card-top-row">
      <span class="card-kicker">营养计算与克数微调</span>
      <span class="card-meta">可按体重自动算</span>
    </div>
    <div class="carb-config-row">
      <div class="form-group" style="margin-bottom:0;">
        <label>体重 (kg)</label>
        <input type="number" step="0.5" inputmode="decimal" id="carbWeightInput" value="${cp.weight}" />
      </div>
      <div class="form-group" style="margin-bottom:0;">
        <label>目标模式</label>
        <select id="carbGoalSelect">
          <option value="cut" ${cp.goal === 'cut' ? 'selected' : ''}>控脂塑形 (推荐)</option>
          <option value="maintain" ${cp.goal === 'maintain' ? 'selected' : ''}>维持重组</option>
          <option value="bulk" ${cp.goal === 'bulk' ? 'selected' : ''}>干净增肌</option>
        </select>
      </div>
    </div>
    <button class="mini-lime-btn full-width" id="btnRecalcCarb" style="padding:10px;margin-top:8px;">按体重与目标一键重算三档克数</button>

    <div class="macro-edit-table">
      <div class="macro-edit-row small-text muted" style="text-align:center;">
        <span>档位</span><span>碳水(g)</span><span>蛋白(g)</span><span>脂肪(g)</span>
      </div>
      ${['high', 'mid', 'low']
        .map((lv) => {
          const mm = cp.macros[lv];
          const lbl = lv === 'high' ? '高碳' : lv === 'mid' ? '中碳' : '低碳';
          return `
            <div class="macro-edit-row" data-lv="${lv}">
              <span class="carb-tag ${lv}" style="text-align:center;">${lbl}</span>
              <input type="number" inputmode="numeric" data-m="c" value="${mm.c}" />
              <input type="number" inputmode="numeric" data-m="p" value="${mm.p}" />
              <input type="number" inputmode="numeric" data-m="f" value="${mm.f}" />
            </div>
          `;
        })
        .join('')}
    </div>
  `;

  document.getElementById('btnRecalcCarb').addEventListener('click', () => {
    const w = parseFloat(document.getElementById('carbWeightInput').value) || 70;
    const g = document.getElementById('carbGoalSelect').value;
    const fresh = defaultCarbPlan(w, g);
    cp.weight = fresh.weight;
    cp.goal = fresh.goal;
    cp.macros = fresh.macros;
    saveState();
    renderCarbView();
    showToast(`已按 ${w}kg 重新计算碳循环克数`);
  });

  document.querySelectorAll('.macro-edit-row input').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      const lv = e.target.closest('.macro-edit-row').dataset.lv;
      const mKey = e.target.dataset.m;
      cp.macros[lv][mKey] = Math.max(0, Math.round(Number(e.target.value) || 0));
      saveState();
      renderCarbView();
    });
  });
}

function computeWeeklySets() {
  const counts = {};
  BODY_PARTS.forEach((p) => { counts[p] = 0; });
  const mondayMs = getMondayDate().getTime();

  state.history.forEach((session) => {
    if ((session.id || 0) >= mondayMs) {
      session.exercises.forEach((ex) => {
        const part = ex.bodyPart || '核心';
        ex.sets.forEach((s) => {
          if (s.done && s.type !== 'warmup') counts[part] = (counts[part] || 0) + 1;
        });
      });
    }
  });

  state.templates.forEach((tpl) => {
    tpl.exercises.forEach((ex) => {
      const part = ex.bodyPart || '核心';
      ex.sets.forEach((s) => {
        if (s.done && s.type !== 'warmup') counts[part] = (counts[part] || 0) + 1;
      });
    });
  });

  return counts;
}

function renderStatsWeightCard() {
  const bws = state.bodyWeights || [];
  const { latest, prevDiff, totalDiff, goalDiff } = getWeightChangeStats();
  const fmtDiff = (v) => (v === null ? '--' : `${v > 0 ? '+' : ''}${v} kg`);

  const rowsHtml = bws.length === 0
    ? `<div class="muted small-text" style="text-align:center;padding:8px 0;">暂无体重数据，在上方选择日期录入第一条吧</div>`
    : [...bws]
        .map((item, idx) => {
          const prev = idx > 0 ? parseFloat(bws[idx - 1].weight) : null;
          const cur = parseFloat(item.weight);
          let deltaHtml = '<span class="bw-delta">首次</span>';
          if (prev !== null) {
            const d = +(cur - prev).toFixed(1);
            const cls = d < 0 ? 'down' : d > 0 ? 'up' : '';
            deltaHtml = `<span class="bw-delta ${cls}">${d > 0 ? '+' : ''}${d} kg</span>`;
          }
          return { item, idx, deltaHtml };
        })
        .reverse()
        .map(
          ({ item, idx, deltaHtml }) => `
            <div class="bw-history-row">
              <span>${escapeHtml(item.dateKey)} · <strong>${escapeHtml(item.weight)} kg</strong></span>
              <div style="display:flex;align-items:center;gap:6px;">
                ${deltaHtml}
                <button class="mini-btn" data-delbw="${idx}">删</button>
              </div>
            </div>
          `
        )
        .join('');

  document.getElementById('statsWeightCard').innerHTML = `
    <div class="card-top-row">
      <span class="card-kicker">体重记录器与变化</span>
      <span class="card-meta">${goalDiff !== null ? `距目标 ${goalDiff > 0 ? '+' : ''}${goalDiff} kg` : `共 ${bws.length} 次`}</span>
    </div>
    <div class="bw-stats-metrics">
      <div class="bw-mini-box">
        <div class="bw-mini-val">${latest !== null ? `${latest} kg` : '--'}</div>
        <div class="bw-mini-lbl">当前体重</div>
      </div>
      <div class="bw-mini-box">
        <div class="bw-mini-val lime">${fmtDiff(prevDiff)}</div>
        <div class="bw-mini-lbl">较上次变化</div>
      </div>
      <div class="bw-mini-box">
        <div class="bw-mini-val">${fmtDiff(totalDiff)}</div>
        <div class="bw-mini-lbl">累计总变化</div>
      </div>
    </div>
    ${renderBodyWeightChartSvg(bws, true)}
    <div class="bw-goal-row">
      <span class="muted">目标体重 (画参考线，选填)</span>
      <input type="number" step="0.1" inputmode="decimal" id="statsGoalWeight" placeholder="如 68" value="${escapeHtml(state.goalWeight || '')}" />
    </div>
    <div class="bw-log-form">
      <input type="date" id="statsBwDate" value="${toLocalDateKey()}" />
      <input type="number" step="0.1" inputmode="decimal" id="statsBwVal" placeholder="体重 kg" />
      <button class="mini-lime-btn" id="btnStatsLogBw" style="padding:10px 12px;">记录</button>
    </div>
    <div class="bw-history-list">${rowsHtml}</div>
  `;

  document.getElementById('statsGoalWeight').addEventListener('change', (e) => {
    state.goalWeight = e.target.value.trim();
    saveState();
    renderStatsWeightCard();
  renderStatsMeasureCard();
  });

  document.getElementById('btnStatsLogBw').addEventListener('click', () => {
    const dateKey = document.getElementById('statsBwDate').value || toLocalDateKey();
    const val = document.getElementById('statsBwVal').value.trim();
    if (!val || isNaN(parseFloat(val))) {
      showToast('请输入有效的体重数字');
      return;
    }
    upsertBodyWeight(dateKey, val);
    saveState();
    renderStatsView();
    showToast(`已记录 ${dateKey} 体重 ${val}kg`);
  });

  document.querySelectorAll('[data-delbw]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.delbw);
      state.bodyWeights.splice(idx, 1);
      saveState();
      renderStatsView();
    });
  });
}

function renderStatsMeasureCard() {
  const ms = state.measurements || [];
  const latest = ms.length > 0 ? ms[ms.length - 1] : null;
  const first = ms.length >= 2 ? ms[0] : null;
  const fmtVal = (k) => (latest && latest[k] ? `${latest[k]} cm` : '--');
  const fmtDelta = (k) => {
    if (!latest || !first || !latest[k] || !first[k]) return '暂无对比';
    const d = +(parseFloat(latest[k]) - parseFloat(first[k])).toFixed(1);
    return `较首次 ${d > 0 ? '+' : ''}${d} cm`;
  };

  const listHtml = ms.length === 0
    ? `<div class="muted small-text" style="text-align:center;padding:6px 0;">可记录肩围 / 腰围 / 臂围，对比肩中束与减脂变化</div>`
    : [...ms]
        .map((m, idx) => ({ m, idx }))
        .reverse()
        .slice(0, 8)
        .map(({ m, idx }) => `
          <div class="bw-history-row">
            <span>${escapeHtml(m.dateKey)} · 肩 ${m.shoulder || '--'} / 腰 ${m.waist || '--'} / 臂 ${m.arm || '--'}</span>
            <button class="mini-btn" data-delms="${idx}">删</button>
          </div>
        `)
        .join('');

  document.getElementById('statsMeasureCard').innerHTML = `
    <div class="card-top-row">
      <span class="card-kicker">围度记录（肩 / 腰 / 臂 cm）</span>
      <span class="card-meta">共 ${ms.length} 次</span>
    </div>
    <div class="bw-stats-metrics">
      <div class="bw-mini-box">
        <div class="bw-mini-val lime">${fmtVal('shoulder')}</div>
        <div class="bw-mini-lbl">肩围 · ${fmtDelta('shoulder')}</div>
      </div>
      <div class="bw-mini-box">
        <div class="bw-mini-val">${fmtVal('waist')}</div>
        <div class="bw-mini-lbl">腰围 · ${fmtDelta('waist')}</div>
      </div>
      <div class="bw-mini-box">
        <div class="bw-mini-val">${fmtVal('arm')}</div>
        <div class="bw-mini-lbl">臂围 · ${fmtDelta('arm')}</div>
      </div>
    </div>
    <div class="measure-form">
      <input type="date" id="msDate" value="${toLocalDateKey()}" />
      <input type="number" step="0.5" inputmode="decimal" id="msShoulder" placeholder="肩" />
      <input type="number" step="0.5" inputmode="decimal" id="msWaist" placeholder="腰" />
      <input type="number" step="0.5" inputmode="decimal" id="msArm" placeholder="臂" />
      <button class="mini-lime-btn" id="btnLogMeasure" style="padding:9px 10px;">记</button>
    </div>
    <div class="bw-history-list">${listHtml}</div>
  `;

  document.getElementById('btnLogMeasure').addEventListener('click', () => {
    const dateKey = document.getElementById('msDate').value || toLocalDateKey();
    const shoulder = document.getElementById('msShoulder').value.trim();
    const waist = document.getElementById('msWaist').value.trim();
    const arm = document.getElementById('msArm').value.trim();
    if (!shoulder && !waist && !arm) {
      showToast('请至少填写一项围度数字');
      return;
    }
    const existing = state.measurements.find((m) => m.dateKey === dateKey);
    if (existing) {
      if (shoulder) existing.shoulder = shoulder;
      if (waist) existing.waist = waist;
      if (arm) existing.arm = arm;
    } else {
      state.measurements.push({ dateKey, shoulder, waist, arm });
    }
    state.measurements.sort((a, b) => a.dateKey.localeCompare(b.dateKey));
    saveState();
    renderStatsView();
    showToast(`${dateKey} 围度已记录`);
  });

  document.querySelectorAll('[data-delms]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.measurements.splice(Number(btn.dataset.delms), 1);
      saveState();
      renderStatsView();
    });
  });
}

function renderStatsView() {
  const totalSessions = state.history.length;
  const totalVolume = state.history.reduce((acc, h) => acc + (Number(h.volume) || 0), 0);
  const bws = state.bodyWeights || [];
  let bwDisplay = '--';
  let bwSub = '未记体重';
  if (bws.length >= 1) {
    bwDisplay = `${bws[bws.length - 1].weight} kg`;
    if (bws.length >= 2) {
      const d = (parseFloat(bws[bws.length - 1].weight) - parseFloat(bws[0].weight)).toFixed(1);
      bwSub = `${d > 0 ? '+' : ''}${d} kg 变化`;
    } else {
      bwSub = '最近体重';
    }
  }

  const mondayMs = getMondayDate().getTime();
  const weekSessions = state.history.filter((h) => (h.id || 0) >= mondayMs).length;
  const carbDoneDays = Object.values(state.carbPlan.logs || {}).filter(Boolean).length;

  const bwNum = bws.length >= 1 ? bws[bws.length - 1].weight : '--';

  document.getElementById('statsGrid').innerHTML = `
    <div class="stat-tile aura-obsidian">
      <div class="stat-tile-lbl">累计完成训练</div>
      <div class="stat-tile-val dot-num">${totalSessions}</div>
      <div class="stat-tile-sub">本周已完成 ${weekSessions} 次</div>
      <div class="dotted-ruler"></div>
    </div>
    <div class="stat-tile aura-blue">
      <div class="stat-tile-lbl">累计举铁总容量</div>
      <div class="stat-tile-val dot-num">${totalVolume.toLocaleString()}</div>
      <div class="stat-tile-sub">kg · 正式组累计</div>
    </div>
    <div class="stat-tile aura-ember">
      <div class="stat-tile-lbl">当前体重</div>
      <div class="stat-tile-val"><span class="dot-num">${bwNum}</span> <span style="font-size:13px;">kg</span></div>
      <div class="stat-tile-sub">${bwSub}</div>
    </div>
    <div class="stat-tile aura-magenta">
      <div class="stat-tile-lbl">碳循环打卡</div>
      <div class="stat-tile-val"><span class="dot-num">${carbDoneDays}</span> <span style="font-size:13px;">天</span></div>
      <div class="stat-tile-sub">饮食达标累计</div>
    </div>
  `;

  renderStatsWeightCard();
  renderStatsMeasureCard();

  const dayCounts = {};
  state.history.forEach((h) => {
    const k = h.dateKey || toLocalDateKey(new Date(h.id));
    dayCounts[k] = (dayCounts[k] || 0) + 1;
  });
  const thisMonday = getMondayDate();
  const startMonday = new Date(thisMonday.getFullYear(), thisMonday.getMonth(), thisMonday.getDate() - 77);
  let hmHtml = '';
  for (let w = 0; w < 12; w += 1) {
    hmHtml += '<div class="hm-col">';
    for (let d = 0; d < 7; d += 1) {
      const cellDate = new Date(startMonday.getFullYear(), startMonday.getMonth(), startMonday.getDate() + w * 7 + d);
      const key = toLocalDateKey(cellDate);
      const c = dayCounts[key] || 0;
      const lv = c >= 2 ? 'lv3' : c === 1 ? 'lv2' : '';
      hmHtml += `<div class="hm-cell ${lv}" title="${key}"></div>`;
    }
    hmHtml += '</div>';
  }
  document.getElementById('activityHeatmap').innerHTML = hmHtml;
  document.getElementById('heatmapTotalLabel').textContent = `${totalSessions} 次`;

  const counts = computeWeeklySets();
  const maxVal = Math.max(12, ...Object.values(counts));
  document.getElementById('weeklyPartBars').innerHTML = BODY_PARTS.map((p) => {
    const val = counts[p] || 0;
    const pct = Math.min(100, Math.round((val / maxVal) * 100));
    return `
      <div class="bp-bar-row">
        <span>${p}</span>
        <div class="bp-track"><div class="bp-fill" style="width:${pct}%"></div></div>
        <span style="text-align:right;font-variant-numeric:tabular-nums;">${val} 组</span>
      </div>
    `;
  }).join('');

  const list = document.getElementById('historyList');
  document.getElementById('historyCount').textContent = `${state.history.length} 次记录`;
  if (state.history.length === 0) {
    list.innerHTML = `<div class="history-card muted">还没有保存过训练记录。在「今日」页打勾完成后点底部绿色保存按钮就会出现在这里。</div>`;
    return;
  }

  list.innerHTML = state.history
    .map((h, idx) => {
      const exLines = h.exercises
        .map((ex) => {
          const doneSets = ex.sets.filter((s) => s.done);
          if (doneSets.length === 0) return '';
          const detail = ex.unilateral
            ? doneSets.map((s) => `${s.type === 'warmup' ? '[热]' : s.type === 'drop' ? '[降]' : ''}${s.weight || 0}kg(右${s.repsR || 0}/左${s.repsL || 0})`).join(' · ')
            : doneSets.map((s) => `${s.type === 'warmup' ? '[热]' : s.type === 'drop' ? '[降]' : ''}${s.weight || 0}kg×${s.reps || 0}`).join(' · ');
          return `<div class="history-ex"><strong>${escapeHtml(ex.name)}</strong>：${escapeHtml(detail)}</div>`;
        })
        .join('');

      const cardioItems = Array.isArray(h.cardioItems) ? h.cardioItems : [];
      const cardioLine = cardioItems.length
        ? `<div class="history-ex"><strong>有氧记录</strong>：${cardioItems
            .map((c) => `${escapeHtml(c.name)} ${c.minutes}分钟 (${escapeHtml(String(c.param))}${escapeHtml(c.unit || '')}) · ${c.kcal}kcal`)
            .join(' · ')}</div>`
        : '';

      const bwText = h.bodyWeight ? ` · 体重 ${escapeHtml(h.bodyWeight)}kg` : '';
      const metaSummary = h.volume > 0 || !h.cardioKcal
        ? `容量 ${h.volume} kg${h.cardioKcal ? ` · 有氧 ${h.cardioKcal} kcal` : ''}`
        : `有氧 ${h.cardioMinutes || 0} 分钟 · 消耗 ${h.cardioKcal} kcal`;
      return `
        <div class="history-card">
          <div class="history-top">
            <div>
              <div class="history-title">${escapeHtml(h.splitName)}</div>
              <div class="history-meta">${escapeHtml(h.dateLabel)} · ${metaSummary}${bwText}</div>
            </div>
            <button class="mini-btn" onclick="deleteHistory(${idx})">删除</button>
          </div>
          ${exLines}
          ${cardioLine}
        </div>
      `;
    })
    .join('');
}

window.deleteHistory = function (idx) {
  if (confirm('删除这条历史记录？')) {
    state.history.splice(idx, 1);
    saveState();
    renderStatsView();
  }
};

function renderLibraryModal() {
  document.getElementById('libPartFilter').innerHTML = BODY_PARTS.map((p) =>
    `<button class="filter-pill ${libFilterPart === p ? 'active' : ''}" data-part="${p}">${p}</button>`
  ).join('');

  const items = EXERCISE_LIBRARY[libFilterPart] || [];
  document.getElementById('libChips').innerHTML = items.map((item, idx) =>
    `<button class="lib-chip" data-libidx="${idx}">+ ${escapeHtml(item.name)}</button>`
  ).join('');
}

function renderSplitManageModal() {
  document.getElementById('splitManageList').innerHTML = state.templates.map((tpl, idx) => `
    <div class="split-manage-item" data-idx="${idx}">
      <input type="text" value="${escapeHtml(tpl.name)}" data-role="splitNameInput" />
      <button class="mini-btn" data-role="delSplit">删除</button>
    </div>
  `).join('');
}

function render() {
  document.getElementById('todayLabel').textContent = formatDateCN();
  document.querySelectorAll('.nav-item').forEach((el) => {
    el.classList.toggle('active', el.dataset.tab === currentTab);
  });

  document.getElementById('viewToday').classList.toggle('hidden', currentTab !== 'today');
  document.getElementById('viewCarb').classList.toggle('hidden', currentTab !== 'carb');
  document.getElementById('viewStats').classList.toggle('hidden', currentTab !== 'stats');

  if (currentTab === 'today') {
    const split = getActiveSplit();
    renderWeekStrip();
    renderTodayCarbBanner();
    renderSplitTabs();
    renderTodayHero(split);
    renderExercises(split);
    renderBodyWeightCard();
  } else if (currentTab === 'carb') {
    renderCarbView();
  } else {
    renderStatsView();
  }
  renderSplashData();
}

document.querySelectorAll('.nav-item').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextTab = btn.dataset.tab;
    const isSwitching = nextTab !== currentTab;
    currentTab = nextTab;
    render();
    if (isSwitching) {
      document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('play-anim'));
      void btn.offsetWidth;
      btn.classList.add('play-anim');
      clearTimeout(btn._animTimer);
      btn._animTimer = setTimeout(() => btn.classList.remove('play-anim'), 280);
    }
  });
});

document.querySelectorAll('.rest-chip[data-delta]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const delta = Number(btn.dataset.delta);
    if (restPaused) {
      restPausedRemain = Math.max(5, restPausedRemain + delta);
      syncRestTimer();
      return;
    }
    if (!restEndAt) return;
    restEndAt = Math.max(Date.now() + 5000, restEndAt + delta * 1000);
    syncRestTimer();
  });
});

document.getElementById('btnStopRest').addEventListener('click', stopRestTimer);

document.getElementById('btnSaveSession').addEventListener('click', () => {
  const split = getActiveSplit();
  const { doneSets, volume } = calcVolume(split);
  const todayKey = toLocalDateKey();
  const cardio = getTodayCardioSummary(todayKey);

  if (doneSets === 0 && cardio.logs.length === 0) {
    showToast(split.exercises.length === 0 ? '请先添加动作或点「记有氧」后再保存' : '请先至少勾选完成 1 组或记录有氧再保存');
    return;
  }

  const bwInput = document.getElementById('inputBodyWeight');
  const bw = bwInput ? bwInput.value.trim() : '';
  if (bw && !isNaN(parseFloat(bw))) {
    upsertBodyWeight(todayKey, bw);
  }

  state.history.unshift({
    id: Date.now(),
    dateKey: todayKey,
    dateLabel: formatDateCN(),
    splitName: split.name,
    volume,
    bodyWeight: bw,
    cardioKcal: cardio.totalKcal,
    cardioMinutes: cardio.totalMin,
    cardioItems: cardio.logs.map((l) => ({
      name: l.name,
      minutes: l.minutes,
      param: l.param,
      unit: l.unit,
      kcal: l.kcal
    })),
    exercises: JSON.parse(JSON.stringify(split.exercises))
  });

  split.exercises.forEach((ex) => {
    ex.sets.forEach((s) => { s.done = false; });
  });

  saveState();
  stopRestTimer();
  showToast(doneSets === 0 ? `有氧训练已保存（${cardio.totalKcal} kcal），本周打卡 +1！` : '训练已保存，本周打卡 +1！');
  render();
});

// 编辑动作与调序弹窗
const modalEditEx = document.getElementById('modalEditExercise');
function openEditExerciseModal(exIdx) {
  editingExIdx = exIdx;
  const ex = getActiveSplit().exercises[exIdx];
  if (!ex) return;
  document.getElementById('editExName').value = ex.name || '';
  document.getElementById('editExPart').value = ex.bodyPart || '胸';
  document.getElementById('editExTargetReps').value = ex.targetReps || '10-12';
  document.getElementById('editExRest').value = ex.restSec || 60;
  document.getElementById('editExUnilateral').checked = !!ex.unilateral;
  document.getElementById('editExNote').value = ex.note || '';
  modalEditEx.classList.remove('hidden');
}

document.getElementById('btnCloseEditModal').addEventListener('click', () => modalEditEx.classList.add('hidden'));

document.getElementById('btnMoveExUp').addEventListener('click', () => {
  const arr = getActiveSplit().exercises;
  if (editingExIdx <= 0) return;
  [arr[editingExIdx - 1], arr[editingExIdx]] = [arr[editingExIdx], arr[editingExIdx - 1]];
  editingExIdx -= 1;
  saveState();
  render();
  showToast('已上移一位');
});

document.getElementById('btnMoveExDown').addEventListener('click', () => {
  const arr = getActiveSplit().exercises;
  if (editingExIdx < 0 || editingExIdx >= arr.length - 1) return;
  [arr[editingExIdx + 1], arr[editingExIdx]] = [arr[editingExIdx], arr[editingExIdx + 1]];
  editingExIdx += 1;
  saveState();
  render();
  showToast('已下移一位');
});

document.getElementById('btnSaveEditExercise').addEventListener('click', () => {
  const ex = getActiveSplit().exercises[editingExIdx];
  if (!ex) return;
  const newName = document.getElementById('editExName').value.trim();
  if (!newName) {
    showToast('动作名称不能为空');
    return;
  }
  const nextUni = document.getElementById('editExUnilateral').checked;
  if (nextUni !== !!ex.unilateral) {
    ex.unilateral = nextUni;
    ex.sets = ex.sets.map((s) =>
      nextUni
        ? { type: s.type || 'normal', weight: s.weight || '', repsR: s.reps || '', repsL: s.reps || '', done: s.done }
        : { type: s.type || 'normal', weight: s.weight || '', reps: s.repsR || s.reps || '', done: s.done }
    );
  }
  ex.name = newName;
  ex.bodyPart = document.getElementById('editExPart').value;
  ex.targetReps = document.getElementById('editExTargetReps').value.trim() || '10-12';
  ex.restSec = Math.max(15, Number(document.getElementById('editExRest').value) || 60);
  ex.note = document.getElementById('editExNote').value.trim();
  modalEditEx.classList.add('hidden');
  saveState();
  render();
  showToast('动作修改已保存');
});

// 添加动作弹窗
const modalAdd = document.getElementById('modalAddExercise');
document.getElementById('btnAddExercise').addEventListener('click', () => {
  renderLibraryModal();
  modalAdd.classList.remove('hidden');
});
document.getElementById('btnCloseAddModal').addEventListener('click', () => modalAdd.classList.add('hidden'));

document.getElementById('libPartFilter').addEventListener('click', (e) => {
  const part = e.target.dataset.part;
  if (!part) return;
  libFilterPart = part;
  document.getElementById('newExPart').value = part;
  renderLibraryModal();
});

document.getElementById('libChips').addEventListener('click', (e) => {
  const idx = e.target.dataset.libidx;
  if (idx === undefined) return;
  const item = (EXERCISE_LIBRARY[libFilterPart] || [])[Number(idx)];
  if (!item) return;
  document.getElementById('newExName').value = item.name;
  document.getElementById('newExPart').value = libFilterPart;
  document.getElementById('newExTargetReps').value = item.targetReps;
  document.getElementById('newExRest').value = item.restSec;
  document.getElementById('newExUnilateral').checked = !!item.unilateral;
  document.getElementById('newExNote').value = item.note || '';
});

document.getElementById('btnConfirmAddExercise').addEventListener('click', () => {
  const name = document.getElementById('newExName').value.trim();
  if (!name) {
    showToast('请填写或点选动作名称');
    return;
  }
  const bodyPart = document.getElementById('newExPart').value;
  const setsCount = Math.max(1, Math.min(12, Number(document.getElementById('newExSets').value) || 3));
  const targetReps = document.getElementById('newExTargetReps').value.trim() || '10-12';
  const restSec = Math.max(15, Number(document.getElementById('newExRest').value) || 60);
  const unilateral = document.getElementById('newExUnilateral').checked;
  const note = document.getElementById('newExNote').value.trim();

  getActiveSplit().exercises.push({
    id: 'ex_' + Date.now(),
    name,
    bodyPart,
    targetReps,
    restSec,
    unilateral,
    note,
    sets: makeSets(setsCount, unilateral)
  });

  document.getElementById('newExName').value = '';
  document.getElementById('newExNote').value = '';
  modalAdd.classList.add('hidden');
  saveState();
  render();
  showToast('动作已添加');
});

// 管理分化日弹窗
const modalSplits = document.getElementById('modalSplits');
const openSplitsModal = () => {
  renderSplitManageModal();
  modalSplits.classList.remove('hidden');
};
document.getElementById('btnManageSplits').addEventListener('click', openSplitsModal);
document.getElementById('btnCloseSplitsModal').addEventListener('click', () => {
  modalSplits.classList.add('hidden');
  render();
});

document.getElementById('splitManageList').addEventListener('input', (e) => {
  if (e.target.dataset.role !== 'splitNameInput') return;
  const idx = Number(e.target.closest('.split-manage-item').dataset.idx);
  const val = e.target.value.trim();
  if (val) {
    state.templates[idx].name = val;
    saveState();
  }
});

document.getElementById('splitManageList').addEventListener('click', (e) => {
  if (e.target.dataset.role !== 'delSplit') return;
  if (state.templates.length <= 1) {
    showToast('至少保留 1 个训练日');
    return;
  }
  const idx = Number(e.target.closest('.split-manage-item').dataset.idx);
  if (confirm(`删除训练日「${state.templates[idx].name}」？`)) {
    const removed = state.templates.splice(idx, 1)[0];
    if (state.activeSplitId === removed.id) {
      state.activeSplitId = state.templates[0].id;
    }
    saveState();
    renderSplitManageModal();
    render();
  }
});

document.getElementById('btnAddSplit').addEventListener('click', () => {
  const name = document.getElementById('newSplitName').value.trim();
  if (!name) return;
  const newId = 'split_' + Date.now();
  state.templates.push({ id: newId, name, exercises: [] });
  state.activeSplitId = newId;
  document.getElementById('newSplitName').value = '';
  saveState();
  renderSplitManageModal();
  render();
  showToast(`已新增训练日「${name}」`);
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// ==========================================
// Supabase 云端数据库同步模块
// ==========================================
function loadCloudCfg() {
  try {
    const raw = localStorage.getItem(CLOUD_CFG_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      url: (parsed.url || DEFAULT_SUPABASE_URL || '').replace(/\/+$/, ''),
      anonKey: parsed.anonKey || DEFAULT_SUPABASE_ANON_KEY || '',
      accessToken: parsed.accessToken || '',
      refreshToken: parsed.refreshToken || '',
      expiresAt: parsed.expiresAt || 0,
      userId: parsed.userId || '',
      email: parsed.email || '',
      lastSyncAt: parsed.lastSyncAt || ''
    };
  } catch (e) {
    return { url: DEFAULT_SUPABASE_URL, anonKey: DEFAULT_SUPABASE_ANON_KEY, accessToken: '', refreshToken: '', expiresAt: 0, userId: '', email: '', lastSyncAt: '' };
  }
}

let cloudCfg = loadCloudCfg();
let cloudSyncTimer = null;
let cloudStatusState = 'idle'; // 'idle' | 'syncing' | 'synced' | 'error'
let lastCloudError = '';

function saveCloudCfg() {
  localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(cloudCfg));
}

function isCloudConfigured() {
  return !!(cloudCfg.url && cloudCfg.anonKey);
}

function isCloudLoggedIn() {
  return !!(isCloudConfigured() && cloudCfg.accessToken && cloudCfg.userId);
}

function updateCloudUI(status = cloudStatusState) {
  cloudStatusState = status;
  const pill = document.getElementById('btnCloud');
  if (pill) {
    pill.classList.remove('synced', 'syncing', 'error');
    if (!isCloudConfigured()) {
      pill.textContent = '☁ 未配置';
    } else if (!isCloudLoggedIn()) {
      pill.textContent = '☁ 未登录';
    } else if (status === 'syncing') {
      pill.textContent = '☁ 同步中';
      pill.classList.add('syncing');
    } else if (status === 'error') {
      pill.textContent = '☁ 待同步';
      pill.classList.add('error');
    } else {
      pill.textContent = '☁ 已同步';
      pill.classList.add('synced');
    }
  }

  const authSec = document.getElementById('cloudAuthSection');
  const loggedSec = document.getElementById('cloudLoggedSection');
  const acctLine = document.getElementById('cloudAccountLine');
  const modalTitle = modalCloud ? modalCloud.querySelector('.modal-header h3') : null;
  const details = document.getElementById('cloudConfigDetails');
  const divider = document.getElementById('cloudConfigDivider');
  if (!authSec) return;

  const hasBakedConfig = !!(DEFAULT_SUPABASE_URL && DEFAULT_SUPABASE_ANON_KEY);
  if (details) details.classList.toggle('hidden', hasBakedConfig);
  if (divider) divider.classList.toggle('hidden', hasBakedConfig);

  document.getElementById('cfgSbUrl').value = cloudCfg.url || '';
  document.getElementById('cfgSbKey').value = cloudCfg.anonKey || '';
  if (!isCloudConfigured() && details) details.open = true;

  if (!isCloudLoggedIn()) {
    if (modalTitle) modalTitle.textContent = '账号登录';
    authSec.classList.remove('hidden');
    loggedSec.classList.add('hidden');
  } else {
    if (modalTitle) modalTitle.textContent = '账号与云同步';
    const syncTime = cloudCfg.lastSyncAt ? new Date(cloudCfg.lastSyncAt).toLocaleTimeString('zh-CN', { hour12: false }) : '尚未同步';
    const statusText = status === 'syncing'
      ? '同步中...'
      : status === 'error'
        ? `待同步${lastCloudError ? `（${lastCloudError}）` : ''}`
        : `已同步 · ${syncTime}`;
    if (acctLine) acctLine.textContent = `当前账号：${cloudCfg.email} · ${statusText}`;
    authSec.classList.add('hidden');
    loggedSec.classList.remove('hidden');
  }
}

async function sbFetch(path, options = {}, useAuth = false) {
  const headers = {
    apikey: cloudCfg.anonKey,
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  if (useAuth) {
    headers.Authorization = `Bearer ${cloudCfg.accessToken}`;
  }
  const res = await fetch(`${cloudCfg.url}${path}`, { ...options, headers });
  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch (e) {}
  if (!res.ok) {
    const msg = (json && (json.error_description || json.msg || json.message)) || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return json;
}

async function ensureValidToken() {
  if (!isCloudLoggedIn()) return false;
  if (Date.now() < (cloudCfg.expiresAt || 0) - 60000) return true;
  if (!cloudCfg.refreshToken) {
    cloudCfg.accessToken = '';
    cloudCfg.expiresAt = 0;
    lastCloudError = '登录已过期，请重新登录';
    saveCloudCfg();
    updateCloudUI('idle');
    return false;
  }
  try {
    const data = await sbFetch('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: JSON.stringify({ refresh_token: cloudCfg.refreshToken })
    });
    cloudCfg.accessToken = data.access_token;
    cloudCfg.refreshToken = data.refresh_token || cloudCfg.refreshToken;
    cloudCfg.expiresAt = Date.now() + (data.expires_in || 3600) * 1000;
    lastCloudError = '';
    saveCloudCfg();
    return true;
  } catch (e) {
    cloudCfg.accessToken = '';
    cloudCfg.refreshToken = '';
    cloudCfg.expiresAt = 0;
    lastCloudError = '登录已过期，请重新登录';
    saveCloudCfg();
    updateCloudUI('idle');
    return false;
  }
}

async function pushCloudState() {
  clearTimeout(cloudSyncTimer);
  if (!(await ensureValidToken())) return false;
  updateCloudUI('syncing');
  try {
    await sbFetch(
      '/rest/v1/diary_state?on_conflict=user_id',
      {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify({
          user_id: cloudCfg.userId,
          data: state,
          updated_at: new Date().toISOString()
        })
      },
      true
    );
    lastCloudError = '';
    cloudCfg.lastSyncAt = Date.now();
    saveCloudCfg();
    updateCloudUI('synced');
    return true;
  } catch (e) {
    lastCloudError = e.message || '上传失败';
    updateCloudUI('error');
    return false;
  }
}

async function syncWithCloud(mode = 'auto', isManual = false) {
  // mode: 'auto' | 'forcePull' | 'forcePush'
  clearTimeout(cloudSyncTimer);
  if (!(await ensureValidToken())) {
    if (isManual) showToast(lastCloudError || '登录已过期，请重新登录');
    return false;
  }
  if (mode === 'forcePush') {
    const ok = await pushCloudState();
    if (ok) {
      showToast('已上传本地数据到云端 ✓');
    } else if (isManual) {
      showToast(`上传失败: ${lastCloudError || '请检查网络'}`);
    }
    return ok;
  }
  updateCloudUI('syncing');
  try {
    const rows = await sbFetch(
      `/rest/v1/diary_state?user_id=eq.${encodeURIComponent(cloudCfg.userId)}&select=data,updated_at`,
      { method: 'GET' },
      true
    );
    const remoteRow = Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
    if (remoteRow && remoteRow.data && Array.isArray(remoteRow.data.templates)) {
      const remoteTs = remoteRow.data.updatedAt || new Date(remoteRow.updated_at).getTime() || 0;
      const localTs = state.updatedAt || 0;
      if (mode === 'forcePull' || remoteTs > localTs) {
        state = normalizeState(remoteRow.data);
        saveState(true);
        render();
        lastCloudError = '';
        cloudCfg.lastSyncAt = Date.now();
        saveCloudCfg();
        updateCloudUI('synced');
        if (mode === 'forcePull') showToast('已从云端拉取最新记录 ✓');
        return true;
      }
      if (localTs > remoteTs) {
        const pushed = await pushCloudState();
        if (!pushed && isManual) showToast(`同步失败: ${lastCloudError || '请检查网络'}`);
        return pushed;
      }
      lastCloudError = '';
      cloudCfg.lastSyncAt = Date.now();
      saveCloudCfg();
      updateCloudUI('synced');
      return true;
    } else {
      const pushed = await pushCloudState();
      if (!pushed && isManual) showToast(`同步失败: ${lastCloudError || '请检查网络'}`);
      return pushed;
    }
  } catch (e) {
    lastCloudError = e.message || '网络异常';
    updateCloudUI('error');
    if (mode !== 'auto' || isManual) showToast(`同步失败: ${lastCloudError}`);
    return false;
  }
}

function scheduleCloudPush() {
  if (!isCloudLoggedIn()) return;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => {
    if (navigator.onLine) pushCloudState();
    else updateCloudUI('error');
  }, 1500);
}

const modalCloud = document.getElementById('modalCloud');
document.getElementById('btnCloud').addEventListener('click', () => {
  updateCloudUI();
  modalCloud.classList.remove('hidden');
});
document.getElementById('btnCloseCloudModal').addEventListener('click', () => modalCloud.classList.add('hidden'));

document.getElementById('btnSaveSbConfig').addEventListener('click', () => {
  const url = document.getElementById('cfgSbUrl').value.trim().replace(/\/+$/, '');
  const key = document.getElementById('cfgSbKey').value.trim();
  if (!url || !key) {
    showToast('请填完整 Project URL 和 Anon Key');
    return;
  }
  cloudCfg.url = url;
  cloudCfg.anonKey = key;
  saveCloudCfg();
  updateCloudUI();
  showToast('Supabase 连接已保存');
});

async function handleCloudAuth(isSignup) {
  if (!isCloudConfigured()) {
    showToast('请先填写下方的 Supabase 连接配置');
    return;
  }
  const email = document.getElementById('cloudEmail').value.trim();
  const password = document.getElementById('cloudPassword').value;
  if (!email || password.length < 6) {
    showToast('请填写邮箱和至少 6 位密码');
    return;
  }
  try {
    const endpoint = isSignup ? '/auth/v1/signup' : '/auth/v1/token?grant_type=password';
    const data = await sbFetch(endpoint, {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (!data.access_token) {
      showToast('注册成功！请先去邮箱点确认链接再登录');
      return;
    }
    cloudCfg.accessToken = data.access_token;
    cloudCfg.refreshToken = data.refresh_token || '';
    cloudCfg.expiresAt = Date.now() + (data.expires_in || 3600) * 1000;
    cloudCfg.userId = data.user?.id || '';
    cloudCfg.email = data.user?.email || email;
    saveCloudCfg();
    // 若切换成新账号，清空上一位用户的本地缓存以免串数据
    if (state.ownerUserId && state.ownerUserId !== cloudCfg.userId) {
      state = makeFreshState(cloudCfg.userId);
      saveState(true);
      render();
    } else {
      state.ownerUserId = cloudCfg.userId;
    }
    document.getElementById('cloudPassword').value = '';
    updateCloudUI('syncing');
    const ok = await syncWithCloud('auto', true);
    if (ok) {
      modalCloud.classList.add('hidden');
      showToast('登录并同步成功 ✓');
    }
  } catch (e) {
    showToast(`失败: ${e.message}`);
  }
}

async function runManualCloudAction(btnEl, busyText, actionFn) {
  const origText = btnEl.textContent;
  btnEl.disabled = true;
  btnEl.textContent = busyText;
  try {
    const ok = await actionFn();
    if (ok) modalCloud.classList.add('hidden');
  } finally {
    btnEl.disabled = false;
    btnEl.textContent = origText;
  }
}

document.getElementById('btnCloudLogin').addEventListener('click', () => handleCloudAuth(false));
document.getElementById('btnCloudSignup').addEventListener('click', () => handleCloudAuth(true));
document.getElementById('btnCloudSyncNow').addEventListener('click', (e) => {
  runManualCloudAction(e.currentTarget, '正在同步...', async () => {
    const ok = await syncWithCloud('auto', true);
    if (ok) showToast('双向同步完成 ✓');
    return ok;
  });
});
document.getElementById('btnCloudPushForce').addEventListener('click', (e) => {
  runManualCloudAction(e.currentTarget, '正在上传...', () => syncWithCloud('forcePush', true));
});
document.getElementById('btnCloudPullForce').addEventListener('click', (e) => {
  if (!confirm('确定用云端数据覆盖当前手机上的记录吗？')) return;
  runManualCloudAction(e.currentTarget, '正在拉取...', () => syncWithCloud('forcePull', true));
});
document.getElementById('btnCloudLogout').addEventListener('click', () => {
  cloudCfg.accessToken = '';
  cloudCfg.refreshToken = '';
  cloudCfg.userId = '';
  cloudCfg.expiresAt = 0;
  saveCloudCfg();
  state = makeFreshState('');
  saveState(true);
  render();
  updateCloudUI();
  showToast('已退出登录并重置为默认模板');
});

window.addEventListener('online', () => { if (isCloudLoggedIn()) syncWithCloud('auto'); });
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && isCloudLoggedIn()) syncWithCloud('auto');
});

// ==========================================
// 全屏开屏旋转刻度盘舞台 (60/120fps 优化 + 塔罗圆盘徽章)
// ==========================================
let splashOpen = true;
let wheelAngleDeg = 0;
let wheelVel = 0;
let wheelSnapTarget = 0;
let wheelDragging = false;
let wheelMovedDist = 0;
let splashRafId = null;
let dialSpokeCount = 8;
let dialStepDeg = 45;
let lastSnappedSpokeIdx = -1;
let dialBuiltSignature = '';
let cachedPivotEl = null;
let cachedSpokeEls = [];
let cachedVideoEls = [];
let dialVideosPlaying = false;
let lastVideoActiveIdx = -1;
let pendingMainSync = false;

const COS_ASSET_BASE = 'https://guangzhou-1323409431.cos.ap-guangzhou.myqcloud.com/workout-tracker/assets';
const COS_CARDIO_VIDEO = 'https://guangzhou-1323409431.cos.ap-guangzhou.myqcloud.com/jimeng-2026-12-03-5279-%E4%BB%A5%E5%8F%82%E8%80%83%E5%9B%BE%E4%B8%BA%E9%A6%96%E5%B8%A7%E3%80%82%E7%8B%AC%E7%9C%BC%E7%89%9B%E4%BB%94%E4%BB%8E%E4%B8%80%E8%86%9D%E5%BE%AE%E6%8A%AC%E3%80%81%E5%8F%8C%E9%9D%B4%E8%85%BE%E7%A9%BA%E7%9A%84%E5%A7%BF%E5%8A%BF%E8%BD%BB%E8%BD%BB%E8%90%BD%E5%9C%B0%EF%BC%8C%E6%8E%A5%E7%9D%80%E8%B8%A9%E7%9D%80%E5%9D%87%E5%8C%80%E7%9A%84%E6%8B%8D%E5%AD%90%EF%BC%8C....mp4';

function getDialSplitMeta(tpl) {
  const n = (tpl.name || '').trim();
  if (n.includes('胸')) return { cn: '胸部', en: 'CHEST', label: '胸训练', video: `${COS_ASSET_BASE}/tarot-chest.mp4`, sprite: './assets/tarot-chest-sprite.webp?v=49', poster: `${COS_ASSET_BASE}/tarot-chest.webp` };
  if (n.includes('背')) return { cn: '背部', en: 'BACK', label: '背训练', video: `${COS_ASSET_BASE}/tarot-back.mp4`, sprite: './assets/tarot-back-sprite.webp?v=49', poster: `${COS_ASSET_BASE}/tarot-back.webp` };
  if (n.includes('肩')) return { cn: '肩部', en: 'SHOULDER', label: '肩训练', video: `${COS_ASSET_BASE}/tarot-shoulder.mp4`, sprite: './assets/tarot-shoulder-sprite.webp?v=49', poster: `${COS_ASSET_BASE}/tarot-shoulder.webp` };
  if (n.includes('腿')) return { cn: '腿部', en: 'LEGS', label: '腿训练', video: `${COS_ASSET_BASE}/tarot-legs.mp4`, sprite: './assets/tarot-legs-sprite.webp?v=49', poster: `${COS_ASSET_BASE}/tarot-legs.webp` };
  if (n.includes('臂')) return { cn: '手臂', en: 'ARMS', label: '手臂训练', video: `${COS_ASSET_BASE}/tarot-arms.mp4`, sprite: './assets/tarot-arms-sprite.webp?v=49', poster: `${COS_ASSET_BASE}/tarot-arms.webp` };
  if (n.includes('有氧')) return { cn: '有氧', en: 'CARDIO', label: '有氧训练', video: COS_CARDIO_VIDEO, sprite: './assets/tarot-cardio-sprite.webp?v=51', poster: './assets/tarot-cardio.webp?v=51' };
  const enSub = /^[a-zA-Z0-9\s\-]+$/.test(n) ? n.toUpperCase() : 'CUSTOM';
  return { cn: n || '训练', en: enSub, label: n || '自定义训练', isCustomText: true, video: '', sprite: '', poster: '' };
}

function buildDialGeometry() {
  const ticksEl = document.getElementById('dialTicks');
  const spokesEl = document.getElementById('dialSpokes');
  if (!ticksEl || !spokesEl) return;

  const tpls = state.templates;
  const sig = tpls.map((t) => `${t.id}:${t.name}:${calcVolume(t).doneSets}/${calcVolume(t).totalSets}`).join('|');
  if (sig === dialBuiltSignature && spokesEl.childElementCount > 0) return;
  dialBuiltSignature = sig;

  const count = Math.max(8, Math.ceil(8 / Math.max(1, tpls.length)) * tpls.length);
  dialSpokeCount = count;
  dialStepDeg = 360 / count;

  const ticksPerSpoke = 8;
  const totalTicks = count * ticksPerSpoke;
  const tickStep = 360 / totalTicks;
  ticksEl.innerHTML = Array.from({ length: totalTicks }, (_, i) => {
    const deg = i * tickStep;
    const isMajor = i % ticksPerSpoke === 0;
    const tickRadius = isMajor ? -483 : -468;
    return `<div class="dial-tick ${isMajor ? 'major' : ''}" style="transform: rotate(${deg}deg) translate(${tickRadius}px, -50%)"></div>`;
  }).join('');

  spokesEl.innerHTML = Array.from({ length: count }, (_, i) => {
    const tpl = tpls[i % tpls.length];
    const meta = getDialSplitMeta(tpl);
    const deg = i * dialStepDeg;
    const bgStyle = meta.poster ? ` style="background-image: url('${meta.poster}')"` : '';
    const charLen = Array.from(meta.cn).length;
    const sizeCls = charLen <= 2 ? 'sz-lg' : charLen <= 4 ? 'sz-md' : 'sz-sm';
    const innerHtml = meta.isCustomText
      ? `
          <div class="dial-medallion-wrap dial-medallion-text-card">
            <div class="dial-text-ring"></div>
            <div class="dial-text-kicker">CUSTOM</div>
            <div class="dial-text-main ${sizeCls}">${escapeHtml(meta.cn)}</div>
            <div class="dial-text-sub">训练日</div>
          </div>
        `
      : `
          <div class="dial-medallion-wrap"${bgStyle}>
            <video class="dial-medallion-video" data-video="${meta.video}" poster="${meta.poster}" muted playsinline webkit-playsinline loop preload="none"></video>
            <img class="dial-medallion-poster" src="${meta.poster}" alt="${escapeHtml(meta.label)}" draggable="false" />
            <canvas class="dial-medallion-canvas" width="320" height="320" data-sprite="${meta.sprite}"></canvas>
          </div>
        `;

    return `
      <div class="dial-spoke" data-spoke-idx="${i}" data-sid="${escapeHtml(tpl.id)}" style="transform: rotate(${deg}deg)">
        <div class="dial-sticker">
          ${innerHtml}
        </div>
      </div>
    `;
  }).join('');

  cachedPivotEl = document.getElementById('dialPivot');
  cachedSpokeEls = Array.from(spokesEl.querySelectorAll('.dial-spoke'));
  cachedVideoEls = cachedSpokeEls.map((el) => el.querySelector('.dial-medallion-canvas'));
  cachedRealVideoEls = cachedSpokeEls.map((el) => el.querySelector('.dial-medallion-video'));
  cachedRealVideoEls.forEach((v) => {
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    const wrap = v.closest('.dial-medallion-wrap');
    const markLiveVideo = () => {
      if (splashOpen && v.classList.contains('is-active') && !v.paused && v.currentTime > 0) {
        if (wrap) wrap.classList.add('is-video-playing');
        stopDialSpriteLoop();
      }
    };
    v.addEventListener('playing', markLiveVideo);
    v.addEventListener('timeupdate', markLiveVideo);
    v.addEventListener('canplay', () => {
      if (splashOpen && v.classList.contains('is-active') && v.paused) {
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      }
    });
  });
  dialVideosPlaying = false;
  lastVideoActiveIdx = -1;
}

let cachedRealVideoEls = [];
const dialSpriteCache = new Map();
let dialSpriteTimer = null;
let dialSpriteFrame = 0;

function stopDialSpriteLoop() {
  if (dialSpriteTimer !== null) {
    clearInterval(dialSpriteTimer);
    dialSpriteTimer = null;
  }
}

function drawDialSpriteFrame(canvas, img, frameIdx) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const cols = 6;
  const tile = 320;
  const f = frameIdx % 36;
  const sx = (f % cols) * tile;
  const sy = Math.floor(f / cols) * tile;
  ctx.clearRect(0, 0, tile, tile);
  ctx.drawImage(img, sx, sy, tile, tile, 0, 0, tile, tile);
}

function loadDialSprite(url, onReady) {
  let entry = dialSpriteCache.get(url);
  if (entry) {
    if (entry.ready) onReady(entry.img);
    else entry.waiters.push(onReady);
    return;
  }
  const img = new Image();
  entry = { img, ready: false, waiters: [onReady] };
  dialSpriteCache.set(url, entry);
  img.onload = () => {
    entry.ready = true;
    const list = entry.waiters.splice(0);
    list.forEach((cb) => cb(img));
  };
  img.src = url;
}

function pauseActiveDialMedia() {
  stopDialSpriteLoop();
  lastVideoActiveIdx = -1;
  for (let i = 0; i < cachedVideoEls.length; i++) {
    const cvs = cachedVideoEls[i];
    const v = cachedRealVideoEls[i];
    const wrap = cvs ? cvs.closest('.dial-medallion-wrap') : null;
    if (cvs) cvs.classList.remove('is-active', 'is-anim-ready');
    if (wrap) wrap.classList.remove('is-video-playing');
    if (v) {
      v.autoplay = false;
      v.classList.remove('is-active');
      if (!v.paused) v.pause();
    }
  }
}

function setDialVideosSpinning(forcePlay = false) {
  const activeIdx = splashOpen ? getNearestSpokeIndex(wheelAngleDeg) : -1;
  if (!forcePlay && activeIdx === lastVideoActiveIdx) return;
  lastVideoActiveIdx = activeIdx;
  stopDialSpriteLoop();

  for (let i = 0; i < cachedVideoEls.length; i++) {
    const cvs = cachedVideoEls[i];
    const v = cachedRealVideoEls[i];
    const wrap = cvs ? cvs.closest('.dial-medallion-wrap') : null;
    if (i !== activeIdx) {
      if (cvs) cvs.classList.remove('is-active', 'is-anim-ready');
      if (wrap) wrap.classList.remove('is-video-playing');
      if (v) {
        v.autoplay = false;
        v.classList.remove('is-active');
        if (!v.paused) v.pause();
      }
    }
  }

  if (!splashOpen || activeIdx < 0 || !cachedVideoEls[activeIdx]) return;
  const activeCanvas = cachedVideoEls[activeIdx];
  const activeVideo = cachedRealVideoEls[activeIdx];
  const activeWrap = activeCanvas.closest('.dial-medallion-wrap');
  const spriteUrl = activeCanvas.dataset.sprite;
  activeCanvas.classList.add('is-active');

  // 1) 启动腾讯云 COS 原版 24fps 高清 MP4
  let liveVideoReady = false;
  if (activeVideo) {
    if (!activeVideo.getAttribute('src') && activeVideo.dataset.video) {
      activeVideo.src = activeVideo.dataset.video;
    }
    activeVideo.muted = true;
    activeVideo.defaultMuted = true;
    activeVideo.autoplay = true;
    if (activeVideo.preload !== 'auto') activeVideo.preload = 'auto';
    activeVideo.classList.add('is-active');
    if (activeVideo.readyState >= 2 && !activeVideo.paused && activeVideo.currentTime > 0) {
      liveVideoReady = true;
      if (activeWrap) activeWrap.classList.add('is-video-playing');
    } else if (forcePlay || activeVideo.paused) {
      const p = activeVideo.play();
      if (p && p.then) {
        p.then(() => {
          activeVideo.dataset.unlocked = '1';
        }).catch(() => {});
      }
    }
  }

  // 2) 若高清视频还在缓冲或被省电模式拦截，用轻量雪碧图即时兜底播放
  if (!liveVideoReady && spriteUrl) {
    loadDialSprite(spriteUrl, (img) => {
      if (!splashOpen || getNearestSpokeIndex(wheelAngleDeg) !== activeIdx) return;
      if (!activeCanvas.classList.contains('is-active')) return;
      if (activeWrap && activeWrap.classList.contains('is-video-playing')) return;
      dialSpriteFrame = 0;
      drawDialSpriteFrame(activeCanvas, img, dialSpriteFrame);
      activeCanvas.classList.add('is-anim-ready');
      stopDialSpriteLoop();
      dialSpriteTimer = setInterval(() => {
        if (!splashOpen || !activeCanvas.classList.contains('is-active') || (activeWrap && activeWrap.classList.contains('is-video-playing'))) {
          stopDialSpriteLoop();
          return;
        }
        dialSpriteFrame = (dialSpriteFrame + 1) % 36;
        drawDialSpriteFrame(activeCanvas, img, dialSpriteFrame);
      }, 95);
    });
  }
}

function getSplitLastTrainedDays(split) {
  if (!split || !Array.isArray(state.history) || !state.history.length) return null;
  const hit = state.history.find((h) => h && h.splitName === split.name);
  if (!hit || !hit.dateKey) return null;
  const [hy, hm, hd] = String(hit.dateKey).split('-').map(Number);
  if (!hy || !hm || !hd) return null;
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const hitUtc = Date.UTC(hy, hm - 1, hd);
  return Math.max(0, Math.round((todayUtc - hitUtc) / 86400000));
}

function getNearestSpokeIndex(angleDeg) {
  const rawIdx = Math.round(-angleDeg / dialStepDeg);
  return ((rawIdx % dialSpokeCount) + dialSpokeCount) % dialSpokeCount;
}

function updateSplashMissionText(split) {
  const { totalSets, doneSets, volume } = calcVolume(split);
  const cardio = getTodayCardioSummary();
  const isCardioOnly = totalSets === 0 && (split.name || '').includes('有氧');
  const level = getTodayCarbLevel();
  const m = state.carbPlan.macros[level];
  const dialMeta = getDialSplitMeta(split);
  const daysAgo = getSplitLastTrainedDays(split);

  const cnEl = document.getElementById('dialReadoutCn');
  const enEl = document.getElementById('dialReadoutEn');
  const titleEl = document.getElementById('splashMissionTitle');
  const metricEl = document.getElementById('splashDotMetric');
  const subEl = document.getElementById('splashMissionSub');
  const enterTextEl = document.getElementById('splashEnterText');

  if (cnEl) cnEl.textContent = dialMeta.cn;
  if (enEl) enEl.textContent = dialMeta.en;
  if (titleEl) {
    if (doneSets > 0) {
      titleEl.textContent = `进行中 · 已练 ${doneSets} / ${totalSets} 组`;
    } else if (isCardioOnly && cardio.logs.length > 0) {
      titleEl.textContent = `今日已记有氧 ${cardio.logs.length} 项`;
    } else if (daysAgo === 0) {
      titleEl.textContent = `今天已练过${dialMeta.cn}`;
    } else if (daysAgo === 1) {
      titleEl.textContent = `距离上次${dialMeta.cn} 1 天`;
    } else if (daysAgo !== null) {
      titleEl.textContent = `距离上次${dialMeta.cn}已 ${daysAgo} 天`;
    } else {
      titleEl.textContent = `本周待练 · ${dialMeta.cn}计划`;
    }
  }
  if (metricEl) {
    if (doneSets > 0) metricEl.textContent = `${doneSets}/${totalSets}`;
    else if (isCardioOnly && cardio.logs.length > 0) metricEl.textContent = `${cardio.totalKcal}`;
    else if (daysAgo === 0) metricEl.textContent = '今日';
    else if (daysAgo !== null) metricEl.textContent = `${daysAgo}d`;
    else if (isCardioOnly) metricEl.textContent = '有氧';
    else metricEl.textContent = `${totalSets}组`;
  }
  if (subEl) {
    if (isCardioOnly) {
      subEl.textContent = cardio.logs.length > 0
        ? `今日有氧 ${cardio.totalMin} 分钟 · ${cardio.totalKcal} kcal · 碳水目标 ${m.c} g`
        : `纯有氧日 · 碳水目标 ${m.c} g`;
    } else {
      subEl.textContent = doneSets > 0 && volume > 0
        ? `共 ${split.exercises.length} 个动作 · 已推 ${volume} kg · 碳水目标 ${m.c} g`
        : `共 ${split.exercises.length} 个动作 · ${totalSets} 组 · 碳水目标 ${m.c} g`;
    }
  }
  if (enterTextEl) {
    if (doneSets === 0) enterTextEl.textContent = `开始${dialMeta.cn}训练`;
    else if (doneSets < totalSets) enterTextEl.textContent = `继续${dialMeta.cn}训练`;
    else enterTextEl.textContent = `查看${dialMeta.cn}记录`;
  }
}

function updateDialVisuals() {
  if (!cachedPivotEl || !cachedSpokeEls.length) return;

  cachedPivotEl.style.transform = `rotate3d(0, 0, 1, ${wheelAngleDeg.toFixed(2)}deg)`;
  const activeIdx = getNearestSpokeIndex(wheelAngleDeg);

  for (let i = 0; i < cachedSpokeEls.length; i++) {
    const el = cachedSpokeEls[i];
    const spokeDeg = i * dialStepDeg;
    const rel = (((spokeDeg + wheelAngleDeg) % 360) + 540) % 360 - 180;
    const absRel = Math.abs(rel);
    const opStr = (absRel > 95 ? 0.16 : Math.max(0.52, 1 - (absRel / 90) * 0.48)).toFixed(2);
    if (el.dataset.lastOp !== opStr) {
      el.dataset.lastOp = opStr;
      el.style.opacity = opStr;
    }
    const shouldBeActive = i === activeIdx;
    if (el.classList.contains('active') !== shouldBeActive) {
      el.classList.toggle('active', shouldBeActive);
    }
  }

  if (activeIdx !== lastSnappedSpokeIdx) {
    lastSnappedSpokeIdx = activeIdx;
    const activeEl = cachedSpokeEls[activeIdx];
    const sid = activeEl && activeEl.dataset.sid;
    if (sid && sid !== state.activeSplitId) {
      state.activeSplitId = sid;
      pendingMainSync = true;
      updateSplashMissionText(getActiveSplit());
      const gunEl = document.getElementById('dialPointerGun');
      if (gunEl) {
        gunEl.classList.remove('is-cocking');
        void gunEl.offsetWidth;
        gunEl.classList.add('is-cocking');
      }
    }
  }
}

function flushMainSyncIfNeeded() {
  if (!pendingMainSync) return;
  pendingMainSync = false;
  saveState();
  render();
}

function alignDialToActiveSplit(animateIntro = false) {
  buildDialGeometry();
  const idx = Math.max(0, state.templates.findIndex((t) => t.id === state.activeSplitId));
  const target = -(idx * dialStepDeg);
  wheelSnapTarget = target;
  wheelVel = 0;
  lastSnappedSpokeIdx = idx;
  wheelAngleDeg = animateIntro ? target + 38 : target;
  updateDialVisuals();
  // 立即预热当前目标部位的雪碧图，无需等开屏入场动画结束再开始下载
  const targetCanvas = cachedVideoEls[idx];
  if (targetCanvas && targetCanvas.dataset.sprite) {
    loadDialSprite(targetCanvas.dataset.sprite, () => {});
  }
  if (splashOpen && !animateIntro) setDialVideosSpinning(true);
}

function renderSplashData() {
  buildDialGeometry();
  const dateEl = document.getElementById('splashDateLabel');
  if (dateEl) dateEl.textContent = formatDateCN();
  updateSplashMissionText(getActiveSplit());
}

function ensureSplashLoopRunning() {
  if (splashRafId !== null || !splashOpen) return;
  let prevTs = performance.now();
  function frame(nowTs) {
    if (!splashOpen) {
      splashRafId = null;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.004, (nowTs - prevTs) / 1000));
    prevTs = nowTs;
    const dtFactor = dt * 60;
    let moving = wheelDragging;
    if (!wheelDragging) {
      if (Math.abs(wheelVel) > 0.14) {
        wheelAngleDeg += wheelVel * dtFactor;
        wheelVel *= Math.pow(0.91, dtFactor);
        wheelSnapTarget = Math.round(wheelAngleDeg / dialStepDeg) * dialStepDeg;
        moving = true;
      } else if (wheelSnapTarget !== null) {
        const diff = wheelSnapTarget - wheelAngleDeg;
        if (Math.abs(diff) > 0.08) {
          wheelAngleDeg += diff * (1 - Math.pow(0.8, dtFactor));
          moving = true;
        } else {
          wheelAngleDeg = wheelSnapTarget;
          wheelVel = 0;
        }
      }
    }
    updateDialVisuals();
    if (moving) {
      splashRafId = requestAnimationFrame(frame);
    } else {
      splashRafId = null;
      setDialVideosSpinning();
      flushMainSyncIfNeeded();
    }
  }
  splashRafId = requestAnimationFrame(frame);
}

function openSplashView() {
  const overlay = document.getElementById('splashView');
  if (!overlay) return;
  splashOpen = true;
  overlay.classList.remove('hidden', 'closing');
  document.body.classList.add('splash-active');
  alignDialToActiveSplit(true);
  renderSplashData();
  ensureSplashLoopRunning();
}

function closeSplashView() {
  const overlay = document.getElementById('splashView');
  if (!overlay || !splashOpen) return;
  splashOpen = false;
  setDialVideosSpinning(false);
  if (splashRafId !== null) {
    cancelAnimationFrame(splashRafId);
    splashRafId = null;
  }
  flushMainSyncIfNeeded();
  overlay.classList.add('closing');
  document.body.classList.remove('splash-active');
  setTimeout(() => {
    overlay.classList.add('hidden');
    overlay.classList.remove('closing');
  }, 520);
}

const dialStageEl = document.getElementById('dialStage');
if (dialStageEl) {
  let lastY = 0;
  let lastMoveTs = 0;
  let downSpokeEl = null;

  dialStageEl.addEventListener('pointerdown', (e) => {
    wheelDragging = true;
    lastY = e.clientY;
    lastMoveTs = performance.now();
    downSpokeEl = e.target && e.target.closest ? e.target.closest('.dial-spoke') : null;
    wheelMovedDist = 0;
    wheelVel = 0;
    wheelSnapTarget = null;
    dialStageEl.setPointerCapture?.(e.pointerId);
    document.getElementById('dialSwipeTip')?.classList.add('hidden-tip');
    pauseActiveDialMedia();
    ensureSplashLoopRunning();
  });

  dialStageEl.addEventListener('pointermove', (e) => {
    if (!wheelDragging) return;
    const now = performance.now();
    const dy = e.clientY - lastY;
    lastY = e.clientY;
    wheelMovedDist += Math.abs(dy);
    const step = -dy * 0.34;
    wheelAngleDeg += step;
    const elapsed = Math.max(8, now - lastMoveTs);
    lastMoveTs = now;
    const instVel = (step / elapsed) * 16.67;
    wheelVel = wheelVel * 0.4 + instVel * 0.6;
  });

  const finishDialDrag = (e) => {
    if (!wheelDragging) return;
    wheelDragging = false;
    if (performance.now() - lastMoveTs > 60) wheelVel = 0;
    if (wheelMovedDist < 8) {
      const spokeEl = downSpokeEl || (e.target && e.target.closest ? e.target.closest('.dial-spoke') : null);
      if (spokeEl) {
        const idx = Number(spokeEl.dataset.spokeIdx);
        const curIdx = getNearestSpokeIndex(wheelAngleDeg);
        if (idx === curIdx) {
          closeSplashView();
          return;
        }
        let diffSteps = idx - curIdx;
        if (diffSteps > dialSpokeCount / 2) diffSteps -= dialSpokeCount;
        if (diffSteps < -dialSpokeCount / 2) diffSteps += dialSpokeCount;
        const base = Math.round(wheelAngleDeg / dialStepDeg) * dialStepDeg;
        wheelSnapTarget = base - diffSteps * dialStepDeg;
        wheelVel = 0;
        ensureSplashLoopRunning();
        return;
      }
    }
    wheelSnapTarget = Math.round(wheelAngleDeg / dialStepDeg) * dialStepDeg;
    ensureSplashLoopRunning();
  };

  dialStageEl.addEventListener('pointerup', finishDialDrag);
  dialStageEl.addEventListener('pointercancel', finishDialDrag);
  dialStageEl.addEventListener('touchend', () => {
    if (splashOpen && !wheelDragging && splashRafId === null) setDialVideosSpinning(true);
  }, { passive: true });
  dialStageEl.addEventListener('wheel', (e) => {
    e.preventDefault();
    pauseActiveDialMedia();
    const dir = e.deltaY > 0 ? 1 : -1;
    const base = wheelSnapTarget !== null ? wheelSnapTarget : Math.round(wheelAngleDeg / dialStepDeg) * dialStepDeg;
    wheelSnapTarget = base + dir * dialStepDeg;
    wheelVel = 0;
    ensureSplashLoopRunning();
  }, { passive: false });
}

document.getElementById('btnEnterApp')?.addEventListener('click', closeSplashView);

// iOS / 移动端软键盘弹出时自动上移弹窗，防止输入框被键盘遮挡
(function setupKeyboardAvoidance() {
  const root = document.documentElement;
  const updateKbPad = () => {
    const vv = window.visualViewport;
    if (!vv) return;
    const kbHeight = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
    root.style.setProperty('--kb-pad', `${kbHeight}px`);
  };
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', updateKbPad);
    window.visualViewport.addEventListener('scroll', updateKbPad);
  }
  document.addEventListener('focusin', (e) => {
    const el = e.target;
    if (!el || !el.closest || !el.closest('.modal-sheet')) return;
    if (!/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
    setTimeout(() => {
      updateKbPad();
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }, 180);
    setTimeout(updateKbPad, 380);
  });
  document.addEventListener('focusout', () => {
    setTimeout(() => {
      const active = document.activeElement;
      if (!active || !/^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) {
        root.style.setProperty('--kb-pad', '0px');
      }
    }, 150);
  });
})();

render();
updateCloudUI();
alignDialToActiveSplit(true);
ensureSplashLoopRunning();
setTimeout(() => document.getElementById('dialSwipeTip')?.classList.add('hidden-tip'), 3200);
if (isCloudLoggedIn() && navigator.onLine) syncWithCloud('auto');
