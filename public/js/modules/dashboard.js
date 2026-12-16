// =========================================================================
// 功能模組 0：學習總覽首頁 (Clean Minimalist Hub — 今日目標、雙軌進度與 Level 路徑)
// =========================================================================

import { VOCAB_BANK, LEVEL_META } from '../data/vocabData.js';
import { getAllEhrCases } from '../data/clinicalData.js';
import {
  appState,
  getActiveUser,
  getLevelInfo,
  calculateStreak,
  getLocalDateKey,
  getDueErrorCount,
  getLearningMetrics,
  requestTabSwitch
} from '../state.js';
import { refreshIcons } from '../utils.js';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function openLevelInVocab(level) {
  appState.vocabLevelFilter = String(level);
  appState.vocabDeptFilter = '全部';
  appState.vocabMasteryFilter = 'all';
  requestTabSwitch('vocab');
}

export function openLevelSelfQuiz(level) {
  requestTabSwitch('practice');
  if (typeof window !== 'undefined') {
    if (typeof window.setSelfQuizOption === 'function') {
      window.setSelfQuizOption('level', String(level));
      window.setSelfQuizOption('dept', '全部');
      window.setSelfQuizOption('track', 'both');
    }
    if (typeof window.launchSelfQuiz === 'function') {
      window.launchSelfQuiz();
    }
  }
}

export function openQuickEhrReading() {
  appState.clinicalSub = 'ehr';
  requestTabSwitch('clinical');
}

export function openQuickContextPractice() {
  requestTabSwitch('practice');
  if (typeof window !== 'undefined' && typeof window.startDailyQuiz === 'function') {
    window.startDailyQuiz('context');
  }
}

export function openQuickDailyCheckin() {
  requestTabSwitch('practice');
  if (typeof window !== 'undefined' && typeof window.startDailyQuiz === 'function') {
    window.startDailyQuiz('daily');
  }
}

export function openQuickMistakes() {
  requestTabSwitch('practice');
  if (typeof window !== 'undefined' && typeof window.startDailyQuiz === 'function') {
    window.startDailyQuiz('mistakes');
  }
}

export function renderDashboardModule() {
  const container = document.getElementById('view-dashboard');
  if (!container) return;

  const user = getActiveUser();
  const displayName = user?.displayName ? user.displayName.split(' ')[0] : '同學';
  const lv = getLevelInfo(appState.xp);
  const streak = calculateStreak(appState.checkinDates);
  const todayKey = getLocalDateKey();
  const checked = appState.checkinDates.includes(todayKey);
  const dailyCount = checked ? 5 : Math.min(5, appState.dailyAnsweredCount || 0);
  const dailyPct = Math.round((dailyCount / 5) * 100);
  const dueCount = getDueErrorCount();
  const m = getLearningMetrics();
  const ehrCount = getAllEhrCases().length;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? '早安' : hour < 18 ? '午安' : '晚安';

  const levelCardsHtml = [1, 2, 3]
    .map((lvNum) => {
      const meta = LEVEL_META[lvNum];
      const st = m.levelStats[lvNum];
      const vPct = st.total > 0 ? Math.round((st.viewed / st.total) * 100) : 0;
      const okPct = st.total > 0 ? Math.round((st.verified / st.total) * 100) : 0;

      return `
        <div class="surface-card p-5 flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-0.5 rounded-lg border text-xs font-bold ${meta.badgeCls}">${meta.label}</span>
              <span class="text-xs font-mono text-slate-400">${st.total} 詞</span>
            </div>
            <p class="text-xs text-slate-500 leading-relaxed">${meta.desc}</p>
            <div class="space-y-1.5 pt-1">
              <div class="flex items-center justify-between text-[11px] font-semibold">
                <span class="text-slate-500">已讀 ${st.viewed} · <strong class="text-emerald-700">學會 ${st.verified}</strong></span>
                <span class="text-slate-400">${okPct}%</span>
              </div>
              <div class="relative w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div class="absolute inset-y-0 left-0 bg-sky-200 rounded-full transition-all" style="width: ${vPct}%"></div>
                <div class="absolute inset-y-0 left-0 bg-teal-600 rounded-full transition-all" style="width: ${okPct}%"></div>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2 pt-3 border-t border-slate-100">
            <button onclick="openLevelInVocab(${lvNum})"
              class="flex-1 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition cursor-pointer">
              瀏覽單字
            </button>
            <button onclick="openLevelSelfQuiz(${lvNum})"
              class="flex-1 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition cursor-pointer">
              隨堂驗證
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  container.innerHTML = `
    <!-- Minimalist Welcome Banner -->
    <div class="surface-card p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
      <div class="space-y-1.5">
        <div class="flex items-center gap-2 flex-wrap text-xs text-slate-500 font-medium">
          <span class="px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 font-bold">Lv.${lv.level} ${escapeHtml(lv.title)}</span>
          <span>·</span>
          <span>班級 ${escapeHtml(appState.classCode || 'NURS114A')}</span>
          ${appState.role === 'teacher' ? '<span>·</span><span class="text-indigo-600 font-bold">👩‍🏫 教師端已啟用</span>' : ''}
        </div>
        <h1 class="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
          ${greeting}，${escapeHtml(displayName)}
        </h1>
        <p class="text-sm text-slate-500">
          ${
            checked
              ? `今日簽到已完成（連續 ${streak} 天），建議挑戰情境高亮快刷或朗讀一篇臨床病歷。`
              : `今天再完成 ${5 - dailyCount} 題練習即可點亮簽到章，並推進單字雙軌驗證。`
          }
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2.5 shrink-0">
        <button onclick="${checked ? 'openQuickContextPractice()' : 'openQuickDailyCheckin()'}"
          class="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold flex items-center gap-2 transition cursor-pointer shadow-xs">
          <i data-lucide="play" class="w-4 h-4"></i>
          <span>${checked ? '情境高亮快刷' : '開始今日練習 (5題)'}</span>
        </button>
        ${
          appState.role === 'teacher'
            ? `<button onclick="switchTab('teacher')" class="px-4 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-sm font-semibold transition cursor-pointer">開啟教師後台</button>`
            : `<button onclick="switchTab('dictionary')" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-slate-700 text-sm font-semibold flex items-center gap-1.5 transition cursor-pointer"><i data-lucide="search" class="w-4 h-4"></i> 查字典</button>`
        }
      </div>
    </div>

    <!-- 4 Calm Metric Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      <button onclick="openQuickDailyCheckin()" class="surface-card-interactive p-4 text-left space-y-2 cursor-pointer">
        <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
          <span>今日簽到</span>
          <span class="text-amber-600 font-bold">🔥 ${streak} 天</span>
        </div>
        <div class="text-2xl font-bold text-slate-900">${checked ? '已完成' : `${dailyCount} / 5`}</div>
        <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div class="h-full ${checked ? 'bg-emerald-500' : 'bg-teal-600'} rounded-full transition-all" style="width: ${dailyPct}%"></div>
        </div>
      </button>

      <button onclick="switchTab('vocab')" class="surface-card-interactive p-4 text-left space-y-1.5 cursor-pointer">
        <div class="text-xs text-slate-500 font-medium">已讀過單字</div>
        <div class="text-2xl font-bold text-slate-900">${m.viewedCount} <span class="text-xs font-normal text-slate-400">/ ${VOCAB_BANK.length}</span></div>
        <div class="text-[11px] text-sky-600 font-medium">含待驗證 ${Math.max(0, m.viewedCount - m.verifiedCount)} 詞</div>
      </button>

      <button onclick="switchTab('profile')" class="surface-card-interactive p-4 text-left space-y-1.5 cursor-pointer">
        <div class="text-xs text-slate-500 font-medium">真正學會（雙軌認證）</div>
        <div class="text-2xl font-bold text-teal-700">${m.verifiedCount} <span class="text-xs font-normal text-slate-400">/ ${VOCAB_BANK.length}</span></div>
        <div class="text-[11px] text-emerald-700 font-medium">讀過轉學會率 ${m.verifyRate}%</div>
      </button>

      <button onclick="openQuickMistakes()" class="surface-card-interactive p-4 text-left space-y-1.5 cursor-pointer">
        <div class="text-xs text-slate-500 font-medium">待複習錯題</div>
        <div class="text-2xl font-bold ${dueCount > 0 ? 'text-rose-600' : 'text-slate-900'}">${dueCount} <span class="text-xs font-normal text-slate-400">題到期</span></div>
        <div class="text-[11px] text-slate-400 font-medium">錯題本共 ${(appState.errorLog || []).length} 題</div>
      </button>
    </div>

    <!-- Recommended Core Workflows (3 Clear Cards) -->
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="text-sm font-bold text-slate-800">核心學習入口</h2>
        <span class="text-xs text-slate-400">字根理解 · 語境應用 · 臨床朗讀</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button onclick="openQuickContextPractice()" class="surface-card-interactive p-5 text-left space-y-2.5 cursor-pointer">
          <div class="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
            <i data-lucide="sparkles" class="w-5 h-5"></i>
          </div>
          <div class="font-bold text-sm text-slate-900">情境高亮猜詞與白話轉換</div>
          <p class="text-xs text-slate-500 leading-relaxed">在長輩衛教、兒童家屬與交班對話中，透過高亮關鍵字推論詞義，告別枯燥死背。</p>
        </button>

        <button onclick="openQuickEhrReading()" class="surface-card-interactive p-5 text-left space-y-2.5 cursor-pointer">
          <div class="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
            <i data-lucide="volume-2" class="w-5 h-5"></i>
          </div>
          <div class="font-bold text-sm text-slate-900">互動式病歷與逐句朗讀 (${ehrCount})</div>
          <p class="text-xs text-slate-500 leading-relaxed">內含 1.0x／0.65x 慢速逐句高亮發音、170 組縮寫點擊查義與對病人白話衛教版。</p>
        </button>

        <button onclick="switchTab('morpheme')" class="surface-card-interactive p-5 text-left space-y-2.5 cursor-pointer">
          <div class="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
            <i data-lucide="blocks" class="w-5 h-5"></i>
          </div>
          <div class="font-bold text-sm text-slate-900">字根積木拆解與組字挑戰</div>
          <p class="text-xs text-slate-500 leading-relaxed">拆解希臘／拉丁字首字根字尾，並透過拖曳組字與 124 組速查表建立推論力。</p>
        </button>
      </div>
    </div>

    <!-- University Level 1 -> Level 3 Learning Path -->
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="text-sm font-bold text-slate-800">分級進階路徑（Level 1 → Level 3）</h2>
        <span class="text-xs text-slate-400">字根題＋情境題各過 1 次即認證「真正學會」</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        ${levelCardsHtml}
      </div>
    </div>
  `;

  refreshIcons();
}
