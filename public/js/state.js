// =========================================================================
// 核心狀態層：LocalStorage 持久化、XP 等級曲線、連續簽到、徽章系統與錯題本管理
// =========================================================================

import { LEVEL_CURVE } from './data/challengeData.js';
import { showToast, openModal } from './utils.js';

export const STORAGE_KEY = 'medterm_pro_v4_state';

export function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateStreak(dates) {
  if (!Array.isArray(dates) || dates.length === 0) return 0;
  const set = new Set(dates);
  let streak = 0;
  const cursor = new Date();
  if (!set.has(getLocalDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (set.has(getLocalDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function getLevelInfo(xp) {
  let current = LEVEL_CURVE[0];
  for (const lv of LEVEL_CURVE) {
    if (xp >= lv.minXp) current = lv;
  }
  if (xp >= 2200) {
    const extra = Math.floor((xp - 2200) / 600);
    const level = 6 + extra;
    const currMin = 2200 + extra * 600;
    const nextMin = currMin + 600;
    return {
      level,
      title: '首席醫學專家',
      currMin,
      nextMin,
      pct: Math.min(100, Math.round(((xp - currMin) / (nextMin - currMin)) * 100))
    };
  }
  const nextObj = LEVEL_CURVE.find((l) => l.level === current.level + 1);
  const nextMin = nextObj ? nextObj.minXp : current.minXp + 600;
  const pct = Math.min(100, Math.round(((xp - current.minXp) / (nextMin - current.minXp)) * 100));
  return { level: current.level, title: current.title, currMin: current.minXp, nextMin, pct };
}

export const BADGES = [
  { id: 'b-first-checkin', icon: '📅', title: '首次簽到', desc: '完成首次每日 5 題臨床練習簽到', check: (s) => s.checkinDates.length >= 1 },
  { id: 'b-streak3', icon: '🔥', title: '連續 3 天', desc: '達成連續 3 天每日練習簽到不間斷', check: (s) => calculateStreak(s.checkinDates) >= 3 },
  { id: 'b-builder', icon: '🧩', title: '字根建築師', desc: '在組字挑戰中累計成功拼出 5 個醫學術語', check: (s) => (s.builderSolvedCount || 0) >= 5 },
  { id: 'b-duel', icon: '⚡', title: '避雷達人', desc: '在易混淆對決中完成至少 1 場並答對 8 題以上', check: (s) => (s.duelBestScore || 0) >= 8 },
  { id: 'b-abbr', icon: '📋', title: '縮寫達人', desc: '掌握 10 組以上臨床縮寫或完成縮寫實戰測驗', check: (s) => s.masteredAbbrIds.length >= 10 || s.abbrQuizzesCompleted >= 1 },
  { id: 'b-vocab10', icon: '⚔️', title: '十詞斬', desc: '累計掌握 10 個以上核心醫學術語', check: (s) => s.masteredIds.length >= 10 },
  { id: 'b-er', icon: '🚑', title: '急重症先鋒', desc: '通過「急重症」專科魔王挑戰', check: (s) => s.clearedDepts.includes('急重症') },
  { id: 'b-comm', icon: '💬', title: '護病溝通師', desc: '完成任一臨床對話角色扮演情境', check: (s) => s.completedRoleplays.length >= 1 }
];

export function buildInitialState() {
  const d1 = new Date();
  d1.setDate(d1.getDate() - 1);
  const d2 = new Date();
  d2.setDate(d2.getDate() - 2);
  return {
    activeTab: 'morpheme',
    morphemeSub: 'builder',
    clinicalSub: 'abbr',
    selectedWordId: 'gastroenteritis',
    morphemeDeptFilter: '全部',
    morphemeRandomMode: true,
    selectedMorphemeIdx: 0,
    vocabDeptFilter: '全部',
    vocabMasteryFilter: 'all',
    abbrCategoryFilter: '全部',
    xp: 60,
    masteredIds: ['gastroenteritis', 'dyspnea'],
    masteredAbbrIds: ['abbr-npo', 'abbr-prn', 'abbr-stat'],
    builderSolvedIds: [],
    builderSolvedCount: 0,
    builderBestStreak: 0,
    duelBestScore: 0,
    duelCompletedCount: 0,
    checkinDates: [getLocalDateKey(d2), getLocalDateKey(d1)],
    dailyProgressDate: getLocalDateKey(),
    dailyAnsweredCount: 0,
    totalAnswered: 5,
    totalCorrect: 4,
    abbrQuizzesCompleted: 0,
    completedRoleplays: [],
    clearedDepts: [],
    unlockedBadges: [],
    errorLog: [
      {
        id: 'err-init-1',
        type: '臨床縮寫',
        refId: 'abbr-qid',
        title: 'QID (每日四次)',
        detail: 'Quater In Die — 通常為三餐與睡前，不同於 q6h（每 6 小時一次）。',
        stage: '20分鐘'
      }
    ]
  };
}

function loadState() {
  try {
    if (typeof localStorage === 'undefined') return buildInitialState();
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildInitialState();
    const parsed = JSON.parse(raw);
    return { ...buildInitialState(), ...parsed };
  } catch (e) {
    return buildInitialState();
  }
}

export const appState = loadState();

let _suppressCloudSync = false;
let _cloudSyncHandler = null;
let _tabSwitchHandler = null;
let _errorLogChangeHandler = null;

export function setCloudSyncHandler(fn) {
  _cloudSyncHandler = fn;
}

export function setTabSwitchHandler(fn) {
  _tabSwitchHandler = fn;
}

export function requestTabSwitch(tab) {
  if (typeof _tabSwitchHandler === 'function') {
    _tabSwitchHandler(tab);
  }
}

export function setErrorLogChangeHandler(fn) {
  _errorLogChangeHandler = fn;
}

/**
 * 重置 appState 屬性（維持同一個物件參考，避免跨模組與 window.appState 脫鉤）
 */
export function resetAppStateObject() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // Ignore storage errors
  }
  const fresh = buildInitialState();
  Object.keys(appState).forEach((k) => delete appState[k]);
  Object.assign(appState, fresh);
}

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    // Ignore storage quota errors in restricted preview frames
  }
  updateGlobalChrome();
  if (!_suppressCloudSync) {
    if (typeof _cloudSyncHandler === 'function') {
      _cloudSyncHandler(appState);
    } else if (typeof window !== 'undefined' && typeof window.syncStateToCloud === 'function') {
      window.syncStateToCloud(appState);
    }
  }
}

export function mergeCloudData(cloud) {
  if (!cloud || typeof cloud !== 'object') return;
  const unionArr = (a, b) =>
    Array.from(new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]));

  appState.masteredIds = unionArr(appState.masteredIds, cloud.masteredIds);
  appState.masteredAbbrIds = unionArr(appState.masteredAbbrIds, cloud.masteredAbbrIds);
  appState.builderSolvedIds = unionArr(appState.builderSolvedIds, cloud.builderSolvedIds);
  appState.checkinDates = unionArr(appState.checkinDates, cloud.checkinDates);
  appState.completedRoleplays = unionArr(appState.completedRoleplays, cloud.completedRoleplays);
  appState.clearedDepts = unionArr(appState.clearedDepts, cloud.clearedDepts);
  appState.unlockedBadges = unionArr(appState.unlockedBadges, cloud.unlockedBadges);

  if (typeof cloud.xp === 'number') appState.xp = Math.max(appState.xp || 0, cloud.xp);
  if (typeof cloud.totalAnswered === 'number') appState.totalAnswered = Math.max(appState.totalAnswered || 0, cloud.totalAnswered);
  if (typeof cloud.totalCorrect === 'number') appState.totalCorrect = Math.max(appState.totalCorrect || 0, cloud.totalCorrect);
  if (typeof cloud.builderSolvedCount === 'number') appState.builderSolvedCount = Math.max(appState.builderSolvedCount || 0, cloud.builderSolvedCount);
  if (typeof cloud.builderBestStreak === 'number') appState.builderBestStreak = Math.max(appState.builderBestStreak || 0, cloud.builderBestStreak);
  if (typeof cloud.duelBestScore === 'number') appState.duelBestScore = Math.max(appState.duelBestScore || 0, cloud.duelBestScore);
  if (typeof cloud.duelCompletedCount === 'number') appState.duelCompletedCount = Math.max(appState.duelCompletedCount || 0, cloud.duelCompletedCount);
  if (typeof cloud.abbrQuizzesCompleted === 'number') appState.abbrQuizzesCompleted = Math.max(appState.abbrQuizzesCompleted || 0, cloud.abbrQuizzesCompleted);

  if (cloud.dailyProgressDate === getLocalDateKey() && typeof cloud.dailyAnsweredCount === 'number') {
    appState.dailyProgressDate = cloud.dailyProgressDate;
    appState.dailyAnsweredCount = Math.max(appState.dailyAnsweredCount || 0, cloud.dailyAnsweredCount);
  }

  if (Array.isArray(cloud.errorLog) && cloud.errorLog.length > 0) {
    const existingIds = new Set((appState.errorLog || []).map((e) => e.id));
    cloud.errorLog.forEach((item) => {
      if (item && item.id && !existingIds.has(item.id)) {
        appState.errorLog.push(item);
        existingIds.add(item.id);
      }
    });
  }

  _suppressCloudSync = true;
  saveState();
  _suppressCloudSync = false;
  requestTabSwitch(appState.activeTab || 'morpheme');
}

export function ensureDailyReset() {
  const todayKey = getLocalDateKey();
  if (appState.dailyProgressDate !== todayKey) {
    appState.dailyProgressDate = todayKey;
    appState.dailyAnsweredCount = 0;
    saveState();
  }
}

export function showLevelUpModal(level, title) {
  openModal(`
    <div class="text-center space-y-3 py-2">
      <div class="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center text-3xl mx-auto">🎖️</div>
      <div class="text-xs font-bold uppercase tracking-wider text-indigo-600">Level Up! 臨床稱號晉升</div>
      <h3 class="text-2xl font-extrabold text-slate-900">Lv.${level} ${title}</h3>
      <p class="text-xs sm:text-sm text-slate-500">恭喜升級！持續累積字根拆解、縮寫實戰與每日簽到，邁向首席醫學專家！</p>
      <button onclick="closeModal()" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition cursor-pointer">太棒了！繼續學習</button>
    </div>
  `);
}

export function checkBadgeUnlocks() {
  BADGES.forEach((b) => {
    if (!appState.unlockedBadges.includes(b.id) && b.check(appState)) {
      appState.unlockedBadges.push(b.id);
      showToast(`解鎖徽章：${b.icon} ${b.title}`, 'badge');
    }
  });
}

export function awardXP(amount, reason = '') {
  const prevLevel = getLevelInfo(appState.xp).level;
  appState.xp += amount;
  const nextInfo = getLevelInfo(appState.xp);
  checkBadgeUnlocks();
  saveState();

  showToast(`+${amount} XP${reason ? ` · ${reason}` : ''}`, 'xp');
  if (nextInfo.level > prevLevel) {
    showLevelUpModal(nextInfo.level, nextInfo.title);
  }
}

export function recordDailyPracticeProgress() {
  ensureDailyReset();
  const todayKey = getLocalDateKey();
  appState.dailyAnsweredCount += 1;

  if (appState.dailyAnsweredCount >= 5 && !appState.checkinDates.includes(todayKey)) {
    appState.checkinDates.push(todayKey);
    const streak = calculateStreak(appState.checkinDates);
    const bonus = Math.min(50, streak * 5);
    awardXP(50 + bonus, `完成今日簽到（連續 ${streak} 天）`);
    showToast(`🎉 今日簽到達成！連續 ${streak} 天`, 'success');
  } else {
    saveState();
  }
}

export function addErrorLog(item) {
  if (!appState.errorLog.some((e) => e.id === item.id)) {
    appState.errorLog.unshift({ ...item, stage: '20分鐘' });
  }
  saveState();
  if (appState.activeTab === 'practice' && typeof _errorLogChangeHandler === 'function') {
    _errorLogChangeHandler();
  }
}

export function removeErrorLog(id) {
  appState.errorLog = appState.errorLog.filter((e) => e.id !== id);
  saveState();
  if (typeof _errorLogChangeHandler === 'function') {
    _errorLogChangeHandler();
  }
  showToast('已從錯題本移除', 'info');
}

export function updateGlobalChrome() {
  if (typeof document === 'undefined') return;
  const lv = getLevelInfo(appState.xp);
  const streak = calculateStreak(appState.checkinDates);
  const todayKey = getLocalDateKey();
  const checked = appState.checkinDates.includes(todayKey);
  const dailyCount = checked ? 5 : Math.min(5, appState.dailyAnsweredCount);
  const dailyPct = Math.round((dailyCount / 5) * 100);

  // Header XP & Level
  const hLv = document.getElementById('header-level-badge');
  if (hLv) hLv.textContent = `Lv.${lv.level}`;
  const hTitle = document.getElementById('header-rank-title');
  if (hTitle) hTitle.textContent = lv.title;
  const hXpLabel = document.getElementById('header-xp-label');
  if (hXpLabel) hXpLabel.textContent = `${appState.xp} / ${lv.nextMin} XP`;
  const hXpBar = document.getElementById('header-xp-bar');
  if (hXpBar) hXpBar.style.width = `${lv.pct}%`;

  // Mobile Level & XP
  const mLv = document.getElementById('mobile-level-badge');
  if (mLv) mLv.textContent = `Lv.${lv.level}`;
  const mXp = document.getElementById('mobile-xp-text');
  if (mXp) mXp.textContent = `${appState.xp} XP`;

  // Streaks
  const hStreak = document.getElementById('header-streak-num');
  if (hStreak) hStreak.textContent = streak;
  const sStreak = document.getElementById('sidebar-streak-num');
  if (sStreak) sStreak.textContent = streak;

  // Sidebar & Header Check-in Status
  const sText = document.getElementById('sidebar-daily-progress-text');
  if (sText) sText.textContent = checked ? '已簽到 ✓' : `${dailyCount} / 5 題`;
  const sBar = document.getElementById('sidebar-daily-progress-bar');
  if (sBar) sBar.style.width = `${dailyPct}%`;

  const hPill = document.getElementById('header-checkin-pill');
  const hText = document.getElementById('header-checkin-text');
  const hShort = document.getElementById('header-checkin-short');
  if (hPill && hText && hShort) {
    if (checked) {
      hPill.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white';
      hText.textContent = '今日已簽到 ✓';
      hShort.textContent = '已簽到';
    } else {
      hPill.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer bg-teal-600 hover:bg-teal-700 text-white';
      hText.textContent = `今日練習 ${dailyCount}/5`;
      hShort.textContent = `${dailyCount}/5`;
    }
  }

  const sDot = document.getElementById('sidebar-checkin-dot');
  if (sDot) sDot.classList.toggle('hidden', checked);
  const mDot = document.getElementById('mobile-checkin-dot');
  if (mDot) mDot.classList.toggle('hidden', checked);
}
