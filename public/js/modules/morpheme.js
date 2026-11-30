// =========================================================================
// 功能模組 1：字根學習 (積木拆解器 + 組字挑戰 + 字根對照速查表)
// =========================================================================

import { VOCAB_BANK, DEPARTMENTS, MORPHEME_CHEATSHEET } from '../data/vocabData.js';
import { BUILDER_CHALLENGES } from '../data/challengeData.js';
import {
  appState,
  saveState,
  saveLocalUIState,
  awardXP,
  recordDailyPracticeProgress,
  addErrorLog,
  requestTabSwitch
} from '../state.js';
import { speakUS, showToast, shuffle, refreshIcons } from '../utils.js';

let morphemeRandomHistory = [];

// -------------------------------------------------------------------------
// 語音朗讀快捷函式（目前選中單字與例句）
// -------------------------------------------------------------------------
export function speakCurrentWord(rate = 1.0) {
  const w = VOCAB_BANK.find((x) => x.id === appState.selectedWordId) || VOCAB_BANK[0];
  if (w) speakUS(w.term, rate);
}

export function speakExampleSentence() {
  const w = VOCAB_BANK.find((x) => x.id === appState.selectedWordId) || VOCAB_BANK[0];
  if (w) speakUS(w.exampleSentence, 0.92);
}

// -------------------------------------------------------------------------
// 子分頁切換與積木拆解器 (Dissect Stage)
// -------------------------------------------------------------------------
export function switchMorphemeSub(sub) {
  appState.morphemeSub = sub;
  saveLocalUIState();
  renderMorphemeModule();
}

export function toggleMorphemeRandomMode() {
  appState.morphemeRandomMode = !appState.morphemeRandomMode;
  morphemeRandomHistory = [];
  saveLocalUIState();
  renderMorphemeStage();
  showToast(
    appState.morphemeRandomMode ? '🎲 已開啟隨機順序學習模式' : '已切換為依序瀏覽模式',
    'info'
  );
}

export function getFilteredMorphemeWords() {
  return appState.morphemeDeptFilter === '全部'
    ? VOCAB_BANK
    : VOCAB_BANK.filter((w) => w.department === appState.morphemeDeptFilter);
}

export function pickRandomMorphemeWord(silent = false) {
  const list = getFilteredMorphemeWords();
  if (list.length === 0) return;

  let candidates = list.filter(
    (w) => w.id !== appState.selectedWordId && !morphemeRandomHistory.includes(w.id)
  );
  if (candidates.length === 0) {
    morphemeRandomHistory = [];
    candidates = list.filter((w) => w.id !== appState.selectedWordId);
  }
  if (candidates.length === 0) candidates = list;

  const picked = candidates[Math.floor(Math.random() * candidates.length)];
  morphemeRandomHistory.push(picked.id);
  appState.selectedWordId = picked.id;
  appState.selectedMorphemeIdx = 0;
  saveLocalUIState();
  if (!silent) {
    renderMorphemeStage();
  }
}

export function renderMorphemeModule() {
  const sub = appState.morphemeSub || 'dissect';
  document.getElementById('morpheme-panel-dissect').classList.toggle('hidden', sub !== 'dissect');
  document.getElementById('morpheme-panel-builder').classList.toggle('hidden', sub !== 'builder');
  document.getElementById('morpheme-panel-cheatsheet').classList.toggle('hidden', sub !== 'cheatsheet');

  document.getElementById('msub-dissect').className =
    sub === 'dissect'
      ? 'px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-2xs transition cursor-pointer whitespace-nowrap'
      : 'px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer whitespace-nowrap';
  document.getElementById('msub-builder').className =
    sub === 'builder'
      ? 'px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-2xs transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap'
      : 'px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap';
  document.getElementById('msub-cheatsheet').className =
    sub === 'cheatsheet'
      ? 'px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-2xs transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap'
      : 'px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap';

  if (sub === 'builder') {
    if (!builderState.current) initBuilderQueue('all');
    renderBuilderChallenge();
  } else if (sub === 'cheatsheet') {
    renderCheatSheetModule();
  } else {
    renderMorphemeStage();
  }
  refreshIcons();
}

export function setMorphemeDept(dept) {
  appState.morphemeDeptFilter = dept;
  morphemeRandomHistory = [];
  const list = getFilteredMorphemeWords();
  if (list.length > 0 && !list.some((w) => w.id === appState.selectedWordId)) {
    const picked = appState.morphemeRandomMode
      ? list[Math.floor(Math.random() * list.length)]
      : list[0];
    appState.selectedWordId = picked.id;
    appState.selectedMorphemeIdx = 0;
  }
  saveLocalUIState();
  renderMorphemeStage();
}

export function selectMorphemeWord(wordId) {
  appState.selectedWordId = wordId;
  appState.selectedMorphemeIdx = 0;
  saveLocalUIState();
  renderMorphemeStage();
}

export function navigateWord(delta) {
  if (delta > 0 && appState.morphemeRandomMode) {
    pickRandomMorphemeWord();
    return;
  }
  const list = getFilteredMorphemeWords();
  if (list.length === 0) return;
  const idx = list.findIndex((w) => w.id === appState.selectedWordId);
  const nextIdx = (idx + delta + list.length) % list.length;
  appState.selectedWordId = list[nextIdx].id;
  appState.selectedMorphemeIdx = 0;
  saveLocalUIState();
  renderMorphemeStage();
}

export function selectMorphemePart(idx) {
  appState.selectedMorphemeIdx = idx;
  saveLocalUIState();
  renderMorphemeStage();
}

export function renderMorphemeStage() {
  const list = getFilteredMorphemeWords();
  const word = list.find((w) => w.id === appState.selectedWordId) || list[0] || VOCAB_BANK[0];
  appState.selectedWordId = word.id;
  const wordIdx = list.findIndex((w) => w.id === word.id);

  // Update Random Mode Toggle Button
  const rndBtn = document.getElementById('btn-morpheme-random-toggle');
  const rndLabel = document.getElementById('morpheme-random-label');
  if (rndBtn && rndLabel) {
    const isRnd = Boolean(appState.morphemeRandomMode);
    rndLabel.textContent = isRnd ? '隨機順序：開' : '隨機順序：關';
    rndBtn.className = isRnd
      ? 'px-3 py-2 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer'
      : 'px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer';
  }

  // Department Filter Chips
  document.getElementById('morpheme-dept-chips').innerHTML = DEPARTMENTS.map(
    (d) => `
      <button onclick="setMorphemeDept('${d}')"
        class="px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
          appState.morphemeDeptFilter === d
            ? 'bg-slate-900 text-white'
            : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
        }">${d}</button>
    `
  ).join('');

  // Quick Term Dropdown
  document.getElementById('morpheme-term-select').innerHTML = list
    .map(
      (w) =>
        `<option value="${w.id}" ${w.id === word.id ? 'selected' : ''}>${w.term} (${w.chinese})</option>`
    )
    .join('');

  // Meta & Mastered Toggle
  const isMastered = appState.masteredIds.includes(word.id);
  document.getElementById('stage-dept').textContent = word.department;
  document.getElementById('stage-index-label').textContent = `${wordIdx + 1} / ${list.length}`;

  const masterBtn = document.getElementById('btn-stage-master');
  masterBtn.className = isMastered
    ? 'px-3.5 py-2 rounded-xl text-xs font-bold border border-emerald-200 bg-emerald-50 text-emerald-700 transition flex items-center gap-1.5 cursor-pointer'
    : 'px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition flex items-center gap-1.5 cursor-pointer';
  masterBtn.innerHTML = `<i data-lucide="${isMastered ? 'check-circle-2' : 'check-circle'}" class="w-4 h-4"></i><span>${isMastered ? '已掌握此單字' : '標記掌握 (+10 XP)'}</span>`;

  // Word Title, IPA, Chinese
  document.getElementById('stage-term').textContent = word.term;
  document.getElementById('stage-ipa').textContent = word.ipa;
  document.getElementById('stage-chinese').textContent = word.chinese;

  // Syllables with Stress Highlight
  document.getElementById('stage-syllables').innerHTML = word.syllables
    .map((syl, i) => {
      const isStressed = i === word.stressIndex;
      const dot = i < word.syllables.length - 1 ? '<span class="text-slate-300">·</span>' : '';
      return `<span class="${isStressed ? 'px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-extrabold underline decoration-amber-400 underline-offset-4' : 'px-1 text-slate-500'}">${syl}</span>${dot}`;
    })
    .join('');

  // Morpheme Blocks
  const activeIdx = Math.min(appState.selectedMorphemeIdx || 0, word.morphemes.length - 1);
  appState.selectedMorphemeIdx = activeIdx;

  document.getElementById('stage-morphemes').innerHTML = word.morphemes
    .map((m, i) => {
      const active = i === activeIdx;
      const palette =
        m.type === 'prefix'
          ? 'bg-indigo-50 border-indigo-300 text-indigo-900'
          : m.type === 'root'
            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
            : 'bg-amber-50 border-amber-300 text-amber-900';
      const tagText =
        m.type === 'prefix' ? '字首 Prefix' : m.type === 'root' ? '字根 Root' : '字尾 Suffix';
      const plus =
        i < word.morphemes.length - 1
          ? '<span class="text-slate-300 font-bold text-lg">+</span>'
          : '';

      return `
        <button onclick="selectMorphemePart(${i})"
          class="morpheme-chip px-5 py-3.5 rounded-2xl border-2 text-center cursor-pointer ${palette} ${active ? 'is-active ring-2 ring-slate-900/15' : 'opacity-85 hover:opacity-100'}">
          <div class="text-[10px] font-bold uppercase tracking-wider opacity-75">${tagText}</div>
          <div class="text-xl sm:text-2xl font-extrabold mt-0.5">${m.part}</div>
          <div class="text-xs font-semibold mt-0.5">${m.meaning.split(' ')[0]}</div>
        </button>${plus}
      `;
    })
    .join('');

  // Inspector Panel
  const sel = word.morphemes[activeIdx];
  const badgeCls =
    sel.type === 'prefix'
      ? 'bg-indigo-100 text-indigo-800'
      : sel.type === 'root'
        ? 'bg-emerald-100 text-emerald-800'
        : 'bg-amber-100 text-amber-800';
  const typeLabel =
    sel.type === 'prefix' ? '字首 Prefix' : sel.type === 'root' ? '字根 Root' : '字尾 Suffix';

  document.getElementById('stage-inspector').innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2.5">
        <span class="px-2.5 py-1 rounded-lg text-xs font-bold ${badgeCls}">${typeLabel}</span>
        <span class="text-xl font-extrabold text-slate-900">${sel.part}</span>
        <span class="text-sm font-bold text-teal-700">${sel.meaning}</span>
      </div>
      <span class="text-xs font-mono text-slate-400">字源：${sel.origin}</span>
    </div>
    <div class="pt-2 border-t border-slate-100">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">同源衍生臨床單字（點擊朗讀）</div>
      <div class="flex flex-wrap gap-2">
        ${sel.cognates
          .map((c) => {
            const enOnly = c.split(' ')[0].replace(/'/g, "\\'");
            return `<button onclick="speakUS('${enOnly}', 0.92)" class="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-xs font-semibold text-slate-700 transition flex items-center gap-1.5 cursor-pointer"><i data-lucide="volume-1" class="w-3.5 h-3.5 text-teal-600"></i>${c}</button>`;
          })
          .join('')}
      </div>
    </div>
  `;

  // Clinical Tip & Example Sentence
  document.getElementById('stage-tip').textContent = word.clinicalTip;
  document.getElementById('stage-example').textContent = word.exampleSentence;
  refreshIcons();
}

export function jumpToMorpheme(wordId) {
  appState.morphemeDeptFilter = '全部';
  appState.morphemeSub = 'dissect';
  appState.selectedWordId = wordId;
  appState.selectedMorphemeIdx = 0;
  requestTabSwitch('morpheme');
}

// -------------------------------------------------------------------------
// 子分頁 B：組字挑戰引擎 (Word-Building Challenge Engine)
// -------------------------------------------------------------------------
const MORPHEME_TYPE_META = {
  prefix: { label: '字首 Prefix', zh: '字首' },
  root: { label: '字根 Root', zh: '字根' },
  suffix: { label: '字尾 Suffix', zh: '字尾' }
};

function getGlobalMorphemePools() {
  const byType = { prefix: [], root: [], suffix: [] };
  const seen = { prefix: new Set(), root: new Set(), suffix: new Set() };

  const pushUnique = (type, part, meaning) => {
    if (!byType[type]) return;
    const cleanMeaning = meaning.split('(')[0].trim();
    const key = part.toLowerCase().replace(/-/g, '');
    if (!seen[type].has(key)) {
      seen[type].add(key);
      byType[type].push({ part, meaning: cleanMeaning, type });
    }
  };

  VOCAB_BANK.forEach((w) => {
    w.morphemes.forEach((m) => pushUnique(m.type, m.part, m.meaning));
  });
  BUILDER_CHALLENGES.forEach((c) => {
    c.slots.forEach((s) => pushUnique(s.type, s.part, s.meaning));
  });
  return byType;
}

const GLOBAL_MORPHEME_POOLS = getGlobalMorphemePools();

function buildAllBuilderChallenges() {
  const list = [...BUILDER_CHALLENGES];
  const existingTerms = new Set(BUILDER_CHALLENGES.map((c) => c.term.toLowerCase()));

  VOCAB_BANK.forEach((w) => {
    if (existingTerms.has(w.term.toLowerCase())) return;
    if (!w.morphemes || w.morphemes.length < 2 || w.morphemes.length > 3) return;
    const slots = w.morphemes.map((m) => {
      const cleanMeaning = m.meaning.split('(')[0].trim();
      const meta = MORPHEME_TYPE_META[m.type] || MORPHEME_TYPE_META.root;
      return {
        type: m.type,
        label: meta.label,
        part: m.part,
        meaning: cleanMeaning,
        targetDesc: `表示「${cleanMeaning}」的${meta.zh}`
      };
    });
    list.push({
      id: `bc-auto-${w.id}`,
      zh: w.chinese,
      term: w.term,
      dept: w.department,
      hint: `由 ${slots.map((s) => `「${s.meaning}」`).join('＋')} ${slots.length} 個字源組成。`,
      clinicalNote: w.clinicalTip,
      slots,
      distractors: null
    });
  });

  return list;
}

const ALL_BUILDER_CHALLENGES = buildAllBuilderChallenges();

const builderState = {
  filter: 'all',
  queue: [],
  qIdx: 0,
  current: null,
  placed: [],
  wrongSlots: [],
  pools: { prefix: [], root: [], suffix: [] },
  solved: false,
  revealed: false,
  showHintsOnBlocks: false,
  hintShown: false,
  streak: 0,
  dragPayload: null
};

export function setBuilderFilter(filter) {
  builderState.filter = filter;
  initBuilderQueue(filter);
  renderBuilderChallenge();
}

export function initBuilderQueue(filter = 'all') {
  const filtered = ALL_BUILDER_CHALLENGES.filter((c) => {
    if (filter === '3') return c.slots.length === 3;
    if (filter === '2') return c.slots.length === 2;
    return true;
  });
  builderState.queue = shuffle(filtered);
  builderState.qIdx = 0;
  loadBuilderChallengeAt(0);
}

export function randomizeBuilderChallenge() {
  if (builderState.queue.length <= 1) {
    initBuilderQueue(builderState.filter);
  } else {
    const currentId = builderState.current ? builderState.current.id : null;
    let nextIdx = Math.floor(Math.random() * builderState.queue.length);
    if (builderState.queue[nextIdx].id === currentId) {
      nextIdx = (nextIdx + 1) % builderState.queue.length;
    }
    loadBuilderChallengeAt(nextIdx);
  }
  document.getElementById('builder-feedback').classList.add('hidden');
  renderBuilderChallenge();
}

function loadBuilderChallengeAt(idx) {
  if (builderState.queue.length === 0) return;
  const safeIdx = idx % builderState.queue.length;
  builderState.qIdx = safeIdx;
  const item = builderState.queue[safeIdx];
  builderState.current = item;
  builderState.placed = item.slots.map(() => null);
  builderState.wrongSlots = [];
  builderState.solved = false;
  builderState.revealed = false;
  builderState.hintShown = false;

  const pools = { prefix: [], root: [], suffix: [] };
  const neededTypes = new Set();
  item.slots.forEach((s) => {
    neededTypes.add(s.type);
    if (!pools[s.type].some((x) => x.part.toLowerCase() === s.part.toLowerCase())) {
      pools[s.type].push({ part: s.part, meaning: s.meaning, type: s.type });
    }
  });

  ['prefix', 'root', 'suffix'].forEach((t) => {
    if (!neededTypes.has(t)) return;
    const targetCount = item.slots.filter((s) => s.type === t).length;
    const desiredTotal = Math.max(3, targetCount + 2);

    const dists = item.distractors && item.distractors[t] ? shuffle(item.distractors[t]) : [];
    dists.forEach((d) => {
      if (
        pools[t].length < desiredTotal &&
        !pools[t].some((x) => x.part.toLowerCase() === d.part.toLowerCase())
      ) {
        pools[t].push({ part: d.part, meaning: d.meaning, type: t });
      }
    });

    const randomGlobal = shuffle(GLOBAL_MORPHEME_POOLS[t] || []);
    for (const cand of randomGlobal) {
      if (pools[t].length >= desiredTotal) break;
      const dupPart = pools[t].some(
        (x) => x.part.toLowerCase().replace(/-/g, '') === cand.part.toLowerCase().replace(/-/g, '')
      );
      const dupMeaning = pools[t].some((x) => x.meaning === cand.meaning);
      if (!dupPart && !dupMeaning) {
        pools[t].push({ part: cand.part, meaning: cand.meaning, type: t });
      }
    }
    pools[t] = shuffle(pools[t]);
  });
  builderState.pools = pools;
}

export function toggleBuilderBlockHints() {
  builderState.showHintsOnBlocks = !builderState.showHintsOnBlocks;
  renderBuilderChallenge();
}

export function renderBuilderChallenge() {
  const item = builderState.current;
  if (!item) return;

  ['all', '3', '2'].forEach((k) => {
    const btn = document.getElementById(`bf-${k}`);
    if (!btn) return;
    btn.className =
      builderState.filter === k
        ? 'px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer bg-slate-900 text-white'
        : 'px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer bg-slate-100 text-slate-600 hover:bg-slate-200/70';
  });

  document.getElementById('builder-solved-stat').textContent = (appState.builderSolvedIds || []).length;
  const totalStatEl = document.getElementById('builder-total-stat');
  if (totalStatEl) totalStatEl.textContent = ALL_BUILDER_CHALLENGES.length;
  document.getElementById('builder-streak-stat').textContent = builderState.streak;
  const peekBtn = document.getElementById('btn-builder-peek');
  const peekLabel = document.getElementById('builder-peek-label');
  peekLabel.textContent = builderState.showHintsOnBlocks ? '隱藏字塊意義' : '顯示字塊意義';
  peekBtn.className = builderState.showHintsOnBlocks
    ? 'px-3 py-1.5 rounded-xl border border-indigo-200 bg-indigo-50 text-xs font-bold text-indigo-700 transition flex items-center gap-1.5 cursor-pointer'
    : 'px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition flex items-center gap-1.5 cursor-pointer';

  document.getElementById('builder-dept-badge').textContent = item.dept;
  document.getElementById('builder-parts-badge').textContent = `${item.slots.length} 段式組合`;
  document.getElementById('builder-progress-label').textContent = `題目 ${builderState.qIdx + 1} / ${builderState.queue.length}`;
  document.getElementById('builder-prompt-zh').textContent = item.zh;

  const hintEl = document.getElementById('builder-hint-banner');
  if (builderState.hintShown) {
    hintEl.textContent = `💡 提示：${item.hint}`;
    hintEl.classList.remove('hidden');
  } else {
    hintEl.classList.add('hidden');
  }

  document.getElementById('builder-slots').innerHTML = item.slots
    .map((slot, idx) => {
      const placed = builderState.placed[idx];
      const isWrong = builderState.wrongSlots.includes(idx);
      const typeStyle =
        slot.type === 'prefix'
          ? {
              empty: 'border-indigo-300/80 text-indigo-500 bg-indigo-50/30',
              filled: 'bg-indigo-50 border-indigo-400 text-indigo-900',
              tag: 'text-indigo-600'
            }
          : slot.type === 'root'
            ? {
                empty: 'border-emerald-300/80 text-emerald-600 bg-emerald-50/30',
                filled: 'bg-emerald-50 border-emerald-400 text-emerald-900',
                tag: 'text-emerald-600'
              }
            : {
                empty: 'border-amber-300/80 text-amber-600 bg-amber-50/30',
                filled: 'bg-amber-50 border-amber-400 text-amber-900',
                tag: 'text-amber-600'
              };

      let slotClass = placed
        ? `${typeStyle.filled} border-2 shadow-2xs`
        : `${typeStyle.empty} border-2 border-dashed`;
      if (isWrong) slotClass = 'bg-rose-50 border-2 border-rose-500 text-rose-900 slot-shake';
      if (builderState.solved && !builderState.revealed)
        slotClass = 'bg-emerald-50 border-2 border-emerald-500 text-emerald-900';

      const plus =
        idx < item.slots.length - 1
          ? '<span class="text-slate-300 font-extrabold text-lg">+</span>'
          : '';

      return `
        <div
          onclick="removeBuilderSlot(${idx})"
          ondragover="handleBuilderDragOver(event)"
          ondragleave="handleBuilderDragLeave(event)"
          ondrop="handleBuilderDrop(event, ${idx})"
          class="min-w-[120px] sm:min-w-[144px] px-4 py-3.5 rounded-2xl text-center transition select-none ${slotClass} ${placed && !builderState.solved ? 'cursor-pointer hover:opacity-85' : ''}">
          <div class="text-[10px] font-bold uppercase tracking-wider ${isWrong ? 'text-rose-600' : typeStyle.tag}">${slot.label}</div>
          ${
            placed
              ? `<div class="text-lg sm:text-xl font-extrabold mt-0.5">${placed.part}</div>
                 <div class="text-[11px] font-medium mt-0.5 opacity-80">${builderState.solved || builderState.showHintsOnBlocks || isWrong ? placed.meaning : '點擊可移除'}</div>`
              : `<div class="text-xs font-semibold opacity-60 mt-1.5">拖曳或點擊放入</div>`
          }
        </div>${plus}
      `;
    })
    .join('');

  document.getElementById('btn-builder-check').classList.toggle('hidden', builderState.solved);
  document.getElementById('btn-builder-hint').classList.toggle('hidden', builderState.solved);
  document.getElementById('btn-builder-reveal').classList.toggle('hidden', builderState.solved);
  document.getElementById('btn-builder-clear').classList.toggle('hidden', builderState.solved);
  document.getElementById('btn-builder-next').classList.toggle('hidden', !builderState.solved);

  const poolDefs = [
    {
      type: 'prefix',
      title: '字首池 Prefix',
      badge: 'bg-indigo-100 text-indigo-700',
      card: 'bg-indigo-50/70 hover:bg-indigo-100/80 border-indigo-200 text-indigo-900'
    },
    {
      type: 'root',
      title: '字根池 Root',
      badge: 'bg-emerald-100 text-emerald-700',
      card: 'bg-emerald-50/70 hover:bg-emerald-100/80 border-emerald-200 text-emerald-900'
    },
    {
      type: 'suffix',
      title: '字尾池 Suffix',
      badge: 'bg-amber-100 text-amber-700',
      card: 'bg-amber-50/70 hover:bg-amber-100/80 border-amber-200 text-amber-900'
    }
  ];

  const activePools = poolDefs.filter((p) => builderState.pools[p.type].length > 0);
  const poolsContainer = document.getElementById('builder-pools');
  poolsContainer.className =
    activePools.length === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100'
      : 'grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-slate-100';

  poolsContainer.innerHTML = activePools
    .map((p) => {
      const blocks = builderState.pools[p.type];
      return `
        <div class="rounded-2xl bg-slate-50/70 border border-slate-200/80 p-3.5 space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-0.5 rounded-md text-[11px] font-bold ${p.badge}">${p.title}</span>
            <span class="text-[11px] text-slate-400">可點擊或拖曳</span>
          </div>
          <div class="flex flex-wrap gap-2">
            ${blocks
              .map((b, bi) => {
                const isUsed = builderState.placed.some(
                  (pl) => pl && pl.part === b.part && pl.type === b.type
                );
                return `
                  <button
                    type="button"
                    draggable="${!builderState.solved}"
                    ondragstart="handleBuilderDragStart(event, '${b.type}', ${bi})"
                    ondragend="handleBuilderDragEnd(event)"
                    onclick="placeBuilderBlock('${b.type}', ${bi})"
                    ${builderState.solved ? 'disabled' : ''}
                    class="px-3.5 py-2 rounded-xl border text-left transition select-none cursor-grab active:cursor-grabbing ${p.card} ${isUsed ? 'opacity-40 ring-1 ring-slate-400' : 'shadow-2xs'}">
                    <div class="text-sm font-extrabold">${b.part}</div>
                    ${builderState.showHintsOnBlocks || builderState.solved ? `<div class="text-[11px] opacity-80">${b.meaning}</div>` : ''}
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    })
    .join('');

  if (!builderState.solved && builderState.wrongSlots.length === 0) {
    document.getElementById('builder-feedback').classList.add('hidden');
  }
  refreshIcons();
}

export function placeBuilderBlock(type, poolIdx) {
  if (builderState.solved) return;
  const block = builderState.pools[type][poolIdx];
  if (!block) return;

  const slots = builderState.current.slots;
  let targetIdx = slots.findIndex((s, i) => s.type === type && !builderState.placed[i]);
  if (targetIdx < 0) targetIdx = slots.findIndex((s) => s.type === type);
  if (targetIdx < 0) return;

  builderState.placed[targetIdx] = { ...block };
  builderState.wrongSlots = builderState.wrongSlots.filter((i) => i !== targetIdx);
  renderBuilderChallenge();
}

export function removeBuilderSlot(slotIdx) {
  if (builderState.solved) return;
  if (!builderState.placed[slotIdx]) return;
  builderState.placed[slotIdx] = null;
  builderState.wrongSlots = builderState.wrongSlots.filter((i) => i !== slotIdx);
  renderBuilderChallenge();
}

export function clearBuilderSlots() {
  if (builderState.solved) return;
  builderState.placed = builderState.current.slots.map(() => null);
  builderState.wrongSlots = [];
  document.getElementById('builder-feedback').classList.add('hidden');
  renderBuilderChallenge();
}

export function handleBuilderDragStart(event, type, poolIdx) {
  if (builderState.solved) return;
  builderState.dragPayload = { type, poolIdx };
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', JSON.stringify({ type, poolIdx }));
  event.currentTarget.classList.add('builder-block-dragging');
}

export function handleBuilderDragEnd(event) {
  event.currentTarget.classList.remove('builder-block-dragging');
  builderState.dragPayload = null;
}

export function handleBuilderDragOver(event) {
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
  event.currentTarget.classList.add('drop-slot-over');
}

export function handleBuilderDragLeave(event) {
  event.currentTarget.classList.remove('drop-slot-over');
}

export function handleBuilderDrop(event, slotIdx) {
  event.preventDefault();
  event.currentTarget.classList.remove('drop-slot-over');
  if (builderState.solved) return;

  let payload = builderState.dragPayload;
  if (!payload) {
    try {
      payload = JSON.parse(event.dataTransfer.getData('text/plain'));
    } catch (e) {
      // Ignore invalid payload
    }
  }
  if (!payload) return;

  const block =
    builderState.pools[payload.type] && builderState.pools[payload.type][payload.poolIdx];
  if (!block) return;

  builderState.placed[slotIdx] = { ...block };
  builderState.wrongSlots = builderState.wrongSlots.filter((i) => i !== slotIdx);
  renderBuilderChallenge();
}

export function showBuilderHint() {
  builderState.hintShown = true;
  renderBuilderChallenge();
}

export function checkBuilderAnswer() {
  if (builderState.solved) return;
  const item = builderState.current;
  const fb = document.getElementById('builder-feedback');

  const missingIdx = builderState.placed.findIndex((p) => !p);
  if (missingIdx >= 0) {
    fb.classList.remove('hidden');
    fb.className =
      'rounded-2xl border p-4 bg-amber-50 border-amber-200 text-amber-900 text-xs sm:text-sm font-semibold';
    fb.innerHTML = `⚠️ 請先將所有 <strong>${item.slots.length} 個槽位</strong>都放入字塊後再按「檢查組合」！`;
    return;
  }

  const wrongIndices = [];
  const diagnostics = [];
  const typeNameMap = { prefix: '字首', root: '字根', suffix: '字尾' };

  item.slots.forEach((slot, idx) => {
    const picked = builderState.placed[idx];
    if (!picked || picked.part !== slot.part) {
      wrongIndices.push(idx);
      const expectedLabel = typeNameMap[slot.type];
      if (picked.type !== slot.type) {
        diagnostics.push(
          `<strong>${expectedLabel}位置不符：</strong>您放入的 <span class="font-mono font-bold">${picked.part}</span> 屬於${typeNameMap[picked.type]}（意為「${picked.meaning}」），此槽位需要<strong>${slot.targetDesc}</strong>！`
        );
      } else {
        diagnostics.push(
          `<strong>${expectedLabel}不符：</strong>您選擇的 <span class="font-mono font-bold">${picked.part}</span> 意為「${picked.meaning}」，但「${item.zh}」需要<strong>${slot.targetDesc}</strong>！`
        );
      }
    }
  });

  if (wrongIndices.length > 0) {
    builderState.wrongSlots = wrongIndices;
    builderState.streak = 0;
    appState.totalAnswered += 1;
    saveState();

    renderBuilderChallenge();
    fb.classList.remove('hidden');
    fb.className =
      'rounded-2xl border p-4 sm:p-5 bg-rose-50 border-rose-200 text-rose-950 space-y-2 fade-in';
    fb.innerHTML = `
      <div class="font-bold text-sm text-rose-800 flex items-center gap-1.5">
        <span>✕ 組合尚有誤差（已標示紅色槽位，請嘗試調整！）</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm leading-relaxed list-disc pl-5">
        ${diagnostics.map((d) => `<li>${d}</li>`).join('')}
      </ul>
    `;
    return;
  }

  builderState.solved = true;
  builderState.wrongSlots = [];
  builderState.streak += 1;
  appState.totalAnswered += 1;
  appState.totalCorrect += 1;
  appState.builderSolvedCount = (appState.builderSolvedCount || 0) + 1;
  appState.builderBestStreak = Math.max(appState.builderBestStreak || 0, builderState.streak);
  if (!appState.builderSolvedIds) appState.builderSolvedIds = [];
  if (!appState.builderSolvedIds.includes(item.id)) appState.builderSolvedIds.push(item.id);

  const streakBonus = builderState.streak >= 3 ? 5 : 0;
  const totalXp = 20 + streakBonus;
  awardXP(totalXp, streakBonus ? `組字挑戰成功 (+${streakBonus} 連勝)` : '組字挑戰成功');
  recordDailyPracticeProgress();

  renderBuilderChallenge();
  renderBuilderSuccessFeedback(item, totalXp, false);
}

export function revealBuilderAnswer() {
  const item = builderState.current;
  builderState.placed = item.slots.map((s) => ({
    part: s.part,
    meaning: s.meaning,
    type: s.type
  }));
  builderState.wrongSlots = [];
  builderState.solved = true;
  builderState.revealed = true;
  builderState.streak = 0;

  addErrorLog({
    id: `bc-${item.id}`,
    type: '組字挑戰',
    title: `${item.term} (${item.zh})`,
    detail: `${item.slots.map((s) => `${s.part} ${s.meaning}`).join(' + ')} — ${item.clinicalNote}`
  });

  renderBuilderChallenge();
  renderBuilderSuccessFeedback(item, 0, true);
}

function renderBuilderSuccessFeedback(item, xpAwarded, wasRevealed) {
  const fb = document.getElementById('builder-feedback');
  fb.classList.remove('hidden');
  fb.className = wasRevealed
    ? 'rounded-2xl border p-5 bg-slate-50 border-slate-200 text-slate-900 space-y-3 fade-in'
    : 'rounded-2xl border p-5 bg-emerald-50/90 border-emerald-200 text-emerald-950 space-y-3 fade-in';

  const breakdownHtml = item.slots
    .map(
      (s) =>
        `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-800">${s.part} <span class="font-medium text-slate-500">(${s.meaning})</span></span>`
    )
    .join('<span class="text-slate-400 font-bold">+</span>');

  fb.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <div class="text-xs font-bold ${wasRevealed ? 'text-slate-500' : 'text-emerald-700'}">
          ${wasRevealed ? '📖 正確解答解析（已收錄至錯題本）' : `🎉 組合完全正確！獲得 +${xpAwarded} XP`}
        </div>
        <div class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5 tracking-tight">${item.term}</div>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="speakUS('${item.term}', 1.0)"
          class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer">
          <i data-lucide="volume-2" class="w-4 h-4"></i> 標準發音
        </button>
        <button onclick="speakUS('${item.term}', 0.65)"
          class="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition cursor-pointer">
          慢速
        </button>
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-2">${breakdownHtml}</div>
    <div class="text-xs sm:text-sm text-slate-700 bg-white/80 rounded-xl p-3 border border-slate-200/70">
      <strong>🩺 臨床實習重點：</strong>${item.clinicalNote}
    </div>
  `;
  refreshIcons();
}

export function nextBuilderChallenge() {
  loadBuilderChallengeAt(builderState.qIdx + 1);
  document.getElementById('builder-feedback').classList.add('hidden');
  renderBuilderChallenge();
}

// -------------------------------------------------------------------------
// 子分頁 C：字根對照速查表與反查引擎 (Cheat Sheet & Reverse-Lookup)
// -------------------------------------------------------------------------
const cheatSheetState = {
  category: 'all',
  selectedId: 'cs-itis'
};

export function setCheatSheetCategory(cat) {
  cheatSheetState.category = cat;
  renderCheatSheetModule();
}

export function selectCheatSheetItem(id) {
  cheatSheetState.selectedId = id;
  renderCheatSheetGrid();
  renderCheatSheetLookupPanel();
}

function findMatchingWordsForMorpheme(csItem) {
  return VOCAB_BANK.filter((w) => {
    const lowerTerm = w.term.toLowerCase();
    return csItem.keys.some((k) => {
      const lk = k.toLowerCase();
      if (lk === 'a-' || lk === 'an-' || lk === 'pre-' || lk === 'post-') {
        return w.morphemes.some((m) => m.part.toLowerCase() === lk);
      }
      if (lk.startsWith('-')) {
        const clean = lk.slice(1);
        return (
          w.morphemes.some((m) => m.part.toLowerCase().includes(clean)) || lowerTerm.endsWith(clean)
        );
      }
      return w.morphemes.some((m) => m.part.toLowerCase().includes(lk)) || lowerTerm.includes(lk);
    });
  });
}

export function renderCheatSheetModule() {
  const counts = {
    all: MORPHEME_CHEATSHEET.length,
    prefix: MORPHEME_CHEATSHEET.filter((x) => x.type === 'prefix').length,
    root: MORPHEME_CHEATSHEET.filter((x) => x.type === 'root').length,
    suffix: MORPHEME_CHEATSHEET.filter((x) => x.type === 'suffix').length
  };
  const labels = {
    all: `全部 (${counts.all})`,
    prefix: `字首 Prefix (${counts.prefix})`,
    root: `字根 Root (${counts.root})`,
    suffix: `字尾 Suffix (${counts.suffix})`
  };

  ['all', 'prefix', 'root', 'suffix'].forEach((cat) => {
    const btn = document.getElementById(`cs-cat-${cat}`);
    if (!btn) return;
    btn.textContent = labels[cat];
    btn.className =
      cheatSheetState.category === cat
        ? 'px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer bg-slate-900 text-white'
        : 'px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer bg-slate-100 text-slate-600 hover:bg-slate-200/70';
  });
  renderCheatSheetGrid();
  renderCheatSheetLookupPanel();
}

export function renderCheatSheetGrid() {
  const q = (document.getElementById('cs-search')?.value || '').trim().toLowerCase();
  const filtered = MORPHEME_CHEATSHEET.filter((item) => {
    const matchCat = cheatSheetState.category === 'all' || item.type === cheatSheetState.category;
    const matchQ =
      !q ||
      item.part.toLowerCase().includes(q) ||
      item.zh.includes(q) ||
      item.en.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const grid = document.getElementById('cs-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-400">找不到符合條件的字根字尾。</div>`;
    return;
  }

  if (!filtered.some((x) => x.id === cheatSheetState.selectedId)) {
    cheatSheetState.selectedId = filtered[0].id;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const active = item.id === cheatSheetState.selectedId;
      const matches = findMatchingWordsForMorpheme(item);
      const typeColor =
        item.type === 'prefix'
          ? {
              badge: 'bg-indigo-100 text-indigo-700',
              ring: 'border-indigo-500 bg-indigo-50/50',
              label: '字首'
            }
          : item.type === 'root'
            ? {
                badge: 'bg-emerald-100 text-emerald-700',
                ring: 'border-emerald-500 bg-emerald-50/50',
                label: '字根'
              }
            : {
                badge: 'bg-amber-100 text-amber-800',
                ring: 'border-amber-500 bg-amber-50/50',
                label: '字尾'
              };

      return `
        <button onclick="selectCheatSheetItem('${item.id}')"
          class="text-left p-3.5 rounded-2xl border transition cursor-pointer flex flex-col justify-between gap-2 ${
            active
              ? `${typeColor.ring} border-2 shadow-2xs`
              : 'bg-white border-slate-200/80 hover:border-slate-300'
          }">
          <div class="flex items-center justify-between gap-1">
            <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${typeColor.badge}">${typeColor.label}</span>
            <span class="text-[10px] font-bold text-slate-400">${matches.length} 詞</span>
          </div>
          <div>
            <div class="font-mono font-extrabold text-sm sm:text-base text-slate-900">${item.part}</div>
            <div class="text-xs font-semibold text-slate-600 mt-0.5 truncate">${item.zh}</div>
          </div>
        </button>
      `;
    })
    .join('');
}

function renderCheatSheetLookupPanel() {
  const item =
    MORPHEME_CHEATSHEET.find((x) => x.id === cheatSheetState.selectedId) || MORPHEME_CHEATSHEET[0];
  const matches = findMatchingWordsForMorpheme(item);
  const panel = document.getElementById('cs-lookup-panel');

  const badgeCls =
    item.type === 'prefix'
      ? 'bg-indigo-100 text-indigo-800'
      : item.type === 'root'
        ? 'bg-emerald-100 text-emerald-800'
        : 'bg-amber-100 text-amber-800';
  const typeLabel =
    item.type === 'prefix' ? '字首 Prefix' : item.type === 'root' ? '字根 Root' : '字尾 Suffix';

  const matchedHtml =
    matches.length > 0
      ? matches
          .map(
            (w) => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-2 hover:border-teal-300 transition">
                <div class="min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-bold text-sm text-slate-900">${w.term}</span>
                    <span class="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-semibold text-slate-500">${w.department}</span>
                  </div>
                  <div class="text-xs font-semibold text-teal-700 mt-0.5">${w.chinese}</div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button onclick="speakUS('${w.term}', 0.95)" class="w-8 h-8 rounded-lg bg-white hover:bg-teal-50 border border-slate-200 text-slate-600 hover:text-teal-700 flex items-center justify-center cursor-pointer" title="美式發音">
                    <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                  </button>
                  <button onclick="jumpToMorpheme('${w.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-teal-700 text-white text-[11px] font-bold cursor-pointer">
                    拆解
                  </button>
                </div>
              </div>
            `
          )
          .join('')
      : `<div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-500">基礎單字庫目前未收錄直接對應單字，請參考下方常見臨床延伸例詞！</div>`;

  panel.innerHTML = `
    <div class="space-y-2 pb-3 border-b border-slate-100">
      <div class="flex items-center justify-between gap-2">
        <span class="px-2.5 py-1 rounded-lg text-xs font-bold ${badgeCls}">${typeLabel}</span>
        <span class="text-[11px] font-mono text-slate-400">${item.origin}</span>
      </div>
      <div class="flex items-baseline gap-2.5 flex-wrap">
        <span class="font-mono text-2xl font-extrabold text-slate-900">${item.part}</span>
        <span class="text-base font-bold text-teal-700">${item.zh}</span>
      </div>
      <div class="text-xs text-slate-500">${item.en}</div>
    </div>

    <div class="space-y-2.5">
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold text-slate-700">單字庫反查結果</span>
        <span class="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[11px] font-bold">共 ${matches.length} 詞</span>
      </div>
      <div class="space-y-2 max-h-[300px] overflow-y-auto pr-0.5">
        ${matchedHtml}
      </div>
    </div>

    <div class="pt-3 border-t border-slate-100 space-y-2">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">臨床常見延伸例詞（點擊朗讀）</div>
      <div class="flex flex-wrap gap-1.5">
        ${item.extras
          .map((ex) => {
            const enWord = ex.split(' ')[0].replace(/'/g, "\\'");
            return `<button onclick="speakUS('${enWord}', 0.92)" class="px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-teal-50 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-1 cursor-pointer"><i data-lucide="volume-1" class="w-3 h-3 text-teal-600"></i>${ex}</button>`;
          })
          .join('')}
      </div>
    </div>
  `;
  refreshIcons();
}

export function jumpToCheatSheetMorpheme(csId) {
  appState.morphemeSub = 'cheatsheet';
  cheatSheetState.category = 'all';
  cheatSheetState.selectedId = csId;
  requestTabSwitch('morpheme');
}

export function resetMorphemeModuleState() {
  morphemeRandomHistory = [];
  builderState.current = null;
  builderState.streak = 0;
}
