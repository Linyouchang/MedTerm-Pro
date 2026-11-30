// =========================================================================
// 功能模組 3：臨床縮寫與對話 (縮寫庫 + 縮寫實戰測驗 + 角色扮演演練)
// =========================================================================

import { ABBR_BANK, ABBR_CATEGORIES, ROLEPLAY_SCENARIOS } from '../data/clinicalData.js';
import {
  appState,
  saveState,
  saveLocalUIState,
  awardXP,
  deductXP,
  checkBadgeUnlocks,
  recordDailyPracticeProgress,
  addErrorLog,
  requestTabSwitch
} from '../state.js';
import { shuffle, escapeRegExp, refreshIcons } from '../utils.js';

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

export function switchClinicalSub(sub) {
  appState.clinicalSub = sub;
  saveLocalUIState();
  renderClinicalModule();
}

export function jumpToClinicalAbbr() {
  appState.clinicalSub = 'abbr';
  abbrMode = 'bank';
  requestTabSwitch('clinical');
}

export function renderClinicalModule() {
  const isAbbr = appState.clinicalSub !== 'roleplay';
  document.getElementById('clinical-panel-abbr').classList.toggle('hidden', !isAbbr);
  document.getElementById('clinical-panel-roleplay').classList.toggle('hidden', isAbbr);

  document.getElementById('csub-abbr').className = isAbbr
    ? 'px-4 py-2 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-2xs transition cursor-pointer'
    : 'px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer';
  document.getElementById('csub-roleplay').className = !isAbbr
    ? 'px-4 py-2 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-2xs transition cursor-pointer'
    : 'px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer';

  if (isAbbr) renderAbbrSubTab();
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
    document.getElementById(`abbr-view-${m}`).classList.toggle('hidden', abbrMode !== m);
  });

  if (abbrMode === 'bank') renderAbbrBankView();
  if (abbrMode === 'setup') renderAbbrQuizSetup();
  if (abbrMode === 'quiz') renderAbbrQuizActive();
  if (abbrMode === 'summary') renderAbbrQuizSummary();
}

// -------------------------------------------------------------------------
// 臨床縮寫庫瀏覽
// -------------------------------------------------------------------------
function renderAbbrBankView() {
  const mCount = appState.masteredAbbrIds.length;
  const pct = Math.round((mCount / ABBR_BANK.length) * 100);
  document.getElementById('abbr-mastered-pill').textContent = `已掌握 ${mCount} / ${ABBR_BANK.length}`;
  document.getElementById('abbr-mastered-bar').style.width = `${pct}%`;

  document.getElementById('abbr-category-chips').innerHTML = ABBR_CATEGORIES.map((cat) => {
    const active = appState.abbrCategoryFilter === cat;
    let label = cat;
    if (cat === '全部') label = `全部 (${ABBR_BANK.length})`;
    else if (cat === '未掌握') label = `未掌握 (${ABBR_BANK.length - mCount})`;
    else {
      const catCount = ABBR_BANK.filter((x) => x.category === cat).length;
      label = `${cat} (${catCount})`;
    }
    return `
      <button onclick="setAbbrCategory('${cat}')"
        class="px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
          active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
        }">${label}</button>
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
  return sentence.replace(
    re,
    '<span class="px-1 py-0.5 rounded bg-indigo-100 text-indigo-800 font-bold">$1</span>'
  );
}

function makeClozeSentence(sentence, abbr) {
  const re = buildAbbrRegex(abbr);
  return sentence.replace(
    re,
    '<span class="inline-block px-2.5 py-0.5 mx-0.5 rounded-md bg-amber-100 border border-amber-300 text-amber-900 font-bold">____</span>'
  );
}

export function renderAbbrGrid() {
  const q = (document.getElementById('abbr-search')?.value || '').trim().toLowerCase();
  const cat = appState.abbrCategoryFilter;

  const filtered = ABBR_BANK.filter((a) => {
    const isM = appState.masteredAbbrIds.includes(a.id);
    const matchCat =
      cat === '全部' ? true : cat === '未掌握' ? !isM : a.category === cat;
    const matchQuery =
      !q ||
      a.abbr.toLowerCase().includes(q) ||
      a.full.toLowerCase().includes(q) ||
      a.zh.includes(q) ||
      a.example.toLowerCase().includes(q);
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
      const cleanSpeak = a.full.replace(/\(.*?\)/g, '').trim().replace(/'/g, "\\'");

      return `
        <div class="bg-white rounded-2xl border ${isM ? 'border-emerald-200/90' : 'border-slate-200/80'} p-4 flex flex-col justify-between gap-3.5 hover:border-teal-300 transition">
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-mono text-base font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-white tracking-tight">${a.abbr}</span>
                <span class="px-2 py-0.5 rounded-md text-[11px] font-semibold ${catColor}">${a.category}</span>
              </div>
              <button onclick="speakUS('${cleanSpeak}', 0.92)"
                class="w-8 h-8 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-600 hover:text-teal-700 flex items-center justify-center shrink-0 transition cursor-pointer" title="朗讀英文全稱">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
              </button>
            </div>

            <div>
              <div class="text-xs font-semibold text-slate-500 leading-snug">${a.full}</div>
              <div class="text-base font-bold text-teal-700 mt-0.5">${a.zh}</div>
            </div>

            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
              <div class="font-mono text-xs text-slate-800 leading-relaxed">${highlightAbbrInText(a.example, a.abbr)}</div>
              <div class="text-[11px] text-slate-500">${a.exampleZh}</div>
            </div>

            <div class="text-[11px] text-slate-600 leading-relaxed flex items-start gap-1.5">
              <span class="text-amber-500 shrink-0 mt-0.5">●</span>
              <span>${a.tip}</span>
            </div>
          </div>

          <div class="pt-2.5 border-t border-slate-100 flex items-center justify-between">
            <button onclick="toggleMasteredAbbr('${a.id}')"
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
  const categoryScopes = ABBR_CATEGORIES.filter((c) => c !== '全部' && c !== '未掌握').map(
    (cat) => ({
      id: cat,
      label: `${cat} (${ABBR_BANK.filter((x) => x.category === cat).length})`
    })
  );
  const scopes = [
    { id: '全部', label: `全部縮寫 (${ABBR_BANK.length})` },
    ...categoryScopes,
    { id: '未掌握', label: `僅測驗未掌握 (${unmasteredCount})` }
  ];
  document.getElementById('aq-scope-options').innerHTML = scopes
    .map(
      (s) => `
        <button onclick="setAqConfig('scope', '${s.id}')"
          class="p-3 rounded-xl border text-xs font-bold text-left transition cursor-pointer ${
            aqConfig.scope === s.id
              ? 'bg-teal-50 border-teal-600 text-teal-800'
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
        <button onclick="setAqConfig('type', '${t.id}')"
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
        <button onclick="setAqConfig('count', ${n})"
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
  const pool = ABBR_BANK.filter((a) => {
    if (aqConfig.scope === '全部') return true;
    if (aqConfig.scope === '未掌握') return !appState.masteredAbbrIds.includes(a.id);
    return a.category === aqConfig.scope;
  });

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
        promptHtml: `<div class="flex items-center gap-3"><span class="font-mono text-2xl sm:text-3xl font-extrabold px-3.5 py-1.5 rounded-xl bg-slate-900 text-white">${item.abbr}</span><span class="text-sm sm:text-base font-bold text-slate-700">在病歷中代表什麼意思？</span></div>`,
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
        promptHtml: `<div class="space-y-1"><div class="text-xs font-semibold text-slate-400">請選出符合以下臨床意義的英文縮寫：</div><div class="text-xl sm:text-2xl font-extrabold text-teal-700">${item.zh}</div><div class="text-xs font-mono text-slate-500">${item.full}</div></div>`,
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
        promptHtml: `<div class="space-y-2"><div class="text-xs font-semibold text-slate-400">請閱讀以下真實護理紀錄，選出最適合填入空格的縮寫：</div><div class="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm sm:text-base text-slate-900 leading-relaxed">${makeClozeSentence(item.example, item.abbr)}</div><div class="text-xs text-slate-500">中文語境：${item.exampleZh}</div></div>`,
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
        <button onclick="setAbbrMode('bank')" class="text-xs font-semibold text-slate-400 hover:text-rose-600 cursor-pointer">離開測驗</button>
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
            <button onclick="submitAbbrQuizAns(${i})" class="aq-opt text-left p-4 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/40 transition cursor-pointer">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-md bg-slate-100 text-slate-500 text-xs font-bold flex items-center justify-center shrink-0">${String.fromCharCode(65 + i)}</span>
                <span class="${q.kind === 'decode' ? 'text-sm font-bold text-slate-900' : 'font-mono text-base font-extrabold text-slate-900'}">${opt.label}</span>
              </div>
              <div class="text-[11px] text-slate-400 mt-1 pl-8 truncate">${opt.sub}</div>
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
  } else {
    aqState.combo = 0;
    aqState.missed.push(a);
    addErrorLog({
      id: `abbr-${a.abbr}`,
      type: '臨床縮寫',
      refId: a.id,
      title: `${a.abbr} (${a.zh})`,
      detail: `${a.full} — ${a.tip}`
    });
  }
  recordDailyPracticeProgress();

  document.querySelectorAll('.aq-opt').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.ansIdx)
      btn.classList.add('border-emerald-500', 'bg-emerald-50', 'ring-1', 'ring-emerald-400');
    else if (i === pickIdx && !ok) btn.classList.add('border-rose-400', 'bg-rose-50');
  });

  const fb = document.getElementById('aq-feedback');
  fb.classList.remove('hidden');
  fb.className = `rounded-2xl p-4 sm:p-5 border space-y-3 ${ok ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950' : 'bg-rose-50/80 border-rose-200 text-rose-950'}`;
  fb.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="font-bold text-sm">${ok ? '✓ 答對了！(+15 XP)' : '✕ 答錯了（已自動收入錯題本）'}</div>
      <span class="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-white/80">${a.abbr} = ${a.zh}</span>
    </div>
    <div class="text-xs space-y-1">
      <div><strong>英文全稱：</strong>${a.full}</div>
      <div><strong>病歷例句：</strong><span class="font-mono">${a.example}</span>（${a.exampleZh}）</div>
      <div><strong>實習提醒：</strong>${a.tip}</div>
    </div>
    <div class="flex justify-end pt-1">
      <button onclick="nextAbbrQuizQ()" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer">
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
                  <div class="p-3.5 rounded-xl bg-rose-50/50 border border-rose-200/70 space-y-1">
                    <div class="flex items-center justify-between">
                      <span class="font-mono font-bold text-sm text-slate-900">${m.abbr}</span>
                      <span class="text-xs font-bold text-teal-700">${m.zh}</span>
                    </div>
                    <div class="text-[11px] text-slate-500">${m.full}</div>
                    <div class="text-[11px] text-slate-600">${m.tip}</div>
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
      <button onclick="openAbbrQuizSetup()" class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold transition cursor-pointer">
        再測一次
      </button>
      <button onclick="setAbbrMode('bank')" class="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold transition cursor-pointer">
        返回縮寫單字庫
      </button>
    </div>
  `;
}

// -------------------------------------------------------------------------
// 臨床對話角色扮演 (Clinical Roleplay)
// -------------------------------------------------------------------------
let activeRpId = 'rp-triage';
let rpStep = 0;
let rpLog = [];

function renderRoleplayView() {
  document.getElementById('rp-scenario-selector').innerHTML = ROLEPLAY_SCENARIOS.map((s) => {
    const done = appState.completedRoleplays.includes(s.id);
    return `
      <button onclick="selectRoleplay('${s.id}')"
        class="text-left p-4 rounded-2xl border transition cursor-pointer ${
          s.id === activeRpId
            ? 'bg-teal-50/70 border-teal-500'
            : 'bg-white border-slate-200/80 hover:border-slate-300'
        }">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-semibold text-teal-700">${s.tag}</span>
          ${done ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">✓ 已完成</span>' : ''}
        </div>
        <div class="font-bold text-sm text-slate-900 mt-1">${s.title}</div>
        <div class="text-xs text-slate-500 mt-0.5">${s.patient}</div>
      </button>
    `;
  }).join('');

  const sc = ROLEPLAY_SCENARIOS.find((x) => x.id === activeRpId) || ROLEPLAY_SCENARIOS[0];
  const step = sc.turns[rpStep];

  document.getElementById('rp-header').innerHTML = `
    <div><div class="text-sm font-bold">${sc.patient}</div><div class="text-[11px] text-slate-300">${sc.title}</div></div>
    ${step ? `<button onclick="speakUS(\`${step.ptEn.replace(/"/g, '\\"')}\`, 0.92)" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1 cursor-pointer"><i data-lucide="volume-2" class="w-3.5 h-3.5"></i> 聽病人語音</button>` : ''}
  `;
  document.getElementById('rp-turn-pill').textContent = `回合 ${Math.min(rpStep + 1, sc.turns.length)} / ${sc.turns.length}`;

  let chatHtml = rpLog
    .map(
      (h) => `
        <div class="space-y-2.5">
          <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-3.5 max-w-[85%]">
            <div class="text-xs sm:text-sm text-slate-800">${h.ptEn}</div>
            <div class="text-[11px] text-slate-400 mt-1">${h.ptZh}</div>
          </div>
          <div class="flex justify-end">
            <div class="bg-teal-600 text-white rounded-2xl rounded-tr-none p-3.5 max-w-[85%] text-xs sm:text-sm">${h.rnEn}</div>
          </div>
        </div>
      `
    )
    .join('');

  if (step) {
    chatHtml += `
      <div class="bg-white border-2 border-teal-200 rounded-2xl rounded-tl-none p-3.5 max-w-[88%]">
        <div class="text-xs sm:text-sm font-medium text-slate-900">${step.ptEn}</div>
        <div class="text-[11px] text-slate-500 mt-1">${step.ptZh}</div>
      </div>
    `;
  } else {
    chatHtml += `<div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center text-xs font-bold text-emerald-800">🎉 本情境對話演練完成！（+20 XP）</div>`;
  }
  const msgEl = document.getElementById('rp-messages');
  msgEl.innerHTML = chatHtml;
  msgEl.scrollTop = msgEl.scrollHeight;

  document.getElementById('rp-options').innerHTML = step
    ? step.options
        .map(
          (o, i) => `
            <button onclick="pickRoleplayOption(${i})" class="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/40 text-xs sm:text-sm text-slate-800 transition cursor-pointer">
              ${i + 1}. "${o.text}"
            </button>
          `
        )
        .join('')
    : `<button onclick="resetRoleplay()" class="w-full py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold cursor-pointer">再次演練</button>`;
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
    '選擇左側英文護理應對句型，系統將即時評估臨床安全與同理心，完成整個情境可獲得 +20 XP。';
  renderRoleplayView();
  refreshIcons();
}

export function resetRoleplay() {
  selectRoleplay(activeRpId);
}

export function pickRoleplayOption(idx) {
  const sc = ROLEPLAY_SCENARIOS.find((x) => x.id === activeRpId);
  const step = sc.turns[rpStep];
  const o = step.options[idx];

  appState.totalAnswered += 1;
  if (o.good) appState.totalCorrect += 1;
  else addErrorLog({ id: `rp-${sc.id}-${rpStep}`, type: '臨床溝通', title: sc.title, detail: o.fb });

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
}
