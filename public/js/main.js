// =========================================================================
// 應用入口與路由層：全域分頁切換、DOM 事件橋接與應用程式啟動
// =========================================================================

import { VOCAB_BANK, MORPHEME_CHEATSHEET } from './data/vocabData.js';
import { ABBR_BANK, EHR_CASES } from './data/clinicalData.js';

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
  setAccountContextChangeHandler
} from './state.js';

import {
  initFirebaseCloudSync,
  signInWithGoogle,
  signOutFirebase,
  syncStateToCloud
} from './firebase.js';

import {
  speakUS,
  showToast,
  closeModal,
  initModalBackdrop,
  refreshIcons
} from './utils.js';

import {
  speakCurrentWord,
  speakExampleSentence,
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
  setMasteryFilter,
  loadMoreVocab,
  renderVocabList,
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
  openResetFinalConfirmModal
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

const TABS = ['morpheme', 'vocab', 'clinical', 'practice', 'profile', 'dictionary'];

/**
 * 全域分頁切換（同步桌機左側欄、平板頂部導覽、手機底部導覽）
 */
export function switchTab(tab) {
  if (!TABS.includes(tab)) tab = 'morpheme';
  if (tab !== 'practice') stopDuelTimer();
  appState.activeTab = tab;
  saveLocalUIState();

  TABS.forEach((t) => {
    const viewEl = document.getElementById(`view-${t}`);
    if (viewEl) viewEl.classList.toggle('hidden', t !== tab);

    const dBtn = document.getElementById(`nav-desktop-${t}`);
    if (dBtn) {
      dBtn.className =
        t === tab
          ? 'w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold bg-teal-50 text-teal-800 transition cursor-pointer'
          : 'w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 transition cursor-pointer';
    }

    const tBtn = document.getElementById(`nav-tablet-${t}`);
    if (tBtn) {
      tBtn.className =
        t === tab
          ? 'px-2.5 py-1.5 rounded-lg text-xs font-bold bg-teal-50 text-teal-800 transition cursor-pointer inline-flex items-center gap-1'
          : 'px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer inline-flex items-center gap-1';
    }

    const mBtn = document.getElementById(`nav-mobile-${t}`);
    if (mBtn) {
      mBtn.className =
        t === tab
          ? 'relative flex flex-col items-center justify-center gap-1 text-[10px] font-bold text-teal-700 cursor-pointer'
          : 'relative flex flex-col items-center justify-center gap-1 text-[10px] font-semibold text-slate-400 hover:text-slate-700 cursor-pointer';
    }
  });

  if (tab === 'morpheme') renderMorphemeModule();
  if (tab === 'vocab') renderVocabModule();
  if (tab === 'clinical') renderClinicalModule();
  if (tab === 'practice') renderPracticeModule();
  if (tab === 'profile') renderProfileModule();
  if (tab === 'dictionary') renderDictionaryModule();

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
  resetClinicalModuleState();
  resetMorphemeModuleState();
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
    // Tab 1: 字根學習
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
    setMasteryFilter,
    loadMoreVocab,
    renderVocabList,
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
    selectRoleplay,
    resetRoleplay,
    pickRoleplayOption,
    // Tab 4: 每日練習與易混淆對決
    startDailyQuiz,
    startMistakeSingleQuiz,
    endDailyQuiz,
    submitDailyQuizAns,
    nextDailyQuizQ,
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
    // Tab 6: 醫學字典
    setDictionaryType,
    setDictionaryLetter,
    browseAllDictionary,
    loadMoreDictionaryResults,
    quickDictSearch,
    clearDictionarySearch,
    onDictionarySearchInput,
    removeRecentDictSearch,
    clearRecentDictSearches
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
  setTxt('csub-ehr-count', String(EHR_CASES.length));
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
  switchTab(appState.activeTab || 'morpheme');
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
