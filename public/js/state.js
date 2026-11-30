// =========================================================================
// 核心狀態層：依帳號 UID 隔離儲存、時間戳雲端同步、XP 升降級與防刷分機制
// =========================================================================

import { LEVEL_CURVE } from './data/challengeData.js';
import { VOCAB_BANK } from './data/vocabData.js';
import { ABBR_BANK } from './data/clinicalData.js';
import { showToast, openModal } from './utils.js';

export const GUEST_STORAGE_KEY = 'medterm_pro_v4_guest';
export const USER_STORAGE_PREFIX = 'medterm_pro_v4_user_';
export const ACTIVE_USER_META_KEY = 'medterm_pro_v4_active_user';

function loadCachedActiveUser() {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(ACTIVE_USER_META_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.uid ? parsed : null;
  } catch (e) {
    return null;
  }
}

function saveCachedActiveUser(user) {
  try {
    if (typeof localStorage === 'undefined') return;
    if (user && user.uid) {
      localStorage.setItem(
        ACTIVE_USER_META_KEY,
        JSON.stringify({
          uid: user.uid,
          displayName: user.displayName || '',
          email: user.email || '',
          photoURL: user.photoURL || ''
        })
      );
    } else {
      localStorage.removeItem(ACTIVE_USER_META_KEY);
    }
  } catch (e) {
    // Ignore storage errors
  }
}

// 啟動時立即還原上次已登入帳號的本機快取身分，避免重新整理 (F5) 時閃現 0 XP 訪客畫面
let _activeUser = loadCachedActiveUser();
// 紀錄哪一個 UID 已完成雲端初次讀取（未完成前禁止將本機預設 0 XP 寫回雲端覆蓋舊紀錄！）
let _cloudHydratedUid = null;

export function getActiveUser() {
  return _activeUser;
}

export function markCloudHydrated(uid) {
  _cloudHydratedUid = uid || null;
}

export function isCloudHydratedForActiveUser() {
  return Boolean(_activeUser && _activeUser.uid && _cloudHydratedUid === _activeUser.uid);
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

export function sanitizeXP(val) {
  const n = Number(val);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.round(n);
}

export function getLevelInfo(rawXp) {
  const xp = sanitizeXP(rawXp);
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
    updatedAtMs: 0,
    resetAt: 0
  };
}

function normalizeStateObject(rawObj) {
  const base = buildInitialState();
  const merged = { ...base, ...(rawObj && typeof rawObj === 'object' ? rawObj : {}) };

  // 移除非狀態欄位
  delete merged.email;
  delete merged.displayName;
  delete merged.updatedAt;

  // 嚴格型別防呆，避免 NaN 或字串相加 ("60" + 10 = "6010")
  merged.xp = sanitizeXP(merged.xp);
  merged.builderSolvedCount = sanitizeXP(merged.builderSolvedCount);
  merged.builderBestStreak = sanitizeXP(merged.builderBestStreak);
  merged.duelBestScore = sanitizeXP(merged.duelBestScore);
  merged.duelCompletedCount = sanitizeXP(merged.duelCompletedCount);
  merged.dailyAnsweredCount = sanitizeXP(merged.dailyAnsweredCount);
  merged.totalAnswered = sanitizeXP(merged.totalAnswered);
  merged.totalCorrect = sanitizeXP(merged.totalCorrect);
  merged.abbrQuizzesCompleted = sanitizeXP(merged.abbrQuizzesCompleted);
  merged.updatedAtMs = sanitizeXP(merged.updatedAtMs);
  merged.resetAt = sanitizeXP(merged.resetAt);

  const toUniqueStrArr = (arr) =>
    Array.isArray(arr) ? Array.from(new Set(arr.filter((x) => typeof x === 'string'))) : [];

  merged.masteredIds = toUniqueStrArr(merged.masteredIds);
  merged.masteredAbbrIds = toUniqueStrArr(merged.masteredAbbrIds);
  merged.builderSolvedIds = toUniqueStrArr(merged.builderSolvedIds);
  merged.checkinDates = toUniqueStrArr(merged.checkinDates);
  merged.completedRoleplays = toUniqueStrArr(merged.completedRoleplays);
  merged.clearedDepts = toUniqueStrArr(merged.clearedDepts);
  merged.unlockedBadges = toUniqueStrArr(merged.unlockedBadges);
  merged.errorLog = Array.isArray(merged.errorLog)
    ? merged.errorLog.filter((e) => e && typeof e === 'object' && e.id)
    : [];

  return merged;
}

function readLocalStateByKey(storageKey) {
  try {
    if (typeof localStorage === 'undefined') return buildInitialState();
    const raw = localStorage.getItem(storageKey);
    if (!raw) return buildInitialState();
    return normalizeStateObject(JSON.parse(raw));
  } catch (e) {
    return buildInitialState();
  }
}

export const appState = readLocalStateByKey(getStorageKeyForUid(_activeUser?.uid));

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

function replaceAppStateInPlace(nextData) {
  const clean = normalizeStateObject(nextData);
  Object.keys(appState).forEach((k) => delete appState[k]);
  Object.assign(appState, clean);
}

function persistLocalStorageOnly() {
  const key = getStorageKeyForUid(_activeUser?.uid);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(appState));
    }
  } catch (e) {
    // Ignore storage quota errors
  }
}

/**
 * 僅儲存純介面瀏覽偏好（例如切換分頁、切換篩選條件），不變動 updatedAtMs、也不觸發雲端覆寫！
 */
export function saveLocalUIState() {
  persistLocalStorageOnly();
  updateGlobalChrome();
}

/**
 * 儲存實際學習進度與經驗值變更（更新 updatedAtMs 時間戳，並於雲端就緒後同步至 Firestore）
 */
export function saveState() {
  appState.xp = sanitizeXP(appState.xp);
  if (!_suppressCloudSync) {
    appState.updatedAtMs = Date.now();
  }
  persistLocalStorageOnly();
  updateGlobalChrome();

  // 關鍵保護：必須確認該帳號已完成雲端初次讀取 (_cloudHydratedUid === uid)，才允許往雲端寫入！
  if (!_suppressCloudSync && isCloudHydratedForActiveUser()) {
    if (typeof _cloudSyncHandler === 'function') {
      _cloudSyncHandler(appState);
    } else if (typeof window !== 'undefined' && typeof window.syncStateToCloud === 'function') {
      window.syncStateToCloud(appState);
    }
  }
}

/**
 * 切換目前作用的帳號身分（登入、切換帳號或登出回訪客模式）
 */
export function switchAccountSession(userInfo = null) {
  const prevTab = appState.activeTab || 'morpheme';
  const nextUid = userInfo?.uid || null;

  // 若切換到不同帳號或登出，先解除雲端寫入鎖，直到新帳號完成雲端讀取
  if (_cloudHydratedUid !== nextUid) {
    _cloudHydratedUid = null;
  }

  _activeUser = userInfo
    ? {
        uid: userInfo.uid,
        displayName: userInfo.displayName || '',
        email: userInfo.email || '',
        photoURL: userInfo.photoURL || ''
      }
    : null;

  saveCachedActiveUser(_activeUser);

  const targetKey = getStorageKeyForUid(_activeUser?.uid);
  const isolatedLocal = readLocalStateByKey(targetKey);
  isolatedLocal.activeTab = prevTab;

  _suppressCloudSync = true;
  replaceAppStateInPlace(isolatedLocal);
  ensureDailyReset();
  persistLocalStorageOnly();
  updateGlobalChrome();
  _suppressCloudSync = false;

  if (typeof _accountContextChangeHandler === 'function') {
    _accountContextChangeHandler(_activeUser);
  }
  requestTabSwitch(appState.activeTab || 'morpheme');
}

/**
 * 重置目前登入帳號或目前訪客的學習紀錄（若已登入會立即覆寫雲端紀錄）
 */
export function resetAppStateObject() {
  const now = Date.now();
  const prevTab = appState.activeTab || 'morpheme';
  const fresh = {
    ...buildInitialState(),
    activeTab: prevTab,
    updatedAtMs: now,
    resetAt: now
  };

  _suppressCloudSync = true;
  replaceAppStateInPlace(fresh);
  persistLocalStorageOnly();
  updateGlobalChrome();
  _suppressCloudSync = false;

  if (_activeUser && typeof _cloudOverwriteHandler === 'function') {
    _cloudOverwriteHandler(appState);
  }
}

/**
 * 依據時間戳將同一個 UID 的雲端進度與本機離線快取精準同步：
 * - 避免載入前預設 0 XP 把雲端洗掉
 * - 避免取消掌握扣 XP 或刪除錯題後，重新整理又被舊的 Math.max / union 救回來
 */
export function mergeCloudData(cloud) {
  if (!cloud || typeof cloud !== 'object') return false;

  const keepTab = appState.activeTab || 'morpheme';
  const normalizedCloud = normalizeStateObject(cloud);
  const cloudTime =
    normalizedCloud.updatedAtMs ||
    (typeof cloud.updatedAt === 'string' ? Date.parse(cloud.updatedAt) || 0 : 0) ||
    (normalizedCloud.xp > 0 ||
    normalizedCloud.masteredIds.length > 0 ||
    normalizedCloud.masteredAbbrIds.length > 0
      ? 1
      : 0);
  const localTime = sanitizeXP(appState.updatedAtMs);

  let localIsNewer = false;

  _suppressCloudSync = true;
  if (localTime === 0 && cloudTime > 0) {
    // 本機尚無此帳號修改紀錄 -> 100% 採用雲端紀錄
    replaceAppStateInPlace({ ...normalizedCloud, activeTab: keepTab, updatedAtMs: cloudTime });
  } else if (cloudTime >= localTime) {
    // 雲端紀錄較新（或相同）-> 以雲端紀錄為準（支援跨裝置扣減 XP、移除錯題、重置等操作）
    replaceAppStateInPlace({ ...normalizedCloud, activeTab: keepTab, updatedAtMs: cloudTime });
  } else {
    // 本機有離線期間產生的新進度 (localTime > cloudTime) -> 保留本機最新狀態並回寫雲端
    localIsNewer = true;
  }

  ensureDailyReset();
  persistLocalStorageOnly();
  updateGlobalChrome();
  _suppressCloudSync = false;

  requestTabSwitch(appState.activeTab || 'morpheme');
  return localIsNewer;
}

export function ensureDailyReset() {
  const todayKey = getLocalDateKey();
  if (appState.dailyProgressDate !== todayKey) {
    appState.dailyProgressDate = todayKey;
    appState.dailyAnsweredCount = 0;
    persistLocalStorageOnly();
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
  const delta = sanitizeXP(amount);
  if (delta <= 0) return;

  appState.xp = sanitizeXP(appState.xp);
  const prevLevel = getLevelInfo(appState.xp).level;
  appState.xp += delta;
  const nextInfo = getLevelInfo(appState.xp);
  checkBadgeUnlocks();
  saveState();

  showToast(`+${delta} XP${reason ? ` · ${reason}` : ''}`, 'xp');
  if (nextInfo.level > prevLevel) {
    showLevelUpModal(nextInfo.level, nextInfo.title);
  }
}

/**
 * 取消掌握時扣回對應經驗值（防止重複點擊「標記掌握 <-> 取消掌握」無限刷經驗漏洞）
 */
export function deductXP(amount, reason = '') {
  const delta = sanitizeXP(amount);
  appState.xp = Math.max(0, sanitizeXP(appState.xp) - delta);
  saveState();
  showToast(`-${delta} XP${reason ? ` · ${reason}` : ''}`, 'info');
}

export function recordDailyPracticeProgress() {
  ensureDailyReset();
  const todayKey = getLocalDateKey();
  appState.dailyAnsweredCount = sanitizeXP(appState.dailyAnsweredCount) + 1;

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
  appState.xp = sanitizeXP(appState.xp);
  const lv = getLevelInfo(appState.xp);
  const streak = calculateStreak(appState.checkinDates);
  const todayKey = getLocalDateKey();
  const checked = appState.checkinDates.includes(todayKey);
  const dailyCount = checked ? 5 : Math.min(5, sanitizeXP(appState.dailyAnsweredCount));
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

  // Profile View Live XP & Stats Sync (確保在成就頁加減 XP 時即時更新)
  const pLv = document.getElementById('profile-level-num');
  if (pLv) pLv.textContent = lv.level;
  const pRank = document.getElementById('profile-rank-name');
  if (pRank) pRank.textContent = lv.title;
  const pTotalXp = document.getElementById('profile-total-xp');
  if (pTotalXp) pTotalXp.textContent = appState.xp;
  const pXpBar = document.getElementById('profile-xp-bar');
  if (pXpBar) pXpBar.style.width = `${lv.pct}%`;
  const pNextHint = document.getElementById('profile-next-level-hint');
  if (pNextHint) pNextHint.textContent = `距離下一等級還需 ${Math.max(0, lv.nextMin - appState.xp)} XP`;
  const pStreak = document.getElementById('profile-stat-streak');
  if (pStreak) pStreak.textContent = `${streak} 天`;
  const pMastered = document.getElementById('profile-stat-mastered');
  if (pMastered) pMastered.textContent = `${appState.masteredIds.length}/${VOCAB_BANK.length}`;
  const pAbbr = document.getElementById('profile-stat-abbr');
  if (pAbbr) pAbbr.textContent = `${appState.masteredAbbrIds.length}/${ABBR_BANK.length}`;
  const pAcc = document.getElementById('profile-stat-accuracy');
  if (pAcc) {
    const acc =
      appState.totalAnswered > 0
        ? Math.round((appState.totalCorrect / appState.totalAnswered) * 100)
        : 100;
    pAcc.textContent = `${acc}%`;
  }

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
      hPill.className =
        'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white';
      hText.textContent = '今日已簽到 ✓';
      hShort.textContent = '已簽到';
    } else {
      hPill.className =
        'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer bg-teal-600 hover:bg-teal-700 text-white';
      hText.textContent = `今日練習 ${dailyCount}/5`;
      hShort.textContent = `${dailyCount}/5`;
    }
  }

  const sDot = document.getElementById('sidebar-checkin-dot');
  if (sDot) sDot.classList.toggle('hidden', checked);
  const mDot = document.getElementById('mobile-checkin-dot');
  if (mDot) mDot.classList.toggle('hidden', checked);
}
