// =========================================================================
// 功能模組 2：完整單字庫 (Lv.1-3 分級、讀過 vs 真正學會三階狀態、臨床白話對照)
// =========================================================================

import {
  VOCAB_BANK,
  DEPARTMENTS,
  LEVEL_META,
  highlightTermInSentence
} from '../data/vocabData.js';
import {
  appState,
  saveLocalUIState,
  awardXP,
  deductXP,
  markWordViewed,
  getWordLearningStatus,
  getLearningMetrics
} from '../state.js';
import { refreshIcons, speakUS } from '../utils.js';
import { renderMorphemeStage } from './morpheme.js';

const VOCAB_PAGE_SIZE = 24;
let vocabVisibleLimit = VOCAB_PAGE_SIZE;
let lastVocabQuery = '';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderVocabModule() {
  // Clean Level Select Dropdown
  const curLv = String(appState.vocabLevelFilter || 'all');
  const lvOpts = [
    { id: 'all', label: `全部程度 (${VOCAB_BANK.length})` },
    { id: '1', label: `Lv.1 基礎 (${VOCAB_BANK.filter((w) => w.level === 1).length})` },
    { id: '2', label: `Lv.2 專科 (${VOCAB_BANK.filter((w) => w.level === 2).length})` },
    { id: '3', label: `Lv.3 進階 (${VOCAB_BANK.filter((w) => w.level === 3).length})` }
  ];
  const lvSelect = document.getElementById('vocab-level-select');
  if (lvSelect) {
    lvSelect.innerHTML = lvOpts
      .map((o) => `<option value="${o.id}" ${curLv === o.id ? 'selected' : ''}>${o.label}</option>`)
      .join('');
  }

  // Clean Dept Select Dropdown
  const deptSelect = document.getElementById('vocab-dept-select');
  if (deptSelect) {
    deptSelect.innerHTML = DEPARTMENTS.map((d) => {
      const count = d === '全部' ? VOCAB_BANK.length : VOCAB_BANK.filter((w) => w.department === d).length;
      return `<option value="${d}" ${appState.vocabDeptFilter === d ? 'selected' : ''}>${d} (${count})</option>`;
    }).join('');
  }

  // 相容舊版 mastery filter 值並升級為四階篩選
  const curFilter =
    appState.vocabMasteryFilter === 'mastered'
      ? 'verified'
      : appState.vocabMasteryFilter === 'unmastered'
        ? 'viewed_only'
        : appState.vocabMasteryFilter || 'all';

  ['all', 'unread', 'viewed_only', 'verified'].forEach((k) => {
    const btn = document.getElementById(`mf-${k}`);
    if (!btn) return;
    btn.className =
      curFilter === k
        ? 'px-2.5 py-1 rounded-md text-xs font-bold bg-white text-slate-900 shadow-2xs transition cursor-pointer whitespace-nowrap'
        : 'px-2.5 py-1 rounded-md text-xs font-semibold text-slate-500 hover:text-slate-800 transition cursor-pointer whitespace-nowrap';
  });

  renderVocabList();
}

export function setVocabDept(dept) {
  appState.vocabDeptFilter = dept;
  vocabVisibleLimit = VOCAB_PAGE_SIZE;
  saveLocalUIState();
  renderVocabModule();
}

export function setVocabLevel(level) {
  appState.vocabLevelFilter = String(level || 'all');
  vocabVisibleLimit = VOCAB_PAGE_SIZE;
  saveLocalUIState();
  renderVocabModule();
}

export function setMasteryFilter(mode) {
  appState.vocabMasteryFilter = mode;
  vocabVisibleLimit = VOCAB_PAGE_SIZE;
  saveLocalUIState();
  renderVocabModule();
}

export function loadMoreVocab() {
  vocabVisibleLimit += VOCAB_PAGE_SIZE;
  renderVocabList();
}

export function speakVocabCard(wordId, term) {
  markWordViewed(wordId);
  speakUS(term, 0.95);
  if (appState.activeTab === 'vocab') renderVocabList();
}

export function toggleMasteredWord(wordId) {
  if (!wordId) return;
  markWordViewed(wordId);
  const idx = appState.masteredIds.indexOf(wordId);
  if (idx >= 0) {
    appState.masteredIds.splice(idx, 1);
    deductXP(10, '取消自評掌握');
  } else {
    appState.masteredIds.push(wordId);
    awardXP(10, '自評掌握單字');
  }
  if (appState.activeTab === 'morpheme') renderMorphemeStage();
  if (appState.activeTab === 'vocab') renderVocabList();
}

export function renderVocabList() {
  const metrics = getLearningMetrics();
  const viewedSummaryEl = document.getElementById('vocab-viewed-summary');
  if (viewedSummaryEl) viewedSummaryEl.textContent = metrics.viewedCount;
  const verifiedSummaryEl = document.getElementById('vocab-verified-summary');
  if (verifiedSummaryEl) verifiedSummaryEl.textContent = metrics.verifiedCount;
  const masteredEl = document.getElementById('vocab-mastered-summary');
  if (masteredEl) masteredEl.textContent = metrics.verifiedCount;
  const totalEl = document.getElementById('vocab-total-summary');
  if (totalEl) totalEl.textContent = VOCAB_BANK.length;

  const q = (document.getElementById('vocab-search')?.value || '').trim().toLowerCase();
  if (q !== lastVocabQuery) {
    lastVocabQuery = q;
    vocabVisibleLimit = VOCAB_PAGE_SIZE;
  }

  const curLevel = String(appState.vocabLevelFilter || 'all');
  const curFilter =
    appState.vocabMasteryFilter === 'mastered'
      ? 'verified'
      : appState.vocabMasteryFilter === 'unmastered'
        ? 'viewed_only'
        : appState.vocabMasteryFilter || 'all';

  const filtered = VOCAB_BANK.filter((w) => {
    const matchDept = appState.vocabDeptFilter === '全部' || w.department === appState.vocabDeptFilter;
    const matchLevel = curLevel === 'all' || String(w.level) === curLevel;

    const st = getWordLearningStatus(w.id);
    let matchStatus = true;
    if (curFilter === 'unread') matchStatus = st.status === 'unread';
    else if (curFilter === 'viewed_only') matchStatus = st.viewed && !st.verified;
    else if (curFilter === 'verified') matchStatus = st.verified;

    const matchQuery =
      !q ||
      w.term.toLowerCase().includes(q) ||
      w.chinese.includes(q) ||
      (w.plainTerm &&
        (w.plainTerm.en.toLowerCase().includes(q) || w.plainTerm.zh.includes(q))) ||
      w.morphemes.some(
        (m) => m.part.toLowerCase().includes(q) || m.meaning.toLowerCase().includes(q)
      );
    return matchDept && matchLevel && matchStatus && matchQuery;
  });

  const grid = document.getElementById('vocab-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-400">找不到符合條件的單字，請試試調整 Level 分級、學習狀態或科別篩選。</div>`;
    return;
  }

  const visibleItems = filtered.slice(0, vocabVisibleLimit);
  const remaining = filtered.length - visibleItems.length;
  const nextBatch = Math.min(VOCAB_PAGE_SIZE, remaining);

  const cardsHtml = visibleItems
    .map((w) => {
      const st = getWordLearningStatus(w.id);
      const lvMeta = LEVEL_META[w.level] || LEVEL_META[1];
      const safeTerm = w.term.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

      const statusBadge = st.verified
        ? '<span class="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">🎓 真正學會</span>'
        : st.status === 'in_progress'
          ? '<span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold">⏳ 驗證中 1/2</span>'
          : st.viewed
            ? '<span class="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200 text-[10px] font-bold">📖 已讀過</span>'
            : '<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-semibold">未讀</span>';

      const pills = w.morphemes
        .map((m) => {
          const cls =
            m.type === 'prefix'
              ? 'bg-indigo-50 text-indigo-700'
              : m.type === 'root'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-amber-50 text-amber-700';
          return `<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold ${cls}">${escapeHtml(m.part)}</span>`;
        })
        .join('');

      const cardBorder = st.verified
        ? 'border-emerald-300 bg-emerald-50/15'
        : st.status === 'in_progress'
          ? 'border-amber-200'
          : 'border-slate-200/80';

      return `
        <div class="surface-card-interactive p-4 flex flex-col justify-between gap-3 ${st.verified ? 'border-emerald-200/90' : ''}">
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium mb-1">
                  <span class="font-bold text-slate-600">${lvMeta.code}</span>
                  <span>·</span>
                  <span>${escapeHtml(w.department)}</span>
                  <span>·</span>
                  ${statusBadge}
                </div>
                <div class="font-bold text-base text-slate-900 break-words leading-snug">${escapeHtml(w.term)}</div>
                <div class="text-sm font-semibold text-teal-700 mt-0.5">${escapeHtml(w.chinese)}</div>
              </div>
              <button onclick="speakVocabCard('${w.id}', '${safeTerm}')" class="w-8 h-8 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-500 hover:text-teal-700 flex items-center justify-center shrink-0 transition cursor-pointer" title="美式發音（自動記錄為已讀過）">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
              </button>
            </div>

            <div class="flex flex-wrap gap-1">${pills}</div>

            ${
              w.plainTerm
                ? `<div class="text-xs text-slate-600 leading-relaxed">
                     <span class="text-amber-700 font-semibold">白話：</span>${escapeHtml(w.plainTerm.zh)}
                   </div>`
                : ''
            }

            <p class="text-xs text-slate-500 leading-relaxed bg-slate-50/80 rounded-lg px-2.5 py-2">
              ${highlightTermInSentence(w.exampleSentence, w.term, 'highlight')}
            </p>
          </div>

          <div class="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
            <span class="text-[11px] font-semibold text-slate-400">
              字根 ${st.wordPassed ? '<span class="text-emerald-600 font-bold">✓</span>' : '○'} · 情境 ${st.contextPassed ? '<span class="text-emerald-600 font-bold">✓</span>' : '○'}
            </span>
            <div class="flex items-center gap-1.5">
              <button onclick="startSingleWordVerifyQuiz('${w.id}')"
                class="px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  st.verified
                    ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                    : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
                }">
                ${st.verified ? '複習' : '驗證'}
              </button>
              <button onclick="jumpToMorpheme('${w.id}')"
                class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-semibold transition cursor-pointer">
                拆解
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  const paginationFooterHtml = `
    <div class="col-span-full flex flex-col items-center gap-2.5 pt-3">
      <div class="text-xs font-medium text-slate-400">
        目前顯示 <strong class="text-slate-600">${visibleItems.length}</strong> / 共 <strong class="text-slate-600">${filtered.length}</strong> 個醫學單字
      </div>
      ${
        remaining > 0
          ? `<button onclick="loadMoreVocab()" class="px-6 py-2.5 rounded-xl bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-xs sm:text-sm font-bold text-slate-700 hover:text-teal-800 transition flex items-center gap-2 cursor-pointer shadow-2xs">
               <i data-lucide="chevrons-down" class="w-4 h-4 text-teal-600"></i>
               <span>載入更多單字（+${nextBatch} 詞，剩餘 ${remaining} 詞）</span>
             </button>`
          : ''
      }
    </div>
  `;

  grid.innerHTML = cardsHtml + paginationFooterHtml;
  refreshIcons();
}
