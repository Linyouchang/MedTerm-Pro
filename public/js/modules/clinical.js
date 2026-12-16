// =========================================================================
// 功能模組 3：臨床縮寫與對話 (170 組縮寫庫 + JCI 高風險警示 + 互動式病歷解密 + 4 回合角色扮演)
// =========================================================================

import {
  ABBR_BANK,
  ABBR_CATEGORIES,
  ROLEPLAY_SCENARIOS,
  EHR_CASES,
  getAllEhrCases
} from '../data/clinicalData.js';
import {
  appState,
  saveState,
  saveLocalUIState,
  awardXP,
  deductXP,
  checkBadgeUnlocks,
  recordDailyPracticeProgress,
  addErrorLog,
  recordErrorLogAnswer,
  requestTabSwitch
} from '../state.js';
import {
  shuffle,
  escapeRegExp,
  openModal,
  refreshIcons,
  speakUS,
  stopSpeech,
  splitIntoSentences,
  speakParagraphSequence
} from '../utils.js';

let abbrMode = 'bank'; // 'bank' | 'setup' | 'quiz' | 'summary'
const aqConfig = { scope: '全部', type: 'mixed', count: 10 };
let aqState = {
  questions: [],
  idx: 0,
  correct: 0,
  xpEarned: 0,
  combo: 0,
  maxCombo: 0,
  answered: false,
  missed: []
};

// 互動式病歷解密狀態
let activeEhrId = EHR_CASES[0]?.id || 'ehr-im';
let showEhrZh = false;
let ehrQuizSessions = {};
let cachedEhrTokenizer = null;
let ehrSpeakingKey = null; // e.g. 'sec-0' | 'plain'
let ehrActiveSentenceId = null;

function clearEhrSentenceHighlights() {
  if (typeof document === 'undefined') return;
  document.querySelectorAll('.ehr-sentence-active').forEach((el) => {
    el.classList.remove('ehr-sentence-active');
  });
  ehrActiveSentenceId = null;
}

export function stopEhrReading() {
  stopSpeech();
  ehrSpeakingKey = null;
  clearEhrSentenceHighlights();
  if (appState.activeTab === 'clinical' && appState.clinicalSub === 'ehr') {
    renderEhrView();
    refreshIcons();
  }
}

export function speakEhrSection(caseId, secIdx, rate = 0.92) {
  const allCases = getAllEhrCases();
  const c = allCases.find((x) => x.id === caseId);
  const sec = c && c.sections[secIdx];
  if (!sec) return;

  const sentences = splitIntoSentences(sec.en);
  ehrSpeakingKey = `sec-${secIdx}`;
  renderEhrView();
  refreshIcons();

  speakParagraphSequence(sentences, {
    rate,
    onSentenceStart: (sIdx) => {
      clearEhrSentenceHighlights();
      const el = document.getElementById(`ehr-sent-${secIdx}-${sIdx}`);
      if (el) {
        el.classList.add('ehr-sentence-active');
        ehrActiveSentenceId = el.id;
      }
    },
    onEnd: () => {
      ehrSpeakingKey = null;
      clearEhrSentenceHighlights();
      if (appState.activeTab === 'clinical' && appState.clinicalSub === 'ehr') {
        renderEhrView();
        refreshIcons();
      }
    }
  });
}

export function speakEhrPlainEducation(caseId, rate = 0.92) {
  const allCases = getAllEhrCases();
  const c = allCases.find((x) => x.id === caseId);
  if (!c?.plainEducation?.en) return;

  const sentences = splitIntoSentences(c.plainEducation.en);
  ehrSpeakingKey = 'plain';
  renderEhrView();
  refreshIcons();

  speakParagraphSequence(sentences, {
    rate,
    onSentenceStart: (sIdx) => {
      clearEhrSentenceHighlights();
      const el = document.getElementById(`ehr-plain-sent-${sIdx}`);
      if (el) {
        el.classList.add('ehr-sentence-active');
        ehrActiveSentenceId = el.id;
      }
    },
    onEnd: () => {
      ehrSpeakingKey = null;
      clearEhrSentenceHighlights();
      if (appState.activeTab === 'clinical' && appState.clinicalSub === 'ehr') {
        renderEhrView();
        refreshIcons();
      }
    }
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function makeSpeakCall(text, rate = 0.92) {
  const jsSafe = String(text || '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r?\n/g, ' ')
    .trim();
  const attrSafe = jsSafe
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return `speakUS('${attrSafe}', ${rate})`;
}

function getJciHighRiskCount() {
  return ABBR_BANK.filter((x) => x.jciHighRisk).length;
}

function matchesAbbrScope(item, scope) {
  if (scope === '全部') return true;
  if (scope === 'JCI 高風險') return Boolean(item.jciHighRisk);
  if (scope === '未掌握') return !appState.masteredAbbrIds.includes(item.id);
  return item.category === scope;
}

export function switchClinicalSub(sub) {
  const validSubs = ['abbr', 'ehr', 'roleplay'];
  appState.clinicalSub = validSubs.includes(sub) ? sub : 'abbr';
  saveLocalUIState();
  renderClinicalModule();
}

export function jumpToClinicalAbbr() {
  appState.clinicalSub = 'abbr';
  abbrMode = 'bank';
  requestTabSwitch('clinical');
}

export function renderClinicalModule() {
  const validSubs = ['abbr', 'ehr', 'roleplay'];
  const sub = validSubs.includes(appState.clinicalSub) ? appState.clinicalSub : 'abbr';

  const panelAbbr = document.getElementById('clinical-panel-abbr');
  const panelEhr = document.getElementById('clinical-panel-ehr');
  const panelRoleplay = document.getElementById('clinical-panel-roleplay');

  if (panelAbbr) panelAbbr.classList.toggle('hidden', sub !== 'abbr');
  if (panelEhr) panelEhr.classList.toggle('hidden', sub !== 'ehr');
  if (panelRoleplay) panelRoleplay.classList.toggle('hidden', sub !== 'roleplay');

  const tabBtnMap = {
    abbr: document.getElementById('csub-abbr'),
    ehr: document.getElementById('csub-ehr'),
    roleplay: document.getElementById('csub-roleplay')
  };

  Object.entries(tabBtnMap).forEach(([key, btn]) => {
    if (!btn) return;
    btn.className =
      key === sub
        ? 'px-3.5 py-2 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-2xs transition cursor-pointer whitespace-nowrap'
        : 'px-3.5 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer whitespace-nowrap';
  });

  if (sub === 'abbr') renderAbbrSubTab();
  else if (sub === 'ehr') renderEhrView();
  else renderRoleplayView();

  refreshIcons();
}

export function setAbbrMode(mode) {
  abbrMode = mode;
  renderAbbrSubTab();
  refreshIcons();
}

function renderAbbrSubTab() {
  ['bank', 'setup', 'quiz', 'summary'].forEach((m) => {
    const el = document.getElementById(`abbr-view-${m}`);
    if (el) el.classList.toggle('hidden', abbrMode !== m);
  });

  if (abbrMode === 'bank') renderAbbrBankView();
  if (abbrMode === 'setup') renderAbbrQuizSetup();
  if (abbrMode === 'quiz') renderAbbrQuizActive();
  if (abbrMode === 'summary') renderAbbrQuizSummary();
}

// -------------------------------------------------------------------------
// 臨床縮寫庫瀏覽（含 JCI 高風險易混淆警示）
// -------------------------------------------------------------------------
function renderAbbrBankView() {
  const mCount = appState.masteredAbbrIds.length;
  const pct = Math.round((mCount / ABBR_BANK.length) * 100);
  document.getElementById('abbr-mastered-pill').textContent = `已掌握 ${mCount} / ${ABBR_BANK.length}`;
  document.getElementById('abbr-mastered-bar').style.width = `${pct}%`;

  const jciCount = getJciHighRiskCount();

  document.getElementById('abbr-category-chips').innerHTML = ABBR_CATEGORIES.map((cat) => {
    const active = appState.abbrCategoryFilter === cat;
    const isJciChip = cat === 'JCI 高風險';
    let label = cat;
    if (cat === '全部') label = `全部 (${ABBR_BANK.length})`;
    else if (isJciChip) label = `🚨 JCI 高風險 (${jciCount})`;
    else if (cat === '未掌握') label = `未掌握 (${ABBR_BANK.length - mCount})`;
    else {
      const catCount = ABBR_BANK.filter((x) => x.category === cat).length;
      label = `${cat} (${catCount})`;
    }

    let chipCls = '';
    if (isJciChip) {
      chipCls = active
        ? 'bg-rose-600 text-white shadow-2xs'
        : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100/80';
    } else {
      chipCls = active
        ? 'bg-slate-900 text-white'
        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70';
    }

    return `
      <button onclick="setAbbrCategory('${cat}')"
        class="px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${chipCls}">${label}</button>
    `;
  }).join('');

  renderAbbrGrid();
}

export function setAbbrCategory(cat) {
  appState.abbrCategoryFilter = cat;
  saveLocalUIState();
  renderAbbrBankView();
}

export function toggleMasteredAbbr(abbrId) {
  if (!abbrId) return;
  const idx = appState.masteredAbbrIds.indexOf(abbrId);
  if (idx >= 0) {
    appState.masteredAbbrIds.splice(idx, 1);
    deductXP(5, '取消縮寫掌握');
  } else {
    appState.masteredAbbrIds.push(abbrId);
    awardXP(5, '掌握臨床縮寫');
  }
  renderAbbrBankView();
}

function buildAbbrRegex(abbr) {
  const parts = abbr.includes(' / ')
    ? [abbr, ...abbr.split(' / ').map((s) => s.trim())]
    : [abbr];
  const pattern = parts.map(escapeRegExp).join('|');
  return new RegExp(`(?<![A-Za-z0-9])(${pattern})(?![A-Za-z0-9])`, 'g');
}

function highlightAbbrInText(sentence, abbr) {
  const re = buildAbbrRegex(abbr);
  return escapeHtml(sentence).replace(
    re,
    '<span class="px-1 py-0.5 rounded bg-indigo-100 text-indigo-800 font-bold">$1</span>'
  );
}

function makeClozeSentence(sentence, abbr) {
  const re = buildAbbrRegex(abbr);
  return escapeHtml(sentence).replace(
    re,
    '<span class="inline-block px-2.5 py-0.5 mx-0.5 rounded-md bg-amber-100 border border-amber-300 text-amber-900 font-bold">____</span>'
  );
}

export function renderAbbrGrid() {
  const q = (document.getElementById('abbr-search')?.value || '').trim().toLowerCase();
  const cat = appState.abbrCategoryFilter;

  const filtered = ABBR_BANK.filter((a) => {
    const matchCat = matchesAbbrScope(a, cat);
    const matchQuery =
      !q ||
      a.abbr.toLowerCase().includes(q) ||
      a.full.toLowerCase().includes(q) ||
      a.zh.includes(q) ||
      a.example.toLowerCase().includes(q) ||
      (a.jciHighRisk && ('jci'.includes(q) || (a.jciWarning || '').toLowerCase().includes(q)));
    return matchCat && matchQuery;
  });

  const grid = document.getElementById('abbr-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-400">找不到符合條件的臨床縮寫。</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((a) => {
      const isM = appState.masteredAbbrIds.includes(a.id);
      const catColorMap = {
        '給藥與醫囑': 'bg-indigo-50 text-indigo-700',
        '評估與症狀': 'bg-emerald-50 text-emerald-700',
        '病歷與診斷': 'bg-amber-50 text-amber-700',
        '檢驗與影像': 'bg-sky-50 text-sky-700',
        '科室與時間頻率': 'bg-rose-50 text-rose-700'
      };
      const catColor = catColorMap[a.category] || 'bg-slate-100 text-slate-700';
      const cleanSpeak = a.full.replace(/\(.*?\)/g, '').trim();
      const borderCls = a.jciHighRisk
        ? 'border-rose-300 ring-1 ring-rose-100'
        : isM
          ? 'border-emerald-200/90'
          : 'border-slate-200/80';

      return `
        <div class="bg-white rounded-2xl border ${borderCls} p-4 flex flex-col justify-between gap-3.5 hover:border-teal-300 transition">
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-mono text-base font-bold px-2.5 py-1 rounded-lg ${a.jciHighRisk ? 'bg-rose-700 text-white' : 'bg-slate-900 text-white'} tracking-tight">${escapeHtml(a.abbr)}</span>
                <span class="px-2 py-0.5 rounded-md text-[11px] font-semibold ${catColor}">${escapeHtml(a.category)}</span>
                ${
                  a.jciHighRisk
                    ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-rose-100 text-rose-700 border border-rose-200">🚨 臨床高風險／JCI 警示</span>`
                    : ''
                }
              </div>
              <button type="button" onclick="${makeSpeakCall(cleanSpeak, 0.92)}"
                class="w-8 h-8 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-600 hover:text-teal-700 flex items-center justify-center shrink-0 transition cursor-pointer" title="朗讀英文全稱">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
              </button>
            </div>

            <div>
              <div class="text-xs font-semibold text-slate-500 leading-snug">${escapeHtml(a.full)}</div>
              <div class="text-base font-bold text-teal-700 mt-0.5">${escapeHtml(a.zh)}</div>
            </div>

            ${
              a.jciHighRisk
                ? `
                  <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 space-y-1">
                    <div class="text-[11px] font-extrabold text-rose-700 flex items-center gap-1">
                      <span>⚠️ 臨床高風險／JCI 誤讀警示</span>
                    </div>
                    <p class="text-[11px] text-rose-900 leading-relaxed">${escapeHtml(a.jciWarning)}</p>
                  </div>
                `
                : ''
            }

            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
              <div class="font-mono text-xs text-slate-800 leading-relaxed">${highlightAbbrInText(a.example, a.abbr)}</div>
              <div class="text-[11px] text-slate-500">${escapeHtml(a.exampleZh)}</div>
            </div>

            <div class="text-[11px] text-slate-600 leading-relaxed flex items-start gap-1.5">
              <span class="text-amber-500 shrink-0 mt-0.5">●</span>
              <span>${escapeHtml(a.tip)}</span>
            </div>
          </div>

          <div class="pt-2.5 border-t border-slate-100 flex items-center justify-between">
            <button type="button" onclick="toggleMasteredAbbr('${a.id}')"
              class="w-full py-2 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                isM
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                  : 'bg-slate-50 hover:bg-teal-50 text-slate-600 hover:text-teal-700 border border-slate-200/70'
              }">
              <i data-lucide="${isM ? 'check-circle-2' : 'circle'}" class="w-3.5 h-3.5"></i>
              <span>${isM ? '已掌握此縮寫' : '標記掌握 (+5 XP)'}</span>
            </button>
          </div>
        </div>
      `;
    })
    .join('');
  refreshIcons();
}

// -------------------------------------------------------------------------
// 縮寫實戰測驗 (Setup / Active / Summary)
// -------------------------------------------------------------------------
export function openAbbrQuizSetup() {
  setAbbrMode('setup');
}

function renderAbbrQuizSetup() {
  const unmasteredCount = ABBR_BANK.length - appState.masteredAbbrIds.length;
  const jciCount = getJciHighRiskCount();
  const categoryScopes = ABBR_CATEGORIES.filter(
    (c) => c !== '全部' && c !== '未掌握' && c !== 'JCI 高風險'
  ).map((cat) => ({
    id: cat,
    label: `${cat} (${ABBR_BANK.filter((x) => x.category === cat).length})`
  }));

  const scopes = [
    { id: '全部', label: `全部縮寫 (${ABBR_BANK.length})` },
    { id: 'JCI 高風險', label: `🚨 JCI 高風險 (${jciCount})`, isJci: true },
    ...categoryScopes,
    { id: '未掌握', label: `僅測驗未掌握 (${unmasteredCount})` }
  ];

  document.getElementById('aq-scope-options').innerHTML = scopes
    .map(
      (s) => `
        <button type="button" onclick="setAqConfig('scope', '${s.id}')"
          class="p-3 rounded-xl border text-xs font-bold text-left transition cursor-pointer ${
            aqConfig.scope === s.id
              ? s.isJci
                ? 'bg-rose-50 border-rose-600 text-rose-800'
                : 'bg-teal-50 border-teal-600 text-teal-800'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }">${s.label}</button>
      `
    )
    .join('');

  const types = [
    { id: 'mixed', title: '混合實戰', desc: '縮寫判讀 + 反向配對 + 病歷填空' },
    { id: 'decode', title: '縮寫判讀', desc: '看縮寫選出正確中文與英文全稱' },
    { id: 'cloze', title: '病歷語境填空', desc: '依真實英文護理紀錄填入正確縮寫' }
  ];
  document.getElementById('aq-type-options').innerHTML = types
    .map(
      (t) => `
        <button type="button" onclick="setAqConfig('type', '${t.id}')"
          class="p-3.5 rounded-xl border text-left transition cursor-pointer ${
            aqConfig.type === t.id
              ? 'bg-teal-50 border-teal-600 text-teal-900'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }">
          <div class="text-xs font-bold">${t.title}</div>
          <div class="text-[11px] opacity-75 mt-1">${t.desc}</div>
        </button>
      `
    )
    .join('');

  document.getElementById('aq-count-options').innerHTML = [5, 10, 15, 25]
    .map(
      (n) => `
        <button type="button" onclick="setAqConfig('count', ${n})"
          class="py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
            aqConfig.count === n
              ? 'bg-slate-900 border-slate-900 text-white'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }">${n} 題</button>
      `
    )
    .join('');

  document.getElementById('aq-setup-notice').classList.add('hidden');
}

export function setAqConfig(key, val) {
  aqConfig[key] = val;
  renderAbbrQuizSetup();
}

export function launchAbbrQuiz() {
  const pool = ABBR_BANK.filter((a) => matchesAbbrScope(a, aqConfig.scope));

  const notice = document.getElementById('aq-setup-notice');
  if (pool.length === 0) {
    notice.textContent = '目前所選範圍沒有可測驗的縮寫（您已掌握全部縮寫！），請選擇其他範圍。';
    notice.classList.remove('hidden');
    return;
  }

  const selected = shuffle(pool).slice(0, Math.min(aqConfig.count, pool.length));
  const questions = selected.map((item, idx) => {
    let qKind = aqConfig.type;
    if (qKind === 'mixed') {
      const kinds = ['decode', 'reverse', 'cloze'];
      qKind = kinds[idx % 3];
    }

    const sameCat = ABBR_BANK.filter((x) => x.id !== item.id && x.category === item.category);
    const otherCat = ABBR_BANK.filter((x) => x.id !== item.id && x.category !== item.category);
    const distractors = shuffle([...shuffle(sameCat).slice(0, 3), ...shuffle(otherCat)]).slice(0, 3);

    if (qKind === 'decode') {
      const opts = shuffle([item, ...distractors]).map((x) => ({
        id: x.id,
        label: `${x.zh}`,
        sub: x.full
      }));
      return {
        kind: 'decode',
        kindLabel: '縮寫判讀',
        item,
        promptHtml: `<div class="flex flex-wrap items-center gap-3"><span class="font-mono text-2xl sm:text-3xl font-extrabold px-3.5 py-1.5 rounded-xl bg-slate-900 text-white">${escapeHtml(item.abbr)}</span><span class="text-sm sm:text-base font-bold text-slate-700">在病歷中代表什麼意思？</span></div>`,
        options: opts,
        ansIdx: opts.findIndex((o) => o.id === item.id)
      };
    } else if (qKind === 'reverse') {
      const opts = shuffle([item, ...distractors]).map((x) => ({
        id: x.id,
        label: x.abbr,
        sub: x.category
      }));
      return {
        kind: 'reverse',
        kindLabel: '中文反推縮寫',
        item,
        promptHtml: `<div class="space-y-1"><div class="text-xs font-semibold text-slate-400">請選出符合以下臨床意義的英文縮寫：</div><div class="text-xl sm:text-2xl font-extrabold text-teal-700">${escapeHtml(item.zh)}</div><div class="text-xs font-mono text-slate-500">${escapeHtml(item.full)}</div></div>`,
        options: opts,
        ansIdx: opts.findIndex((o) => o.id === item.id)
      };
    } else {
      const opts = shuffle([item, ...distractors]).map((x) => ({
        id: x.id,
        label: x.abbr,
        sub: x.category
      }));
      return {
        kind: 'cloze',
        kindLabel: '病歷語境填空',
        item,
        promptHtml: `<div class="space-y-2"><div class="text-xs font-semibold text-slate-400">請閱讀以下真實護理紀錄，選出最適合填入空格的縮寫：</div><div class="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm sm:text-base text-slate-900 leading-relaxed">${makeClozeSentence(item.example, item.abbr)}</div><div class="text-xs text-slate-500">中文語境：${escapeHtml(item.exampleZh)}</div></div>`,
        options: opts,
        ansIdx: opts.findIndex((o) => o.id === item.id)
      };
    }
  });

  aqState = {
    questions,
    idx: 0,
    correct: 0,
    xpEarned: 0,
    combo: 0,
    maxCombo: 0,
    answered: false,
    missed: []
  };
  setAbbrMode('quiz');
}

function renderAbbrQuizActive() {
  const q = aqState.questions[aqState.idx];
  if (!q) {
    finishAbbrQuiz();
    return;
  }

  const pct = Math.round((aqState.idx / aqState.questions.length) * 100);

  document.getElementById('abbr-quiz-card').innerHTML = `
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">第 ${aqState.idx + 1} / ${aqState.questions.length} 題</span>
          <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">${q.kindLabel}</span>
          ${aqState.combo >= 2 ? `<span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold">🔥 Combo x${aqState.combo}</span>` : ''}
        </div>
        <button type="button" onclick="setAbbrMode('bank')" class="text-xs font-semibold text-slate-400 hover:text-rose-600 cursor-pointer">離開測驗</button>
      </div>
      <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div class="h-full bg-teal-600 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
      </div>
    </div>

    <div class="py-2">${q.promptHtml}</div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      ${q.options
        .map(
          (opt, i) => `
            <button type="button" onclick="submitAbbrQuizAns(${i})" class="aq-opt text-left p-4 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/40 transition cursor-pointer">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-md bg-slate-100 text-slate-500 text-xs font-bold flex items-center justify-center shrink-0">${String.fromCharCode(65 + i)}</span>
                <span class="${q.kind === 'decode' ? 'text-sm font-bold text-slate-900' : 'font-mono text-base font-extrabold text-slate-900'}">${escapeHtml(opt.label)}</span>
              </div>
              <div class="text-[11px] text-slate-400 mt-1 pl-8 truncate">${escapeHtml(opt.sub)}</div>
            </button>
          `
        )
        .join('')}
    </div>

    <div id="aq-feedback" class="hidden rounded-2xl p-4 sm:p-5 space-y-3"></div>
  `;
}

export function submitAbbrQuizAns(pickIdx) {
  if (aqState.answered) return;
  aqState.answered = true;

  const q = aqState.questions[aqState.idx];
  const ok = pickIdx === q.ansIdx;
  const a = q.item;

  appState.totalAnswered += 1;
  if (ok) {
    appState.totalCorrect += 1;
    aqState.correct += 1;
    aqState.combo += 1;
    aqState.maxCombo = Math.max(aqState.maxCombo, aqState.combo);
    aqState.xpEarned += 15;
    awardXP(15, '縮寫測驗答對');
    recordErrorLogAnswer(`abbr-${a.abbr}`, true);
  } else {
    aqState.combo = 0;
    aqState.missed.push(a);
    addErrorLog({
      id: `abbr-${a.abbr}`,
      type: '臨床縮寫',
      refId: a.id,
      title: `${a.abbr} (${a.zh})${a.jciHighRisk ? ' [JCI高風險]' : ''}`,
      detail: `${a.full} — ${a.jciHighRisk ? `${a.jciWarning} ` : ''}${a.tip}`
    });
  }
  recordDailyPracticeProgress();

  document.querySelectorAll('.aq-opt').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.ansIdx)
      btn.classList.add('border-emerald-500', 'bg-emerald-50', 'ring-1', 'ring-emerald-400');
    else if (i === pickIdx && !ok) btn.classList.add('border-rose-400', 'bg-rose-50');
  });

  const jciAlertHtml = a.jciHighRisk
    ? `
      <div class="p-3 rounded-xl bg-rose-100/90 border border-rose-300 text-rose-950 space-y-1">
        <div class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-600 text-white text-[11px] font-extrabold">
          🚨 臨床高風險／JCI 警示
        </div>
        <div class="text-xs leading-relaxed font-medium">${escapeHtml(a.jciWarning)}</div>
      </div>
    `
    : '';

  const fb = document.getElementById('aq-feedback');
  fb.classList.remove('hidden');
  fb.className = `rounded-2xl p-4 sm:p-5 border space-y-3 ${ok ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950' : 'bg-rose-50/80 border-rose-200 text-rose-950'}`;
  fb.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="font-bold text-sm">${ok ? '✓ 答對了！(+15 XP)' : '✕ 答錯了（已自動收入錯題本）'}</div>
      <div class="flex items-center gap-1.5 flex-wrap">
        ${a.jciHighRisk ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-rose-600 text-white">臨床高風險／JCI 警示</span>` : ''}
        <span class="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-white/80">${escapeHtml(a.abbr)} = ${escapeHtml(a.zh)}</span>
      </div>
    </div>
    ${jciAlertHtml}
    <div class="text-xs space-y-1">
      <div><strong>英文全稱：</strong>${escapeHtml(a.full)}</div>
      <div><strong>病歷例句：</strong><span class="font-mono">${escapeHtml(a.example)}</span>（${escapeHtml(a.exampleZh)}）</div>
      <div><strong>實習提醒：</strong>${escapeHtml(a.tip)}</div>
    </div>
    <div class="flex justify-end pt-1">
      <button type="button" onclick="nextAbbrQuizQ()" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer">
        ${aqState.idx + 1 < aqState.questions.length ? '下一題 →' : '查看測驗結算'}
      </button>
    </div>
  `;
}

export function nextAbbrQuizQ() {
  aqState.idx += 1;
  aqState.answered = false;
  if (aqState.idx >= aqState.questions.length) finishAbbrQuiz();
  else {
    renderAbbrQuizActive();
    refreshIcons();
  }
}

function finishAbbrQuiz() {
  appState.abbrQuizzesCompleted += 1;
  checkBadgeUnlocks();
  saveState();
  setAbbrMode('summary');
}

function renderAbbrQuizSummary() {
  const total = aqState.questions.length;
  const acc = total > 0 ? Math.round((aqState.correct / total) * 100) : 0;

  const missedHtml =
    aqState.missed.length === 0
      ? `<div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-emerald-800 text-center">🎉 太厲害了！本次縮寫測驗全數答對，零失誤通關！</div>`
      : `
        <div class="space-y-2.5">
          <div class="text-xs font-bold text-rose-700">本次答錯縮寫速覽（已同步收錄至錯題本）：</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${aqState.missed
              .map(
                (m) => `
                  <div class="p-3.5 rounded-xl bg-rose-50/50 border border-rose-200/70 space-y-1.5">
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                      <div class="flex items-center gap-1.5">
                        <span class="font-mono font-bold text-sm text-slate-900">${escapeHtml(m.abbr)}</span>
                        ${m.jciHighRisk ? `<span class="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold">臨床高風險／JCI 警示</span>` : ''}
                      </div>
                      <span class="text-xs font-bold text-teal-700">${escapeHtml(m.zh)}</span>
                    </div>
                    <div class="text-[11px] text-slate-500">${escapeHtml(m.full)}</div>
                    ${m.jciHighRisk ? `<div class="text-[11px] text-rose-800 font-semibold bg-rose-100/80 p-2 rounded-lg">⚠️ ${escapeHtml(m.jciWarning)}</div>` : ''}
                    <div class="text-[11px] text-slate-600">${escapeHtml(m.tip)}</div>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      `;

  document.getElementById('abbr-summary-card').innerHTML = `
    <div class="text-center space-y-2">
      <div class="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center text-3xl mx-auto">🏁</div>
      <h2 class="text-2xl font-extrabold text-slate-900">縮寫實戰測驗完成！</h2>
      <p class="text-xs sm:text-sm text-slate-500">本次共完成 ${total} 題臨床縮寫挑戰</p>
    </div>

    <div class="grid grid-cols-3 gap-3 text-center">
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
        <div class="text-2xl font-extrabold text-teal-700">${acc}%</div>
        <div class="text-xs text-slate-500 mt-0.5">答題正確率</div>
      </div>
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
        <div class="text-2xl font-extrabold text-indigo-600">+${aqState.xpEarned}</div>
        <div class="text-xs text-slate-500 mt-0.5">獲得經驗 XP</div>
      </div>
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
        <div class="text-2xl font-extrabold text-amber-600">x${aqState.maxCombo}</div>
        <div class="text-xs text-slate-500 mt-0.5">最高連擊</div>
      </div>
    </div>

    ${missedHtml}

    <div class="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
      <button type="button" onclick="openAbbrQuizSetup()" class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold transition cursor-pointer">
        再測一次
      </button>
      <button type="button" onclick="setAbbrMode('bank')" class="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold transition cursor-pointer">
        返回縮寫單字庫
      </button>
    </div>
  `;
}

// -------------------------------------------------------------------------
// 互動式病歷解密 (Interactive EHR — 內科 / 外科 / 急重症 / 兒科)
// -------------------------------------------------------------------------
function getEhrTokenizer() {
  if (cachedEhrTokenizer) return cachedEhrTokenizer;

  const tokenMap = new Map();
  ABBR_BANK.forEach((item) => {
    tokenMap.set(item.abbr, item);
    if (item.abbr.includes(' / ')) {
      item.abbr.split(' / ').forEach((part) => {
        const clean = part.trim();
        if (clean && !tokenMap.has(clean)) {
          tokenMap.set(clean, item);
        }
      });
    }
  });

  const sortedTokens = Array.from(tokenMap.keys()).sort((a, b) => b.length - a.length);
  const alternation = sortedTokens.map(escapeRegExp).join('|');
  const regex = new RegExp(`(?<![A-Za-z0-9/])(${alternation})(?![A-Za-z0-9/])`, 'g');

  cachedEhrTokenizer = { tokenMap, regex };
  return cachedEhrTokenizer;
}

function renderInteractiveEhrParagraph(rawText) {
  const { tokenMap, regex } = getEhrTokenizer();
  const text = String(rawText || '');
  regex.lastIndex = 0;

  let resultHtml = '';
  let lastIdx = 0;
  const matchedAbbrIds = new Set();

  let match;
  while ((match = regex.exec(text)) !== null) {
    const start = match.index;
    const token = match[0];
    if (start > lastIdx) {
      resultHtml += escapeHtml(text.slice(lastIdx, start)).replace(/\n/g, '<br/>');
    }

    const item = tokenMap.get(token);
    if (item) {
      matchedAbbrIds.add(item.id);
      const isJci = Boolean(item.jciHighRisk);
      const pillCls = isJci
        ? 'bg-rose-100 hover:bg-rose-200 text-rose-800 border-rose-300 ring-1 ring-rose-200/70'
        : 'bg-teal-50 hover:bg-teal-100 text-teal-800 border-teal-300';
      const safeTokenAttr = token.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      resultHtml += `<button type="button" onclick="openEhrAbbrModal('${item.id}', '${safeTokenAttr}')" class="ehr-abbr-tag inline-flex items-center gap-0.5 px-1.5 py-0.5 mx-0.5 my-0.5 rounded-md border font-mono text-xs sm:text-[13px] font-extrabold ${pillCls} transition cursor-pointer align-baseline" title="點擊查看 ${escapeHtml(item.abbr)} 完整拼寫與中文解釋">${isJci ? '🚨 ' : ''}${escapeHtml(token)}</button>`;
    } else {
      resultHtml += escapeHtml(token);
    }

    lastIdx = start + token.length;
  }

  if (lastIdx < text.length) {
    resultHtml += escapeHtml(text.slice(lastIdx)).replace(/\n/g, '<br/>');
  }

  return { html: resultHtml, count: matchedAbbrIds.size };
}

function getOrCreateEhrQuizSession(caseObj) {
  if (!ehrQuizSessions[caseObj.id]) {
    const preparedQuestions = caseObj.questions.map((q) => {
      const taggedOpts = q.options.map((optText, idx) => ({
        text: optText,
        isCorrect: idx === q.ans
      }));
      const shuffled = shuffle(taggedOpts);
      return {
        ...q,
        shuffledOptions: shuffled.map((x) => x.text),
        ansIdx: shuffled.findIndex((x) => x.isCorrect)
      };
    });
    ehrQuizSessions[caseObj.id] = {
      questions: preparedQuestions,
      answers: {}
    };
  }
  return ehrQuizSessions[caseObj.id];
}

export function selectEhrCase(caseId) {
  const allCases = getAllEhrCases();
  if (allCases.some((c) => c.id === caseId)) {
    stopSpeech();
    ehrSpeakingKey = null;
    activeEhrId = caseId;
    renderEhrView();
    refreshIcons();
  }
}

export function toggleEhrTranslation() {
  showEhrZh = !showEhrZh;
  renderEhrView();
  refreshIcons();
}

export function openEhrAbbrModal(abbrId, matchedToken = '') {
  const item = ABBR_BANK.find((a) => a.id === abbrId);
  if (!item) return;

  const cleanSpeak = item.full.replace(/\(.*?\)/g, '').trim();
  const isM = appState.masteredAbbrIds.includes(item.id);

  openModal(`
    <div class="space-y-4">
      <div class="flex items-start justify-between gap-3">
        <div class="space-y-1.5">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-mono text-xl font-extrabold px-3 py-1 rounded-xl ${item.jciHighRisk ? 'bg-rose-700 text-white' : 'bg-slate-900 text-white'}">${escapeHtml(item.abbr)}</span>
            ${matchedToken && matchedToken !== item.abbr ? `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono text-xs font-bold">病歷標記：${escapeHtml(matchedToken)}</span>` : ''}
            <span class="px-2.5 py-0.5 rounded-md bg-teal-50 text-teal-700 text-xs font-bold">${escapeHtml(item.category)}</span>
            ${item.jciHighRisk ? `<span class="px-2.5 py-0.5 rounded-md bg-rose-100 text-rose-700 border border-rose-200 text-xs font-extrabold">🚨 臨床高風險／JCI 警示</span>` : ''}
          </div>
          <div class="text-sm font-mono font-semibold text-slate-600">${escapeHtml(item.full)}</div>
          <div class="text-lg font-extrabold text-teal-700">${escapeHtml(item.zh)}</div>
        </div>
        <button type="button" onclick="${makeSpeakCall(cleanSpeak, 0.92)}"
          class="px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-700 text-xs font-bold flex items-center gap-1.5 shrink-0 transition cursor-pointer">
          <i data-lucide="volume-2" class="w-4 h-4"></i> 朗讀全稱
        </button>
      </div>

      ${
        item.jciHighRisk
          ? `
            <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-1">
              <div class="text-xs font-extrabold text-rose-700">⚠️ 臨床高風險／JCI 誤讀風險說明</div>
              <p class="text-xs text-rose-900 leading-relaxed">${escapeHtml(item.jciWarning)}</p>
            </div>
          `
          : ''
      }

      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
        <div class="text-[11px] font-bold text-slate-400">標準病歷例句</div>
        <div class="font-mono text-xs sm:text-sm text-slate-900 leading-relaxed">${highlightAbbrInText(item.example, item.abbr)}</div>
        <div class="text-xs text-slate-500">${escapeHtml(item.exampleZh)}</div>
      </div>

      <div class="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/70 text-xs text-slate-700 leading-relaxed">
        <strong class="text-amber-900">🩺 臨床實習重點：</strong>${escapeHtml(item.tip)}
      </div>

      <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <span class="text-xs font-semibold ${isM ? 'text-emerald-700' : 'text-slate-400'}">
          ${isM ? '✓ 您已將此縮寫標記為已掌握' : '提示：可於臨床縮寫庫標記掌握進度'}
        </span>
        <button type="button" onclick="closeModal()" class="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer">
          關閉視窗
        </button>
      </div>
    </div>
  `);
}

export function submitEhrQuizAns(caseId, qIdx, optIdx) {
  const caseObj = getAllEhrCases().find((c) => c.id === caseId);
  if (!caseObj) return;

  const session = getOrCreateEhrQuizSession(caseObj);
  const q = session.questions[qIdx];
  if (!q || session.answers[qIdx]) return;

  const ok = optIdx === q.ansIdx;
  session.answers[qIdx] = { pickIdx: optIdx, ok };

  appState.totalAnswered += 1;
  if (ok) {
    appState.totalCorrect += 1;
    awardXP(15, '病歷解密答對');
    recordErrorLogAnswer(q.id, true);
  } else {
    addErrorLog({
      id: q.id,
      type: '病歷解密',
      title: q.errTitle || `${caseObj.dept}病歷解密：${caseObj.title}`,
      detail: q.exp
    });
  }

  recordDailyPracticeProgress();
  checkBadgeUnlocks();
  saveState();
  renderEhrView();
  refreshIcons();
}

export function resetEhrCaseQuiz(caseId) {
  delete ehrQuizSessions[caseId];
  renderEhrView();
  refreshIcons();
}

function renderEhrView() {
  const container = document.getElementById('clinical-panel-ehr');
  if (!container) return;

  const allCases = getAllEhrCases();
  const countBadge = document.getElementById('csub-ehr-count');
  if (countBadge) countBadge.textContent = String(allCases.length);

  const currentCase = allCases.find((c) => c.id === activeEhrId) || allCases[0];
  if (!currentCase) return;
  activeEhrId = currentCase.id;
  const session = getOrCreateEhrQuizSession(currentCase);

  const answeredEntries = Object.values(session.answers);
  const answeredCount = answeredEntries.length;
  const correctCount = answeredEntries.filter((x) => x.ok).length;
  const earnedCaseXp = correctCount * 15;

  const selectorHtml = allCases
    .map((c) => {
      const cSess = ehrQuizSessions[c.id];
      const cDone = cSess && Object.keys(cSess.answers).length === (c.questions || []).length;
      const isActive = c.id === currentCase.id;

      return `
      <button type="button" onclick="selectEhrCase('${c.id}')"
        class="text-left p-4 rounded-2xl border transition cursor-pointer ${
          isActive
            ? 'bg-teal-50/70 border-teal-500 ring-1 ring-teal-500/20'
            : 'bg-white border-slate-200/80 hover:border-slate-300'
        }">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-md border text-[11px] font-bold ${c.badgeColor || 'bg-teal-50 text-teal-700 border-teal-200'}">${escapeHtml(c.dept)}</span>
            ${!c.isBuiltin ? '<span class="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold">教師案例</span>' : ''}
          </div>
          ${
            cDone
              ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">✓ 已作答</span>'
              : `<span class="text-[10px] font-semibold text-slate-400">${(c.questions || []).length} 題情境題</span>`
          }
        </div>
        <div class="font-bold text-sm text-slate-900 mt-2 line-clamp-1">${escapeHtml(c.title)}</div>
        <div class="text-[11px] font-mono text-slate-400 mt-0.5 truncate">${escapeHtml(c.patientInfo)}</div>
      </button>
    `;
    })
    .join('');

  let totalTagHits = 0;
  const sectionsHtml = currentCase.sections
    .map((sec, secIdx) => {
      const sentences = splitIntoSentences(sec.en);
      const isPlayingThis = ehrSpeakingKey === `sec-${secIdx}`;

      const renderedSentencesHtml = sentences
        .map((sent, sIdx) => {
          const rendered = renderInteractiveEhrParagraph(sent);
          totalTagHits += rendered.count;
          const sentId = `ehr-sent-${secIdx}-${sIdx}`;
          const activeCls = ehrActiveSentenceId === sentId ? ' ehr-sentence-active' : '';
          return `<span id="${sentId}" class="ehr-sentence-span${activeCls}">${rendered.html}</span> `;
        })
        .join('');

      return `
        <div class="p-4 sm:p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/70">
            <h3 class="text-xs sm:text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
              <i data-lucide="file-text" class="w-4 h-4 text-teal-600"></i>
              <span>${escapeHtml(sec.heading)}</span>
            </h3>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" onclick="speakEhrSection('${currentCase.id}', ${secIdx}, 0.95)"
                class="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer">
                <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> 逐句朗讀 1.0x
              </button>
              <button type="button" onclick="speakEhrSection('${currentCase.id}', ${secIdx}, 0.65)"
                class="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-[11px] font-bold text-amber-700 flex items-center gap-1 transition cursor-pointer">
                <i data-lucide="gauge" class="w-3.5 h-3.5"></i> 慢速 0.65x
              </button>
              ${
                isPlayingThis
                  ? `<button type="button" onclick="stopEhrReading()" class="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"><i data-lucide="square" class="w-3 h-3"></i> 停止</button>`
                  : ''
              }
            </div>
          </div>
          <div class="font-mono text-xs sm:text-sm text-slate-900 leading-8">
            ${renderedSentencesHtml}
          </div>
          ${
            showEhrZh
              ? `
                <div class="p-3.5 rounded-xl bg-white border border-teal-100 text-xs text-slate-600 leading-relaxed">
                  <div class="text-[11px] font-bold text-teal-700 mb-1">中文臨床對照翻譯：</div>
                  <div>${escapeHtml(sec.zh).replace(/\n/g, '<br/>')}</div>
                </div>
              `
              : ''
          }
        </div>
      `;
    })
    .join('');

  // 對病人／家屬的白話衛教版區塊（支援逐句高亮朗讀）
  let plainEducationHtml = '';
  if (currentCase.plainEducation && currentCase.plainEducation.en) {
    const plainSentences = splitIntoSentences(currentCase.plainEducation.en);
    const isPlayingPlain = ehrSpeakingKey === 'plain';
    const plainBody = plainSentences
      .map((s, sIdx) => {
        const sentId = `ehr-plain-sent-${sIdx}`;
        const activeCls = ehrActiveSentenceId === sentId ? ' ehr-sentence-active' : '';
        return `<span id="${sentId}" class="ehr-sentence-span${activeCls}">${escapeHtml(s)}</span> `;
      })
      .join('');

    plainEducationHtml = `
      <div class="p-4 sm:p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-amber-200/60">
          <div class="space-y-0.5">
            <h3 class="text-xs sm:text-sm font-extrabold text-amber-950">${escapeHtml(currentCase.plainEducation.heading || '💬 給病人／家屬的白話衛教版')}</h3>
            <p class="text-[11px] text-amber-800/80">臨床溝通對照：面對病人與照顧者時，將上方專業病歷轉譯為溫暖易懂的白話英語</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="speakEhrPlainEducation('${currentCase.id}', 0.92)"
              class="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer">
              <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> 朗讀衛教 1.0x
            </button>
            <button type="button" onclick="speakEhrPlainEducation('${currentCase.id}', 0.68)"
              class="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-100 border border-amber-200 text-[11px] font-bold text-amber-800 transition cursor-pointer">
              慢速 0.68x
            </button>
            ${
              isPlayingPlain
                ? `<button type="button" onclick="stopEhrReading()" class="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer">⏹ 停止</button>`
                : ''
            }
          </div>
        </div>
        <p class="text-xs sm:text-sm text-slate-800 leading-7 font-medium">${plainBody}</p>
        ${
          currentCase.plainEducation.zh
            ? `<p class="text-xs text-slate-600 bg-white/80 rounded-xl p-3 border border-amber-100 leading-relaxed">${escapeHtml(currentCase.plainEducation.zh)}</p>`
            : ''
        }
      </div>
    `;
  }

  const questionsHtml = session.questions
    .map((q, qIdx) => {
      const ansRecord = session.answers[qIdx];
      const isAnswered = Boolean(ansRecord);

      return `
        <div class="p-4 sm:p-5 rounded-2xl bg-slate-50/60 border border-slate-200/80 space-y-3.5">
          <div class="flex items-start justify-between gap-2">
            <div class="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
              <span class="inline-flex items-center justify-center px-2 py-0.5 mr-1.5 rounded-md bg-slate-900 text-white text-[11px] font-extrabold">Q${qIdx + 1}</span>
              ${escapeHtml(q.prompt)}
            </div>
            <span class="shrink-0 text-[11px] font-bold ${isAnswered ? (ansRecord.ok ? 'text-emerald-700' : 'text-rose-600') : 'text-teal-700'}">
              ${isAnswered ? (ansRecord.ok ? '+15 XP' : '已收錄錯題本') : '+15 XP'}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            ${q.shuffledOptions
              .map((optText, optIdx) => {
                let optStyle =
                  'bg-white border-slate-200 hover:border-teal-500 hover:bg-teal-50/40 text-slate-800';
                if (isAnswered) {
                  if (optIdx === q.ansIdx) {
                    optStyle =
                      'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-400';
                  } else if (optIdx === ansRecord.pickIdx && !ansRecord.ok) {
                    optStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                  } else {
                    optStyle = 'bg-white/70 border-slate-200 text-slate-400 opacity-75';
                  }
                }

                return `
                  <button type="button"
                    ${isAnswered ? 'disabled' : `onclick="submitEhrQuizAns('${currentCase.id}', ${qIdx}, ${optIdx})"`}
                    class="text-left p-3.5 rounded-xl border text-xs sm:text-sm transition flex items-start gap-2.5 ${isAnswered ? 'cursor-default' : 'cursor-pointer'} ${optStyle}">
                    <span class="w-5 h-5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">${String.fromCharCode(65 + optIdx)}</span>
                    <span class="leading-relaxed font-medium">${escapeHtml(optText)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          ${
            isAnswered
              ? `
                <div class="p-3.5 rounded-xl border text-xs leading-relaxed ${
                  ansRecord.ok
                    ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50/90 border-rose-200 text-rose-950'
                }">
                  <div class="font-bold mb-1">
                    ${ansRecord.ok ? '✓ 判讀正確！（已獲得 +15 XP）' : '✕ 判讀有誤（本題已自動收錄至錯題本）'}
                  </div>
                  <div>${escapeHtml(q.exp)}</div>
                </div>
              `
              : ''
          }
        </div>
      `;
    })
    .join('');

  container.innerHTML = `
    <!-- Specialty Case Selector -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      ${selectorHtml}
    </div>

    <!-- Interactive EHR Document Viewer -->
    <div class="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
      <div class="bg-slate-900 text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="space-y-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 border border-teal-400/30 text-teal-200 text-[11px] font-bold">${escapeHtml(currentCase.dept)}模擬病歷</span>
            <span class="text-xs font-mono text-slate-300">${escapeHtml(currentCase.patientInfo)}</span>
          </div>
          <h2 class="text-base sm:text-lg font-extrabold tracking-tight">${escapeHtml(currentCase.title)}</h2>
          <p class="text-[11px] font-mono text-slate-400">${escapeHtml(currentCase.subtitle)}</p>
        </div>
        <button type="button" onclick="toggleEhrTranslation()"
          class="px-3.5 py-2 rounded-xl text-xs font-bold border transition self-start sm:self-center shrink-0 cursor-pointer ${
            showEhrZh
              ? 'bg-teal-500 border-teal-400 text-white'
              : 'bg-white/10 hover:bg-white/20 border-white/15 text-slate-100'
          }">
          ${showEhrZh ? '隱藏中文翻譯' : '顯示中文對照'}
        </button>
      </div>

      <div class="p-4 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-teal-50/70 border border-teal-100 text-xs text-teal-900">
          <div class="flex items-center gap-2 font-semibold">
            <span>💡 點擊病歷中的</span>
            <span class="px-1.5 py-0.5 rounded bg-teal-100 border border-teal-300 font-mono font-bold text-teal-800">高亮縮寫標籤</span>
            <span>或</span>
            <span class="px-1.5 py-0.5 rounded bg-rose-100 border border-rose-300 font-mono font-bold text-rose-800">🚨 JCI 高風險縮寫</span>
            <span>可即時彈出完整英文拼寫與中文解釋！</span>
          </div>
          <span class="text-[11px] font-bold text-teal-700">本篇偵測 ${totalTagHits} 處縮寫標籤</span>
        </div>

        <div class="space-y-4">
          ${sectionsHtml}
          ${plainEducationHtml}
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-400">
          <span>資料來源：${escapeHtml(currentCase.source || 'AI 模擬編寫 · 待教師複核')}</span>
          <span>授權狀態：${escapeHtml(currentCase.copyrightStatus || '教學模擬（無個資）')}</span>
        </div>
      </div>
    </div>

    <!-- Clinical Situational Questions -->
    <div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <h3 class="text-base font-extrabold text-slate-900">臨床情境判讀測驗（每題答對 +15 XP，答錯自動收錄錯題本）</h3>
          <p class="text-xs text-slate-500 mt-0.5">作答進度：${answeredCount} / ${session.questions.length} 題 · 本篇已獲 +${earnedCaseXp} XP</p>
        </div>
        ${
          answeredCount > 0
            ? `<button type="button" onclick="resetEhrCaseQuiz('${currentCase.id}')" class="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-600 self-start sm:self-center transition cursor-pointer">重新演練本篇題組</button>`
            : ''
        }
      </div>

      <div class="space-y-4">
        ${questionsHtml}
      </div>
    </div>
  `;
}

// -------------------------------------------------------------------------
// 臨床對話角色扮演 (Clinical Roleplay — 4 回合 + 選項跟讀發音按鈕)
// -------------------------------------------------------------------------
let activeRpId = 'rp-triage';
let rpStep = 0;
let rpLog = [];

function renderRoleplayView() {
  document.getElementById('rp-scenario-selector').innerHTML = ROLEPLAY_SCENARIOS.map((s) => {
    const done = appState.completedRoleplays.includes(s.id);
    return `
      <button type="button" onclick="selectRoleplay('${s.id}')"
        class="text-left p-4 rounded-2xl border transition cursor-pointer ${
          s.id === activeRpId
            ? 'bg-teal-50/70 border-teal-500'
            : 'bg-white border-slate-200/80 hover:border-slate-300'
        }">
        <div class="flex items-center justify-between gap-1">
          <span class="text-[11px] font-semibold text-teal-700">${escapeHtml(s.tag)}</span>
          ${done ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">✓ 已完成</span>' : ''}
        </div>
        <div class="font-bold text-sm text-slate-900 mt-1">${escapeHtml(s.title)}</div>
        <div class="text-xs text-slate-500 mt-0.5 truncate">${escapeHtml(s.patient)}</div>
      </button>
    `;
  }).join('');

  const sc = ROLEPLAY_SCENARIOS.find((x) => x.id === activeRpId) || ROLEPLAY_SCENARIOS[0];
  const step = sc.turns[rpStep];

  document.getElementById('rp-header').innerHTML = `
    <div>
      <div class="text-sm font-bold">${escapeHtml(sc.patient)}</div>
      <div class="text-[11px] text-slate-300">${escapeHtml(sc.title)}</div>
    </div>
    ${
      step
        ? `<button type="button" onclick="${makeSpeakCall(step.ptEn, 0.92)}" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1 shrink-0 cursor-pointer"><i data-lucide="volume-2" class="w-3.5 h-3.5"></i> 聽病人語音</button>`
        : ''
    }
  `;
  document.getElementById('rp-turn-pill').textContent = step
    ? `回合 ${rpStep + 1} / ${sc.turns.length}`
    : `已完成 ${sc.turns.length} / ${sc.turns.length} 回合`;

  let chatHtml = rpLog
    .map(
      (h) => `
        <div class="space-y-2.5">
          <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-3.5 max-w-[88%]">
            <div class="flex items-start justify-between gap-2">
              <div class="text-xs sm:text-sm text-slate-800">${escapeHtml(h.ptEn)}</div>
              <button type="button" onclick="${makeSpeakCall(h.ptEn, 0.92)}" class="w-6 h-6 rounded-md bg-slate-50 hover:bg-teal-50 text-slate-400 hover:text-teal-700 flex items-center justify-center shrink-0 cursor-pointer" title="朗讀病人語句">
                <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
            <div class="text-[11px] text-slate-400 mt-1">${escapeHtml(h.ptZh)}</div>
          </div>
          <div class="flex justify-end">
            <div class="bg-teal-600 text-white rounded-2xl rounded-tr-none p-3.5 max-w-[88%] text-xs sm:text-sm flex items-start gap-2">
              <span class="flex-1">${escapeHtml(h.rnEn)}</span>
              <button type="button" onclick="${makeSpeakCall(h.rnEn, 0.92)}" class="w-6 h-6 rounded-md bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer" title="跟讀此句護理應對">
                <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
        </div>
      `
    )
    .join('');

  if (step) {
    chatHtml += `
      <div class="bg-white border-2 border-teal-200 rounded-2xl rounded-tl-none p-3.5 max-w-[90%]">
        <div class="text-xs sm:text-sm font-medium text-slate-900">${escapeHtml(step.ptEn)}</div>
        <div class="text-[11px] text-slate-500 mt-1">${escapeHtml(step.ptZh)}</div>
      </div>
    `;
  } else {
    chatHtml += `<div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center text-xs font-bold text-emerald-800">🎉 本情境 ${sc.turns.length} 回合對話演練完成！（首次完成 +20 XP／複習 +10 XP）</div>`;
  }
  const msgEl = document.getElementById('rp-messages');
  msgEl.innerHTML = chatHtml;
  msgEl.scrollTop = msgEl.scrollHeight;

  document.getElementById('rp-options').innerHTML = step
    ? step.options
        .map(
          (o, i) => `
            <div class="flex items-stretch gap-2">
              <button type="button" onclick="pickRoleplayOption(${i})" class="rp-opt-select flex-1 text-left p-3 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/40 text-xs sm:text-sm text-slate-800 transition cursor-pointer">
                <span class="font-bold text-teal-700 mr-1">${i + 1}.</span>"${escapeHtml(o.text)}"
              </button>
              <button type="button" onclick="${makeSpeakCall(o.text, 0.92)}"
                class="rp-opt-speak px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-teal-50 hover:border-teal-300 text-slate-600 hover:text-teal-700 flex items-center justify-center gap-1 text-xs font-bold shrink-0 transition cursor-pointer"
                title="朗讀此英文護理應對選項（跟讀練習）">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
                <span class="hidden sm:inline">發音</span>
              </button>
            </div>
          `
        )
        .join('')
    : `<button type="button" onclick="resetRoleplay()" class="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition cursor-pointer">再次演練</button>`;
}

export function selectRoleplay(id) {
  activeRpId = id;
  rpStep = 0;
  rpLog = [];
  document.getElementById('rp-acc-val').textContent = '--';
  document.getElementById('rp-emp-val').textContent = '--';
  document.getElementById('rp-feedback').className =
    'p-4 rounded-xl bg-slate-50 border border-slate-200/70 text-xs sm:text-sm text-slate-600 leading-relaxed';
  document.getElementById('rp-feedback').textContent =
    '選擇左側英文護理應對句型（可先點擊右側發音按鈕跟讀練習），系統將即時評估臨床安全與同理心，完成整個情境可獲得 +20 XP。';
  renderRoleplayView();
  refreshIcons();
}

export function resetRoleplay() {
  selectRoleplay(activeRpId);
}

export function pickRoleplayOption(idx) {
  const sc = ROLEPLAY_SCENARIOS.find((x) => x.id === activeRpId);
  if (!sc || !sc.turns[rpStep]) return;
  const step = sc.turns[rpStep];
  const o = step.options[idx];
  if (!o) return;

  appState.totalAnswered += 1;
  if (o.good) {
    appState.totalCorrect += 1;
    recordErrorLogAnswer(`rp-${sc.id}-${rpStep}`, true);
  } else {
    addErrorLog({ id: `rp-${sc.id}-${rpStep}`, type: '臨床溝通', title: sc.title, detail: o.fb });
  }

  recordDailyPracticeProgress();

  document.getElementById('rp-acc-val').textContent = `${o.acc}%`;
  document.getElementById('rp-emp-val').textContent = `${o.emp}%`;
  const fb = document.getElementById('rp-feedback');
  fb.className = `p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${o.good ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`;
  fb.textContent = o.fb;

  rpLog.push({ ptEn: step.ptEn, ptZh: step.ptZh, rnEn: o.text });
  rpStep += 1;

  if (rpStep >= sc.turns.length) {
    const firstTime = !appState.completedRoleplays.includes(sc.id);
    if (firstTime) {
      appState.completedRoleplays.push(sc.id);
      awardXP(20, `首次完成「${sc.title}」對話演練`);
    } else {
      awardXP(10, `複習完成「${sc.title}」對話演練`);
    }
    checkBadgeUnlocks();
    saveState();
  } else {
    saveState();
  }
  renderRoleplayView();
  refreshIcons();
}

export function resetClinicalModuleState() {
  abbrMode = 'bank';
  activeRpId = 'rp-triage';
  rpStep = 0;
  rpLog = [];
  activeEhrId = EHR_CASES[0]?.id || 'ehr-im';
  showEhrZh = false;
  ehrQuizSessions = {};
}
