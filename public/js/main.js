// =========================================================================
// 應用入口與路由層：全域分頁切換、DOM 事件橋接與應用程式啟動
// =========================================================================

import { VOCAB_BANK, MORPHEME_CHEATSHEET } from './data/vocabData.js';
import { ABBR_BANK, getAllEhrCases } from './data/clinicalData.js';

import {
  appState,
  saveLocalUIState,
  resetAppStateObject,
  ensureDailyReset,
  updateGlobalChrome,
  mergeCloudData,
  addErrorLog,
  recordErrorLogAnswer,
  removeErrorLog,
  getDueErrorCount,
  setTabSwitchHandler,
  setAccountContextChangeHandler,
  switchToStudentRole
} from './state.js';

import {
  initFirebaseCloudSync,
  signInWithGoogle,
  signOutFirebase,
  syncStateToCloud,
  setCasesUpdatedHandler
} from './firebase.js';

import {
  speakUS,
  stopSpeech,
  showToast,
  closeModal,
  initModalBackdrop,
  refreshIcons
} from './utils.js';

import {
  renderDashboardModule,
  openLevelInVocab,
  openLevelSelfQuiz,
  openQuickEhrReading,
  openQuickContextPractice,
  openQuickDailyCheckin,
  openQuickMistakes
} from './modules/dashboard.js';

import {
  speakCurrentWord,
  speakExampleSentence,
  switchStageDetailTab,
  openVocabQuickListModal,
  onVocabModalSearchInput,
  clearVocabModalSearch,
  toggleVocabModalUnmastered,
  loadMoreVocabQuickModal,
  selectWordFromQuickModal,
  switchMorphemeSub,
  toggleMorphemeRandomMode,
  pickRandomMorphemeWord,
  renderMorphemeModule,
  setMorphemeDept,
  setMorphemeLevel,
  selectMorphemeWord,
  navigateWord,
  selectMorphemePart,
  jumpToMorpheme,
  setBuilderFilter,
  randomizeBuilderChallenge,
  toggleBuilderBlockHints,
  handleBuilderSlotTap,
  placeBuilderBlock,
  removeBuilderSlot,
  clearBuilderSlots,
  handleBuilderDragStart,
  handleBuilderDragEnd,
  handleBuilderDragOver,
  handleBuilderDragLeave,
  handleBuilderDrop,
  showBuilderHint,
  checkBuilderAnswer,
  revealBuilderAnswer,
  nextBuilderChallenge,
  setCheatSheetCategory,
  selectCheatSheetItem,
  renderCheatSheetGrid,
  jumpToCheatSheetMorpheme,
  syncMorphemeStaticLabels,
  resetMorphemeModuleState
} from './modules/morpheme.js';

import {
  renderVocabModule,
  setVocabDept,
  setVocabLevel,
  setMasteryFilter,
  loadMoreVocab,
  renderVocabList,
  speakVocabCard,
  toggleMasteredWord
} from './modules/vocab.js';

import {
  switchClinicalSub,
  jumpToClinicalAbbr,
  renderClinicalModule,
  setAbbrMode,
  setAbbrCategory,
  toggleMasteredAbbr,
  renderAbbrGrid,
  openAbbrQuizSetup,
  setAqConfig,
  launchAbbrQuiz,
  submitAbbrQuizAns,
  nextAbbrQuizQ,
  selectEhrCase,
  toggleEhrTranslation,
  openEhrAbbrModal,
  submitEhrQuizAns,
  resetEhrCaseQuiz,
  speakEhrSection,
  speakEhrPlainEducation,
  stopEhrReading,
  selectRoleplay,
  resetRoleplay,
  pickRoleplayOption,
  resetClinicalModuleState
} from './modules/clinical.js';

import {
  stopDuelTimer,
  renderPracticeModule,
  startDailyQuiz,
  startMistakeSingleQuiz,
  endDailyQuiz,
  submitDailyQuizAns,
  nextDailyQuizQ,
  toggleSelfQuizBuilder,
  setSelfQuizOption,
  launchSelfQuiz,
  startSingleWordVerifyQuiz,
  startConfusableDuel,
  exitConfusableDuel,
  openConfusableReference,
  submitDuelChoice,
  nextDuelQuestion
} from './modules/practice.js';

import {
  renderProfileModule,
  openDeptBoss,
  resolveBoss,
  openResetModal,
  openResetFinalConfirmModal,
  saveClassCodeFromProfile,
  handleActivateTeacher,
  handleSwitchToStudent
} from './modules/profile.js';

import {
  renderDictionaryModule,
  setDictionaryType,
  setDictionaryLetter,
  browseAllDictionary,
  loadMoreDictionaryResults,
  quickDictSearch,
  clearDictionarySearch,
  onDictionarySearchInput,
  removeRecentDictSearch,
  clearRecentDictSearches
} from './modules/dictionary.js';

import {
  renderTeacherModule,
  switchTeacherSub,
  setTeacherDataMode,
  setTeacherClassFilter,
  onTeacherSearchInput,
  refreshTeacherCloudData,
  exportTeacherReportCsv,
  handleCreateTeacherEhrCase,
  handleDeleteTeacherEhrCase
} from './modules/teacher.js';

const TABS = ['dashboard', 'morpheme', 'vocab', 'clinical', 'practice', 'profile', 'dictionary', 'teacher'];

const TAB_TITLES = {
  dashboard: '學習總覽',
  morpheme: '字根結構學習',
  vocab: '醫學單字庫',
  clinical: '臨床實戰與溝通',
  practice: '練習與雙軌驗證',
  profile: '個人學習檔案',
  dictionary: '醫學綜合字典',
  teacher: '教師管理後台'
};

/**
 * 全域分頁切換（同步桌機左側欄、平板頂部導覽、手機底部導覽）
 */
export function switchTab(tab) {
  if (!TABS.includes(tab)) tab = 'dashboard';
  if (tab === 'teacher' && appState.role !== 'teacher') tab = 'profile';
  if (tab !== 'practice') stopDuelTimer();
  if (tab !== 'clinical') stopSpeech();
  appState.activeTab = tab;
  saveLocalUIState();

  const pageTitleEl = document.getElementById('header-page-title');
  if (pageTitleEl) pageTitleEl.textContent = TAB_TITLES[tab] || '學習總覽';

  TABS.forEach((t) => {
    const viewEl = document.getElementById(`view-${t}`);
    if (viewEl) viewEl.classList.toggle('hidden', t !== tab);

    const isTeacherHidden = t === 'teacher' && appState.role !== 'teacher';

    const dBtn = document.getElementById(`nav-desktop-${t}`);
    if (dBtn) {
      dBtn.className = `${isTeacherHidden ? 'hidden ' : ''}w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm ${
        t === tab
          ? 'font-bold bg-teal-50/90 text-teal-800'
          : 'font-medium text-slate-600 hover:bg-slate-100/70 hover:text-slate-900'
      } transition cursor-pointer`;
    }

    const tBtn = document.getElementById(`nav-tablet-${t}`);
    if (tBtn) {
      tBtn.className = `${isTeacherHidden ? 'hidden ' : ''}px-2.5 py-1.5 rounded-lg text-xs ${
        t === tab
          ? 'font-bold bg-teal-50 text-teal-800'
          : 'font-medium text-slate-600 hover:bg-slate-100'
      } transition cursor-pointer inline-flex items-center gap-1`;
    }

    const mBtn = document.getElementById(`nav-mobile-${t}`);
    if (mBtn) {
      mBtn.className = `relative flex flex-col items-center justify-center gap-1 text-[10px] ${
        t === tab ? 'font-bold text-teal-700' : 'font-medium text-slate-400 hover:text-slate-700'
      } cursor-pointer`;
    }
  });

  if (tab === 'dashboard') renderDashboardModule();
  if (tab === 'morpheme') renderMorphemeModule();
  if (tab === 'vocab') renderVocabModule();
  if (tab === 'clinical') renderClinicalModule();
  if (tab === 'practice') renderPracticeModule();
  if (tab === 'profile') renderProfileModule();
  if (tab === 'dictionary') renderDictionaryModule();
  if (tab === 'teacher') renderTeacherModule();

  window.scrollTo({ top: 0, behavior: 'smooth' });
  refreshIcons();
}

/**
 * 確認重置所有學習紀錄
 */
export function confirmReset() {
  resetAppStateObject();
  resetClinicalModuleState();
  resetMorphemeModuleState();
  closeModal();
  switchTab(appState.activeTab);
  showToast('已重置目前學習紀錄', 'info');
}

// 註冊跨模組路由切換與帳號切換清理委派
setTabSwitchHandler(switchTab);
setAccountContextChangeHandler(() => {
  stopDuelTimer();
  stopSpeech();
  resetClinicalModuleState();
  resetMorphemeModuleState();
});
setCasesUpdatedHandler(() => {
  syncDatasetCounters();
  if (appState.activeTab === 'clinical') renderClinicalModule();
  if (appState.activeTab === 'teacher') renderTeacherModule();
});

// 掛載 HTML inline 事件處理器至 window 全域命名空間
if (typeof window !== 'undefined') {
  Object.assign(window, {
    appState,
    switchTab,
    speakUS,
    speakCurrentWord,
    speakExampleSentence,
    showToast,
    closeModal,
    openResetModal,
    openResetFinalConfirmModal,
    confirmReset,
    mergeCloudData,
    syncStateToCloud,
    signInWithGoogle,
    signOutFirebase,
    // Tab 0: 學習總覽首頁
    renderDashboardModule,
    openLevelInVocab,
    openLevelSelfQuiz,
    openQuickEhrReading,
    openQuickContextPractice,
    openQuickDailyCheckin,
    openQuickMistakes,
    // Tab 1: 字根學習
    switchStageDetailTab,
    openVocabQuickListModal,
    onVocabModalSearchInput,
    clearVocabModalSearch,
    toggleVocabModalUnmastered,
    loadMoreVocabQuickModal,
    selectWordFromQuickModal,
    switchMorphemeSub,
    toggleMorphemeRandomMode,
    pickRandomMorphemeWord,
    setMorphemeDept,
    setMorphemeLevel,
    selectMorphemeWord,
    navigateWord,
    selectMorphemePart,
    jumpToMorpheme,
    setBuilderFilter,
    randomizeBuilderChallenge,
    toggleBuilderBlockHints,
    handleBuilderSlotTap,
    placeBuilderBlock,
    removeBuilderSlot,
    clearBuilderSlots,
    handleBuilderDragStart,
    handleBuilderDragEnd,
    handleBuilderDragOver,
    handleBuilderDragLeave,
    handleBuilderDrop,
    showBuilderHint,
    checkBuilderAnswer,
    revealBuilderAnswer,
    nextBuilderChallenge,
    setCheatSheetCategory,
    selectCheatSheetItem,
    renderCheatSheetGrid,
    jumpToCheatSheetMorpheme,
    // Tab 2: 單字庫
    setVocabDept,
    setVocabLevel,
    setMasteryFilter,
    loadMoreVocab,
    renderVocabList,
    speakVocabCard,
    toggleMasteredWord,
    // Tab 3: 臨床縮寫與對話
    switchClinicalSub,
    jumpToClinicalAbbr,
    setAbbrMode,
    setAbbrCategory,
    toggleMasteredAbbr,
    renderAbbrGrid,
    openAbbrQuizSetup,
    setAqConfig,
    launchAbbrQuiz,
    submitAbbrQuizAns,
    nextAbbrQuizQ,
    selectEhrCase,
    toggleEhrTranslation,
    openEhrAbbrModal,
    submitEhrQuizAns,
    resetEhrCaseQuiz,
    speakEhrSection,
    speakEhrPlainEducation,
    stopEhrReading,
    selectRoleplay,
    resetRoleplay,
    pickRoleplayOption,
    // Tab 4: 每日練習與易混淆對決
    startDailyQuiz,
    startMistakeSingleQuiz,
    endDailyQuiz,
    submitDailyQuizAns,
    nextDailyQuizQ,
    toggleSelfQuizBuilder,
    setSelfQuizOption,
    launchSelfQuiz,
    startSingleWordVerifyQuiz,
    startConfusableDuel,
    exitConfusableDuel,
    openConfusableReference,
    submitDuelChoice,
    nextDuelQuestion,
    addErrorLog,
    recordErrorLogAnswer,
    removeErrorLog,
    getDueErrorCount,
    updateGlobalChrome,
    // Tab 5: 成就檔案與魔王挑戰
    openDeptBoss,
    resolveBoss,
    saveClassCodeFromProfile,
    handleActivateTeacher,
    handleSwitchToStudent,
    switchToStudentRole,
    // Tab 6: 醫學字典
    setDictionaryType,
    setDictionaryLetter,
    browseAllDictionary,
    loadMoreDictionaryResults,
    quickDictSearch,
    clearDictionarySearch,
    onDictionarySearchInput,
    removeRecentDictSearch,
    clearRecentDictSearches,
    // Tab 7: 教師管理後台
    renderTeacherModule,
    switchTeacherSub,
    setTeacherDataMode,
    setTeacherClassFilter,
    onTeacherSearchInput,
    refreshTeacherCloudData,
    exportTeacherReportCsv,
    handleCreateTeacherEhrCase,
    handleDeleteTeacherEhrCase
  });
}

function syncDatasetCounters() {
  const vLen = VOCAB_BANK.length;
  const aLen = ABBR_BANK.length;
  const cLen = MORPHEME_CHEATSHEET.length;

  const setTxt = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setTxt('sidebar-vocab-count', String(vLen));
  setTxt('sidebar-abbr-count', String(aLen));
  setTxt('msub-cs-count', String(cLen));
  setTxt('btn-dissect-vocab-count', `${vLen} 詞清單`);
  setTxt('vocab-subtitle-count', String(vLen));
  setTxt('vocab-total-summary', String(vLen));
  setTxt('clinical-subtitle-count', String(aLen));
  setTxt('csub-abbr-count', String(aLen));
  setTxt('csub-ehr-count', String(getAllEhrCases().length));
  setTxt('practice-vocab-count', String(vLen));
  setTxt('practice-abbr-count', String(aLen));
  setTxt('dict-sub-vocab', String(vLen));
  setTxt('dict-sub-cs', String(cLen));
  setTxt('dict-sub-abbr', String(aLen));
  setTxt('dict-total-entries', `共收錄 ${vLen + cLen + aLen} 筆詞條`);

  syncMorphemeStaticLabels();
}

function bootstrapApp() {
  syncDatasetCounters();
  initModalBackdrop();
  ensureDailyReset();
  if (appState.morphemeRandomMode) {
    pickRandomMorphemeWord(true);
  }
  updateGlobalChrome();
  switchTab(appState.activeTab || 'dashboard');
  refreshIcons();
  initFirebaseCloudSync();

  // 每 30 秒自動巡檢遺忘曲線到期錯題數，即時更新導覽列紅點數字徽章
  const dueCheckTimer = setInterval(() => {
    updateGlobalChrome();
  }, 30000);
  if (dueCheckTimer && typeof dueCheckTimer.unref === 'function') {
    dueCheckTimer.unref();
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootstrapApp);
  } else {
    bootstrapApp();
  }
}
