// =========================================================================
// 功能模組 2：完整單字庫 (科別與掌握度篩選、即時搜尋、標記掌握)
// =========================================================================

import { VOCAB_BANK, DEPARTMENTS } from '../data/vocabData.js';
import { appState, saveLocalUIState, awardXP, deductXP } from '../state.js';
import { refreshIcons } from '../utils.js';
import { renderMorphemeStage } from './morpheme.js';

export function renderVocabModule() {
  document.getElementById('vocab-dept-chips').innerHTML = DEPARTMENTS.map((d) => {
    const active = appState.vocabDeptFilter === d;
    const count =
      d === '全部' ? VOCAB_BANK.length : VOCAB_BANK.filter((w) => w.department === d).length;
    return `
      <button onclick="setVocabDept('${d}')"
        class="px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
          active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
        }">${d} (${count})</button>
    `;
  }).join('');

  ['all', 'unmastered', 'mastered'].forEach((k) => {
    const btn = document.getElementById(`mf-${k}`);
    if (!btn) return;
    btn.className =
      appState.vocabMasteryFilter === k
        ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-2xs transition cursor-pointer'
        : 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800 transition cursor-pointer';
  });

  renderVocabList();
}

export function setVocabDept(dept) {
  appState.vocabDeptFilter = dept;
  saveLocalUIState();
  renderVocabModule();
}

export function setMasteryFilter(mode) {
  appState.vocabMasteryFilter = mode;
  saveLocalUIState();
  renderVocabModule();
}

export function toggleMasteredWord(wordId) {
  if (!wordId) return;
  const idx = appState.masteredIds.indexOf(wordId);
  if (idx >= 0) {
    appState.masteredIds.splice(idx, 1);
    deductXP(10, '取消單字掌握');
  } else {
    appState.masteredIds.push(wordId);
    awardXP(10, '掌握醫學單字');
  }
  if (appState.activeTab === 'morpheme') renderMorphemeStage();
  if (appState.activeTab === 'vocab') renderVocabList();
}

export function renderVocabList() {
  document.getElementById('vocab-mastered-summary').textContent = appState.masteredIds.length;
  document.getElementById('vocab-total-summary').textContent = VOCAB_BANK.length;

  const q = (document.getElementById('vocab-search')?.value || '').trim().toLowerCase();
  const filtered = VOCAB_BANK.filter((w) => {
    const matchDept = appState.vocabDeptFilter === '全部' || w.department === appState.vocabDeptFilter;
    const isM = appState.masteredIds.includes(w.id);
    const matchMaster =
      appState.vocabMasteryFilter === 'all' ||
      (appState.vocabMasteryFilter === 'mastered' ? isM : !isM);
    const matchQuery =
      !q ||
      w.term.toLowerCase().includes(q) ||
      w.chinese.includes(q) ||
      w.morphemes.some(
        (m) => m.part.toLowerCase().includes(q) || m.meaning.toLowerCase().includes(q)
      );
    return matchDept && matchMaster && matchQuery;
  });

  const grid = document.getElementById('vocab-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-400">找不到符合條件的單字，請試試其他字根或科別篩選。</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((w) => {
      const isM = appState.masteredIds.includes(w.id);
      const pills = w.morphemes
        .map((m) => {
          const cls =
            m.type === 'prefix'
              ? 'bg-indigo-50 text-indigo-700'
              : m.type === 'root'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-amber-50 text-amber-700';
          return `<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold ${cls}">${m.part}</span>`;
        })
        .join('');

      return `
        <div class="bg-white rounded-2xl border ${isM ? 'border-emerald-200/90' : 'border-slate-200/80'} p-4 flex flex-col justify-between gap-3 hover:border-teal-300 transition">
          <div class="space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-bold text-base text-slate-900">${w.term}</span>
                  <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold">${w.department}</span>
                </div>
                <div class="flex flex-wrap items-center gap-2 mt-0.5">
                  <span class="text-sm font-semibold text-teal-700">${w.chinese}</span>
                  <span class="text-[11px] font-mono text-slate-400">${w.ipa}</span>
                </div>
              </div>
              <button onclick="speakUS('${w.term}', 0.95)" class="w-9 h-9 rounded-xl bg-slate-50 hover:bg-teal-50 text-slate-600 hover:text-teal-700 flex items-center justify-center shrink-0 transition cursor-pointer" title="美式發音">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
              </button>
            </div>
            <div class="flex flex-wrap gap-1.5">${pills}</div>
            <p class="text-xs text-slate-500 leading-relaxed bg-slate-50 rounded-lg px-2.5 py-2 border border-slate-100">${w.exampleSentence}</p>
          </div>

          <div class="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
            <button onclick="toggleMasteredWord('${w.id}')"
              class="px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1 cursor-pointer ${
                isM ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:bg-slate-100'
              }">
              <i data-lucide="${isM ? 'check-circle-2' : 'circle'}" class="w-3.5 h-3.5"></i>
              <span>${isM ? '已掌握' : '標記掌握 (+10 XP)'}</span>
            </button>
            <button onclick="jumpToMorpheme('${w.id}')"
              class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-teal-700 text-white text-xs font-semibold transition flex items-center gap-1 cursor-pointer">
              <i data-lucide="blocks" class="w-3.5 h-3.5"></i> 積木拆解
            </button>
          </div>
        </div>
      `;
    })
    .join('');
  refreshIcons();
}
