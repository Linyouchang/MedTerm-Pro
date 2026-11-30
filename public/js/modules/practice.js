// =========================================================================
// 功能模組 4：每日練習與簽到 (綜合測驗 + 易混淆限時對決 + 遺忘曲線錯題本)
// =========================================================================

import { VOCAB_BANK } from '../data/vocabData.js';
import { ABBR_BANK } from '../data/clinicalData.js';
import { CONFUSABLE_PAIRS } from '../data/challengeData.js';
import {
  appState,
  saveState,
  getLocalDateKey,
  awardXP,
  checkBadgeUnlocks,
  recordDailyPracticeProgress,
  addErrorLog,
  setErrorLogChangeHandler
} from '../state.js';
import { shuffle, formatTime, refreshIcons } from '../utils.js';

let dailyQuiz = {
  active: false,
  mode: 'daily',
  questions: [],
  idx: 0,
  score: 0,
  combo: 0,
  answered: false,
  timeLeft: 300,
  timer: null
};

let duelState = {
  active: false,
  view: 'idle',
  questions: [],
  idx: 0,
  correct: 0,
  combo: 0,
  maxCombo: 0,
  xpEarned: 0,
  answered: false,
  timeLeft: 8,
  timer: null,
  missed: []
};

export function stopDuelTimer() {
  if (duelState.timer) {
    clearInterval(duelState.timer);
    duelState.timer = null;
  }
}

export function renderPracticeModule() {
  const todayKey = getLocalDateKey();
  const checked = appState.checkinDates.includes(todayKey);
  const count = Math.min(5, appState.dailyAnsweredCount);
  const pct = checked ? 100 : Math.round((count / 5) * 100);

  const badge = document.getElementById('checkin-status-badge');
  badge.textContent = checked ? '✓ 今日已簽到' : '進行中';
  badge.className = checked
    ? 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200'
    : 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200';

  document.getElementById('daily-checkin-fraction').textContent = checked
    ? '5 / 5 題 (已完成)'
    : `${count} / 5 題`;
  document.getElementById('daily-checkin-bar').style.width = `${pct}%`;
  document.getElementById('daily-checkin-hint').textContent = checked
    ? '太棒了！今日簽到任務已達標，繼續練習仍可累積 XP！'
    : `再完成 ${5 - count} 題練習即可自動完成今日簽到`;

  // 7-day weekly strip
  const strip = document.getElementById('weekly-checkin-strip');
  const dayNames = ['日', '一', '二', '三', '四', '五', '六'];
  const daysHtml = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = getLocalDateKey(d);
    const done = appState.checkinDates.includes(key);
    const isToday = i === 0;
    daysHtml.push(`
      <div class="flex flex-col items-center py-2 rounded-xl border ${
        done
          ? 'bg-teal-50 border-teal-200 text-teal-700'
          : isToday
            ? 'bg-amber-50/70 border-amber-300 text-amber-800'
            : 'bg-slate-50 border-slate-100 text-slate-400'
      }">
        <span class="text-[10px] font-semibold">${dayNames[d.getDay()]}</span>
        <span class="text-xs font-extrabold mt-0.5">${done ? '✓' : d.getDate()}</span>
      </div>
    `);
  }
  strip.innerHTML = daysHtml.join('');

  renderDailyQuizArena();
  renderErrorLog();
}

function generateCombinedPool(mode) {
  const pool = [];
  VOCAB_BANK.forEach((w) => {
    const distractors = shuffle(VOCAB_BANK.filter((x) => x.id !== w.id).map((x) => x.chinese)).slice(
      0,
      3
    );
    const options = shuffle([w.chinese, ...distractors]);
    pool.push({
      id: `w-${w.id}`,
      tag: `${w.department}術語`,
      audio: w.term,
      prompt: `醫學術語「${w.term}」(${w.morphemes.map((m) => m.part).join(' + ')}) 的中文意義為？`,
      options,
      ans: options.indexOf(w.chinese),
      exp: `${w.term} = ${w.chinese}。${w.clinicalTip}`,
      err: { id: `w-${w.id}`, type: '醫學術語', title: `${w.term} (${w.chinese})`, detail: w.clinicalTip }
    });
  });

  ABBR_BANK.forEach((a) => {
    const distractors = shuffle(ABBR_BANK.filter((x) => x.id !== a.id).map((x) => x.zh)).slice(0, 3);
    const options = shuffle([a.zh, ...distractors]);
    pool.push({
      id: `abbr-${a.abbr}`,
      tag: `臨床縮寫 · ${a.category}`,
      audio: a.full.replace(/\(.*?\)/g, '').trim(),
      prompt: `病歷高頻縮寫「${a.abbr}」(${a.full}) 代表什麼意思？`,
      options,
      ans: options.indexOf(a.zh),
      exp: `${a.abbr} = ${a.zh}。例句：${a.example}`,
      err: {
        id: `abbr-${a.abbr}`,
        type: '臨床縮寫',
        title: `${a.abbr} (${a.zh})`,
        detail: `${a.full} — ${a.tip}`
      }
    });
  });

  if (mode === 'mistakes' && appState.errorLog.length > 0) {
    const errIds = new Set(appState.errorLog.map((e) => e.id));
    const errTitles = appState.errorLog.map((e) => e.title.split(' ')[0].toLowerCase());
    const matched = pool.filter(
      (p) => errIds.has(p.id) || errTitles.some((t) => p.err.title.toLowerCase().includes(t))
    );
    if (matched.length > 0) return shuffle(matched).slice(0, 8);
  }
  return shuffle(pool).slice(0, mode === 'daily' ? 5 : 10);
}

export function startDailyQuiz(mode) {
  stopDuelTimer();
  duelState.active = false;
  duelState.view = 'idle';
  if (dailyQuiz.timer) clearInterval(dailyQuiz.timer);
  dailyQuiz = {
    active: true,
    mode,
    questions: generateCombinedPool(mode),
    idx: 0,
    score: 0,
    combo: 0,
    answered: false,
    timeLeft: 300,
    timer: null
  };
  if (mode === 'sprint') {
    dailyQuiz.timer = setInterval(() => {
      dailyQuiz.timeLeft -= 1;
      const el = document.getElementById('quiz-timer');
      if (el) el.textContent = formatTime(dailyQuiz.timeLeft);
      if (dailyQuiz.timeLeft <= 0) endDailyQuiz();
    }, 1000);
  }
  renderDailyQuizArena();
  refreshIcons();
}

export function endDailyQuiz() {
  if (dailyQuiz.timer) clearInterval(dailyQuiz.timer);
  dailyQuiz.active = false;
  renderPracticeModule();
  refreshIcons();
}

function renderDailyQuizArena() {
  const el = document.getElementById('quiz-arena');
  if (duelState.active) {
    if (duelState.view === 'play') renderConfusableDuel();
    else if (duelState.view === 'summary') renderConfusableDuelSummary();
    else if (duelState.view === 'reference') renderConfusableReference();
    return;
  }
  if (!dailyQuiz.active) {
    const summary =
      dailyQuiz.questions.length > 0 && dailyQuiz.idx > 0
        ? `<div class="p-4 rounded-xl bg-teal-50 border border-teal-100 text-sm font-bold text-teal-800">🏁 上回練習結算：獲得 ${dailyQuiz.score} XP（連擊 x${dailyQuiz.combo}）</div>`
        : '';
    el.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
          <h2 class="font-bold text-base text-slate-900">準備好開始今日臨床綜合練習了嗎？</h2>
          <p class="text-xs sm:text-sm text-slate-500">題庫動態整合 ${VOCAB_BANK.length} 個專科單字、${ABBR_BANK.length} 組臨床縮寫，或挑戰 16 組「易混淆限時二選一對決」！</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button onclick="startDailyQuiz('daily')" class="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-bold cursor-pointer">
            5 題簽到練習
          </button>
          <button onclick="startConfusableDuel()" class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold cursor-pointer">
            ⚡ 易混淆對決
          </button>
        </div>
      </div>
      ${summary ? '<div class="mt-4">' + summary + '</div>' : ''}
    `;
    return;
  }

  const q = dailyQuiz.questions[dailyQuiz.idx];
  if (!q) {
    endDailyQuiz();
    return;
  }

  el.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">第 ${dailyQuiz.idx + 1} / ${dailyQuiz.questions.length} 題</span>
          <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">${q.tag}</span>
          ${dailyQuiz.mode === 'sprint' ? `<span id="quiz-timer" class="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">${formatTime(dailyQuiz.timeLeft)}</span>` : ''}
          ${dailyQuiz.combo >= 2 ? `<span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold">🔥 Combo x${dailyQuiz.combo}</span>` : ''}
        </div>
        <button onclick="endDailyQuiz()" class="text-xs text-slate-400 hover:text-rose-600 font-semibold cursor-pointer">結束練習</button>
      </div>

      <div class="flex items-start justify-between gap-3">
        <h3 class="text-base sm:text-lg font-bold text-slate-900 leading-snug">${q.prompt}</h3>
        <button onclick="speakUS('${q.audio.replace(/'/g, "\\'")}', 0.95)" class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-600 hover:text-teal-700 flex items-center justify-center shrink-0 cursor-pointer" title="聽發音">
          <i data-lucide="volume-2" class="w-4 h-4"></i>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        ${q.options
          .map(
            (opt, i) => `
              <button onclick="submitDailyQuizAns(${i})" class="dq-opt text-left p-3.5 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/40 text-sm font-semibold text-slate-800 transition cursor-pointer">
                <span class="text-slate-400 mr-2">${String.fromCharCode(65 + i)}.</span>${opt}
              </button>
            `
          )
          .join('')}
      </div>

      <div id="dq-fb" class="hidden p-4 rounded-xl text-xs sm:text-sm"></div>
    </div>
  `;
}

export function submitDailyQuizAns(optIdx) {
  if (dailyQuiz.answered) return;
  dailyQuiz.answered = true;

  const q = dailyQuiz.questions[dailyQuiz.idx];
  const ok = optIdx === q.ans;
  appState.totalAnswered += 1;

  if (ok) {
    appState.totalCorrect += 1;
    dailyQuiz.combo += 1;
    const xpGain = 15 + (dailyQuiz.combo >= 3 ? 5 : 0);
    dailyQuiz.score += xpGain;
    awardXP(xpGain, dailyQuiz.combo >= 3 ? '答對 + 連擊獎勵' : '答對題目');
  } else {
    dailyQuiz.combo = 0;
    addErrorLog(q.err);
  }

  recordDailyPracticeProgress();

  document.querySelectorAll('.dq-opt').forEach((b, i) => {
    b.disabled = true;
    if (i === q.ans) b.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-900');
    else if (i === optIdx && !ok) b.classList.add('border-rose-400', 'bg-rose-50', 'text-rose-900');
  });

  const fb = document.getElementById('dq-fb');
  fb.classList.remove('hidden');
  fb.className = `p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${ok ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`;
  fb.innerHTML = `
    <div><strong>${ok ? '✓ 答對了！' : '✕ 答錯（已收錄錯題本）'}</strong><div class="text-xs mt-0.5">${q.exp}</div></div>
    <button onclick="nextDailyQuizQ()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold shrink-0 cursor-pointer">
      ${dailyQuiz.idx + 1 < dailyQuiz.questions.length ? '下一題 →' : '完成結算'}
    </button>
  `;

  const todayKey = getLocalDateKey();
  const checked = appState.checkinDates.includes(todayKey);
  const count = Math.min(5, appState.dailyAnsweredCount);
  document.getElementById('daily-checkin-fraction').textContent = checked
    ? '5 / 5 題 (已完成)'
    : `${count} / 5 題`;
  document.getElementById('daily-checkin-bar').style.width = `${checked ? 100 : Math.round((count / 5) * 100)}%`;
}

export function nextDailyQuizQ() {
  dailyQuiz.idx += 1;
  dailyQuiz.answered = false;
  if (dailyQuiz.idx >= dailyQuiz.questions.length) endDailyQuiz();
  else {
    renderDailyQuizArena();
    refreshIcons();
  }
}

// -------------------------------------------------------------------------
// 易混淆對決：限時二選一 (Confusable Pairs Timed Duel)
// -------------------------------------------------------------------------
export function startConfusableDuel() {
  if (dailyQuiz.timer) clearInterval(dailyQuiz.timer);
  dailyQuiz.active = false;
  stopDuelTimer();

  const pickedPairs = shuffle(CONFUSABLE_PAIRS).slice(0, 10);
  const questions = pickedPairs.map((pair) => {
    const askA = Math.random() < 0.5;
    const target = askA ? pair.a : pair.b;
    const swapSides = Math.random() < 0.5;
    const left = swapSides ? pair.b : pair.a;
    const right = swapSides ? pair.a : pair.b;
    const correctSide = left.term === target.term ? 0 : 1;
    return { pair, prompt: target.prompt, target, options: [left, right], correctSide };
  });

  duelState = {
    active: true,
    view: 'play',
    questions,
    idx: 0,
    correct: 0,
    combo: 0,
    maxCombo: 0,
    xpEarned: 0,
    answered: false,
    timeLeft: 8,
    timer: null,
    missed: []
  };
  renderConfusableDuel();
  startDuelQuestionTimer();
}

function startDuelQuestionTimer() {
  stopDuelTimer();
  duelState.timeLeft = 8;
  duelState.timer = setInterval(() => {
    duelState.timeLeft = Math.max(0, Number((duelState.timeLeft - 0.1).toFixed(1)));
    const secEl = document.getElementById('duel-timer-text');
    const barEl = document.getElementById('duel-timer-bar');
    if (secEl) secEl.textContent = `${Math.ceil(duelState.timeLeft)}s`;
    if (barEl) {
      const pct = Math.max(0, (duelState.timeLeft / 8) * 100);
      barEl.style.width = `${pct}%`;
      barEl.className = `h-full rounded-full transition-all duration-100 ${pct <= 30 ? 'bg-rose-500' : pct <= 60 ? 'bg-amber-500' : 'bg-teal-500'}`;
    }
    if (duelState.timeLeft <= 0) {
      stopDuelTimer();
      submitDuelChoice(-1);
    }
  }, 100);
}

export function exitConfusableDuel() {
  stopDuelTimer();
  duelState.active = false;
  duelState.view = 'idle';
  renderPracticeModule();
  refreshIcons();
}

export function openConfusableReference() {
  stopDuelTimer();
  if (dailyQuiz.timer) clearInterval(dailyQuiz.timer);
  dailyQuiz.active = false;
  duelState.active = true;
  duelState.view = 'reference';
  renderConfusableReference();
}

function renderConfusableDuel() {
  const el = document.getElementById('quiz-arena');
  const q = duelState.questions[duelState.idx];
  if (!q) {
    finishConfusableDuel();
    return;
  }

  el.innerHTML = `
    <div class="space-y-5 fade-in">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-extrabold">⚡ 易混淆對決 ${duelState.idx + 1} / ${duelState.questions.length}</span>
          <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-bold">${q.pair.tag}</span>
          ${duelState.combo >= 2 ? `<span class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 text-xs font-extrabold">🔥 Combo x${duelState.combo}</span>` : ''}
        </div>
        <div class="flex items-center gap-3">
          <span id="duel-timer-text" class="font-mono text-sm font-extrabold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg">8s</span>
          <button onclick="exitConfusableDuel()" class="text-xs font-semibold text-slate-400 hover:text-rose-600 cursor-pointer">離開</button>
        </div>
      </div>

      <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div id="duel-timer-bar" class="h-full bg-teal-500 rounded-full transition-all duration-100" style="width: 100%"></div>
      </div>

      <div class="text-center py-2 space-y-1">
        <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider">限時二選一：請快速點選正確術語</div>
        <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">${q.prompt}</h3>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        ${q.options
          .map(
            (opt, idx) => `
              <button onclick="submitDuelChoice(${idx})" class="duel-opt group p-6 rounded-2xl border-2 border-slate-200 hover:border-amber-500 hover:bg-amber-50/40 text-center transition cursor-pointer space-y-1.5">
                <div class="text-[11px] font-bold text-slate-400 uppercase">${idx === 0 ? '選項 A' : '選項 B'}</div>
                <div class="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">${opt.term}</div>
              </button>
            `
          )
          .join('')}
      </div>

      <div id="duel-fb" class="hidden rounded-2xl border p-4 sm:p-5 space-y-3"></div>
    </div>
  `;
  refreshIcons();
}

export function submitDuelChoice(pickIdx) {
  if (duelState.answered) return;
  duelState.answered = true;
  stopDuelTimer();

  const q = duelState.questions[duelState.idx];
  const ok = pickIdx === q.correctSide;
  const isTimeout = pickIdx === -1;

  appState.totalAnswered += 1;
  if (ok) {
    appState.totalCorrect += 1;
    duelState.correct += 1;
    duelState.combo += 1;
    duelState.maxCombo = Math.max(duelState.maxCombo, duelState.combo);
    const xpGain = 15 + (duelState.combo >= 3 ? 5 : 0);
    duelState.xpEarned += xpGain;
    awardXP(xpGain, duelState.combo >= 3 ? '易混淆對決連擊' : '易混淆對決答對');
  } else {
    duelState.combo = 0;
    duelState.missed.push(q.pair);
    addErrorLog({
      id: q.pair.id,
      type: '易混淆術語',
      title: `${q.pair.a.term} vs ${q.pair.b.term}`,
      detail: `${q.pair.a.term}（${q.pair.a.zh}）／${q.pair.b.term}（${q.pair.b.zh}）— ${q.pair.distinction}`
    });
  }
  recordDailyPracticeProgress();

  document.querySelectorAll('.duel-opt').forEach((btn, i) => {
    btn.disabled = true;
    const opt = q.options[i];
    btn.innerHTML += `<div class="text-xs font-bold ${i === q.correctSide ? 'text-emerald-700' : 'text-slate-500'} mt-1">${opt.zh}</div>`;
    if (i === q.correctSide) btn.classList.add('border-emerald-500', 'bg-emerald-50');
    else if (i === pickIdx && !ok) btn.classList.add('border-rose-500', 'bg-rose-50');
  });

  const fb = document.getElementById('duel-fb');
  fb.classList.remove('hidden');
  fb.className = `rounded-2xl border p-4 sm:p-5 space-y-3 fade-in ${ok ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950' : 'bg-rose-50/90 border-rose-200 text-rose-950'}`;
  fb.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="font-bold text-sm">
        ${ok ? '✓ 精準辨別！' : isTimeout ? '⏱️ 時間到！（已收入錯題本）' : '✕ 差點踩雷！（已收入錯題本）'}
      </div>
      <div class="flex items-center gap-1.5">
        <button onclick="speakUS('${q.pair.a.term.replace(/-/g, '')}', 0.9)" class="px-2.5 py-1 rounded-lg bg-white/80 border border-slate-200 text-[11px] font-bold text-slate-700 cursor-pointer">🔊 ${q.pair.a.term}</button>
        <button onclick="speakUS('${q.pair.b.term.replace(/-/g, '')}', 0.9)" class="px-2.5 py-1 rounded-lg bg-white/80 border border-slate-200 text-[11px] font-bold text-slate-700 cursor-pointer">🔊 ${q.pair.b.term}</button>
      </div>
    </div>
    <div class="text-xs sm:text-sm leading-relaxed">
      <strong>🩺 臨床辨析：</strong>${q.pair.distinction}
    </div>
    <div class="flex justify-end">
      <button onclick="nextDuelQuestion()" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer">
        ${duelState.idx + 1 < duelState.questions.length ? '下一題 →' : '查看對決結算'}
      </button>
    </div>
  `;
}

export function nextDuelQuestion() {
  duelState.idx += 1;
  duelState.answered = false;
  if (duelState.idx >= duelState.questions.length) {
    finishConfusableDuel();
  } else {
    renderConfusableDuel();
    startDuelQuestionTimer();
  }
}

function finishConfusableDuel() {
  stopDuelTimer();
  duelState.view = 'summary';
  appState.duelCompletedCount = (appState.duelCompletedCount || 0) + 1;
  appState.duelBestScore = Math.max(appState.duelBestScore || 0, duelState.correct);
  checkBadgeUnlocks();
  saveState();
  renderConfusableDuelSummary();
}

function renderConfusableDuelSummary() {
  const el = document.getElementById('quiz-arena');
  const total = duelState.questions.length;
  const acc = total > 0 ? Math.round((duelState.correct / total) * 100) : 0;

  const missedHtml =
    duelState.missed.length === 0
      ? `<div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center text-xs sm:text-sm font-bold text-emerald-800">🎉 零失誤完美通關！成功避開所有臨床易混淆陷阱！</div>`
      : `
        <div class="space-y-2">
          <div class="text-xs font-bold text-rose-700">本次失誤組別複習（已加入錯題本）：</div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            ${duelState.missed
              .map(
                (p) => `
                  <div class="p-3.5 rounded-xl bg-rose-50/50 border border-rose-200/70 space-y-1">
                    <div class="font-mono font-bold text-xs sm:text-sm text-slate-900">${p.a.term} (${p.a.zh}) <span class="text-rose-500">vs</span> ${p.b.term} (${p.b.zh})</div>
                    <div class="text-[11px] text-slate-600 leading-relaxed">${p.distinction}</div>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      `;

  el.innerHTML = `
    <div class="space-y-5 fade-in">
      <div class="text-center space-y-1.5">
        <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-2xl mx-auto">⚡</div>
        <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">易混淆對決結算</h2>
        <p class="text-xs text-slate-500">個人最佳紀錄：${appState.duelBestScore} / 10 題</p>
      </div>
      <div class="grid grid-cols-3 gap-3 text-center">
        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
          <div class="text-xl sm:text-2xl font-extrabold text-teal-700">${duelState.correct}/${total}</div>
          <div class="text-[11px] text-slate-500">答對題數 (${acc}%)</div>
        </div>
        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
          <div class="text-xl sm:text-2xl font-extrabold text-indigo-600">+${duelState.xpEarned}</div>
          <div class="text-[11px] text-slate-500">獲得 XP</div>
        </div>
        <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
          <div class="text-xl sm:text-2xl font-extrabold text-amber-600">x${duelState.maxCombo}</div>
          <div class="text-[11px] text-slate-500">最高連擊</div>
        </div>
      </div>
      ${missedHtml}
      <div class="flex flex-wrap items-center justify-center gap-2.5 pt-2">
        <button onclick="startConfusableDuel()" class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold cursor-pointer">再戰一回合</button>
        <button onclick="openConfusableReference()" class="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-bold cursor-pointer">查看全部 16 組對照</button>
        <button onclick="exitConfusableDuel()" class="px-5 py-2.5 rounded-xl text-slate-500 hover:text-slate-800 text-xs sm:text-sm font-semibold cursor-pointer">返回每日練習</button>
      </div>
    </div>
  `;
}

function renderConfusableReference() {
  const el = document.getElementById('quiz-arena');
  el.innerHTML = `
    <div class="space-y-4 fade-in">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <h2 class="font-bold text-base text-slate-900">臨床 16 組高頻易混淆術語對照表</h2>
          <p class="text-xs text-slate-500">實習前快速掃描易誤讀成對術語，避免交班與給藥失誤</p>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="startConfusableDuel()" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer">⚡ 進入限時對決</button>
          <button onclick="exitConfusableDuel()" class="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer">返回</button>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1">
        ${CONFUSABLE_PAIRS.map(
          (p) => `
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2">
              <div class="flex items-center justify-between">
                <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">${p.tag}</span>
                <div class="flex gap-1">
                  <button onclick="speakUS('${p.a.term.replace(/-/g, '')}', 0.9)" class="text-[11px] font-semibold text-teal-700 hover:underline cursor-pointer">🔊 ${p.a.term}</button>
                  <span class="text-slate-300">|</span>
                  <button onclick="speakUS('${p.b.term.replace(/-/g, '')}', 0.9)" class="text-[11px] font-semibold text-teal-700 hover:underline cursor-pointer">🔊 ${p.b.term}</button>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2 text-xs">
                <div class="p-2 rounded-lg bg-white border border-slate-200/80"><div class="font-mono font-bold text-slate-900">${p.a.term}</div><div class="text-teal-700 font-semibold mt-0.5">${p.a.zh}</div></div>
                <div class="p-2 rounded-lg bg-white border border-slate-200/80"><div class="font-mono font-bold text-slate-900">${p.b.term}</div><div class="text-indigo-700 font-semibold mt-0.5">${p.b.zh}</div></div>
              </div>
              <p class="text-[11px] text-slate-600 leading-relaxed">${p.distinction}</p>
            </div>
          `
        ).join('')}
      </div>
    </div>
  `;
}

// -------------------------------------------------------------------------
// 遺忘曲線錯題本渲染
// -------------------------------------------------------------------------
export function renderErrorLog() {
  const countEl = document.getElementById('error-count-label');
  const grid = document.getElementById('error-notebook-grid');
  if (!countEl || !grid) return;

  countEl.textContent = appState.errorLog.length;
  if (appState.errorLog.length === 0) {
    grid.innerHTML = `<div class="col-span-full p-6 rounded-xl bg-slate-50 text-center text-xs text-slate-400">目前沒有待複習的錯題，保持得很棒！</div>`;
    return;
  }
  grid.innerHTML = appState.errorLog
    .map(
      (e) => `
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex flex-col justify-between gap-2.5">
          <div>
            <div class="flex items-center justify-between text-[11px] mb-1">
              <span class="font-bold text-rose-600">${e.type}</span>
              <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">遺忘曲線：${e.stage || '1天'}</span>
            </div>
            <div class="font-bold text-sm text-slate-900">${e.title}</div>
            <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">${e.detail}</p>
          </div>
          <div class="flex justify-end">
            <button onclick="removeErrorLog('${e.id}')" class="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer">✓ 已學會移除</button>
          </div>
        </div>
      `
    )
    .join('');
}

// 註冊錯題本更新回呼
setErrorLogChangeHandler(renderErrorLog);
