// =========================================================================
// 核心狀態層：依帳號 UID 隔離之 LocalStorage 持久化、XP 等級曲線、簽到與徽章系統
// =========================================================================

import { LEVEL_CURVE } from './data/challengeData.js';
import { showToast, openModal } from './utils.js';

export const GUEST_STORAGE_KEY = 'medterm_pro_v4_guest';
export const USER_STORAGE_PREFIX = 'medterm_pro_v4_user_';

let _activeUser = null; // null 代表訪客模式；已登入時為 { uid, displayName, email, photoURL }

export function getActiveUser() {
  return _activeUser;
}

export function getStorageKeyForUid(uid = _activeUser?.uid) {
  return uid ? `${USER_STORAGE_PREFIX}${uid}` : GUEST_STORAGE_KEY;
}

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

/**
 * 建立全新乾淨初始狀態（0 XP 起算，讓每個新帳號獨立累積經驗）
 */
export function buildInitialState() {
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
    xp: 0,
    masteredIds: [],
    masteredAbbrIds: [],
    builderSolvedIds: [],
    builderSolvedCount: 0,
    builderBestStreak: 0,
    duelBestScore: 0,
    duelCompletedCount: 0,
    checkinDates: [],
    dailyProgressDate: getLocalDateKey(),
    dailyAnsweredCount: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    abbrQuizzesCompleted: 0,
    completedRoleplays: [],
    clearedDepts: [],
    unlockedBadges: [],
    errorLog: [],
    resetAt: 0
  };
}

function readLocalStateByKey(storageKey) {
  try {
    if (typeof localStorage === 'undefined') return buildInitialState();
    const raw = localStorage.getItem(storageKey);
    if (!raw) return buildInitialState();
    const parsed = JSON.parse(raw);
    return { ...buildInitialState(), ...parsed };
  } catch (e) {
    return buildInitialState();
  }
}

export const appState = readLocalStateByKey(GUEST_STORAGE_KEY);

let _suppressCloudSync = false;
let _cloudSyncHandler = null;
let _cloudOverwriteHandler = null;
let _tabSwitchHandler = null;
let _errorLogChangeHandler = null;
let _accountContextChangeHandler = null;

export function setCloudSyncHandler(fn) {
  _cloudSyncHandler = fn;
}

export function setCloudOverwriteHandler(fn) {
  _cloudOverwriteHandler = fn;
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

export function setAccountContextChangeHandler(fn) {
  _accountContextChangeHandler = fn;
}

/**
 * 原地替換 appState 內容，確保所有 ES Module 與 window.appState 參考保持同步
 */
function replaceAppStateInPlace(nextData) {
  const clean = { ...buildInitialState(), ...nextData };
  // 清除非狀態欄位（例如 Firestore 儲存的 email / displayName / updatedAt）
  delete clean.email;
  delete clean.displayName;
  delete clean.updatedAt;

  Object.keys(appState).forEach((k) => delete appState[k]);
  Object.assign(appState, clean);
}

/**
 * 切換目前作用的帳號身分（登入、換帳號或登出回訪客模式）
 * 只會讀取該 UID 專屬的本機快取（或訪客快取），絕不混入前一位使用者的進度
 */
export function switchAccountSession(userInfo = null) {
  const prevTab = appState.activeTab || 'morpheme';
  _activeUser = userInfo
    ? {
        uid: userInfo.uid,
        displayName: userInfo.displayName || '',
        email: userInfo.email || '',
        photoURL: userInfo.photoURL || ''
      }
    : null;

  const targetKey = getStorageKeyForUid(_activeUser?.uid);
  const isolatedLocal = readLocalStateByKey(targetKey);
  isolatedLocal.activeTab = prevTab;

  _suppressCloudSync = true;
  replaceAppStateInPlace(isolatedLocal);
  ensureDailyReset();
  saveState();
  _suppressCloudSync = false;

  if (typeof _accountContextChangeHandler === 'function') {
    _accountContextChangeHandler(_activeUser);
  }
  requestTabSwitch(appState.activeTab || 'morpheme');
}

/**
 * 重置「目前登入帳號」或「目前訪客」的學習紀錄（若已登入會同步覆寫雲端紀錄）
 */
export function resetAppStateObject() {
  const key = getStorageKeyForUid(_activeUser?.uid);
  const fresh = {
    ...buildInitialState(),
    resetAt: Date.now()
  };

  try {
    localStorage.setItem(key, JSON.stringify(fresh));
  } catch (e) {
    // Ignore storage errors
  }

  _suppressCloudSync = true;
  replaceAppStateInPlace(fresh);
  updateGlobalChrome();
  _suppressCloudSync = false;

  if (_activeUser && typeof _cloudOverwriteHandler === 'function') {
    _cloudOverwriteHandler(appState);
  }
}

export function saveState() {
  const key = getStorageKeyForUid(_activeUser?.uid);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(appState));
    }
  } catch (e) {
    // Ignore storage quota errors in restricted preview frames
  }
  updateGlobalChrome();
  if (!_suppressCloudSync && _activeUser) {
    if (typeof _cloudSyncHandler === 'function') {
      _cloudSyncHandler(appState);
    } else if (typeof window !== 'undefined' && typeof window.syncStateToCloud === 'function') {
      window.syncStateToCloud(appState);
    }
  }
}

/**
 * 將雲端該帳號（同一個 UID）的資料載入並與同帳號的離線快取合併
 * 注意：呼叫前已經透過 switchAccountSession(user) 隔離為同一個 UID，不會跨帳號混用
 */
export function mergeCloudData(cloud) {
  if (!cloud || typeof cloud !== 'object') return;

  const cloudResetAt = typeof cloud.resetAt === 'number' ? cloud.resetAt : 0;
  const localResetAt = typeof appState.resetAt === 'number' ? appState.resetAt : 0;

  // 若雲端曾經在其他裝置執行過重置且時間較新，直接以雲端最新紀錄為準
  if (cloudResetAt > localResetAt) {
    const keepTab = appState.activeTab || 'morpheme';
    _suppressCloudSync = true;
    replaceAppStateInPlace({ ...cloud, activeTab: keepTab });
    ensureDailyReset();
    saveState();
    _suppressCloudSync = false;
    requestTabSwitch(appState.activeTab || 'morpheme');
    return;
  }

  // 若本機剛剛執行過較新的重置，保留本機重置結果並同步回雲端
  if (localResetAt > cloudResetAt) {
    if (_activeUser && typeof _cloudOverwriteHandler === 'function') {
      _cloudOverwriteHandler(appState);
    }
    requestTabSwitch(appState.activeTab || 'morpheme');
    return;
  }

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
  ensureDailyReset();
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
