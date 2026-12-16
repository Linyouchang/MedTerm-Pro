// =========================================================================
// 功能模組 4：每日練習與簽到 (綜合測驗 + 易混淆限時對決 + 艾賓浩斯遺忘曲線錯題本)
// =========================================================================

import {
  VOCAB_BANK,
  DEPARTMENTS,
  LEVEL_META,
  AUDIENCE_META,
  highlightTermInSentence
} from '../data/vocabData.js';
import { ABBR_BANK, getAllEhrCases, ROLEPLAY_SCENARIOS } from '../data/clinicalData.js';
import { CONFUSABLE_PAIRS, BUILDER_CHALLENGES } from '../data/challengeData.js';
import {
  appState,
  saveState,
  getLocalDateKey,
  awardXP,
  checkBadgeUnlocks,
  recordDailyPracticeProgress,
  addErrorLog,
  recordErrorLogAnswer,
  isErrorLogDue,
  getDueErrorCount,
  EBBINGHAUS_STAGES,
  ERROR_REMOVE_STREAK_TARGET,
  setErrorLogChangeHandler,
  markWordViewed,
  recordWordVerification,
  getWordLearningStatus,
  requestTabSwitch
} from '../state.js';
import { shuffle, formatTime, showToast, refreshIcons } from '../utils.js';

let selfQuizOpen = false;
const selfQuizConfig = {
  level: 'all', // 'all' | '1' | '2' | '3'
  dept: '全部',
  track: 'both', // 'both' | 'word' | 'context'
  count: 5
};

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

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatErrorTimestamp(ts) {
  const n = Number(ts);
  if (!Number.isFinite(n) || n <= 0) return '--';
  const d = new Date(n);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${yyyy}/${mm}/${dd} ${hh}:${min}`;
}

function formatDueCountdown(entry, now = Date.now()) {
  if (isErrorLogDue(entry, now)) {
    return { due: true, label: '🔴 已到期應複習' };
  }
  const diffMs = Math.max(0, Number(entry.nextReviewAt) - now);
  const diffMin = Math.ceil(diffMs / 60000);
  if (diffMin < 60) {
    return { due: false, label: `⏳ 約 ${diffMin} 分鐘後到期` };
  }
  const diffHr = Math.ceil(diffMin / 60);
  if (diffHr < 24) {
    return { due: false, label: `⏳ 約 ${diffHr} 小時後到期` };
  }
  const diffDay = Math.ceil(diffHr / 24);
  return { due: false, label: `⏳ 約 ${diffDay} 天後到期` };
}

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

function buildQuestionFromMistakeEntry(entry) {
  if (!entry || !entry.id) return null;

  // 1. 醫學單字或魔王挑戰錯題 (w-<wordId>)
  if (entry.id.startsWith('w-')) {
    const wordId = entry.id.slice(2);
    const w = VOCAB_BANK.find((x) => x.id === wordId);
    if (w) {
      const distractors = shuffle(VOCAB_BANK.filter((x) => x.id !== w.id).map((x) => x.chinese)).slice(0, 3);
      const options = shuffle([w.chinese, ...distractors]);
      return {
        id: entry.id,
        wordId: w.id,
        verifyTrack: 'word',
        tag: `錯題複習 · ${w.department} · Lv.${w.level || 1}`,
        audio: w.term,
        prompt: `醫學術語「${w.term}」(${w.morphemes.map((m) => m.part).join(' + ')}) 的中文意義為？`,
        options,
        ans: options.indexOf(w.chinese),
        exp: `${w.term} = ${w.chinese}（對病人白話：${w.plainTerm?.zh || w.chinese}）。${w.clinicalTip}`,
        err: { id: entry.id, type: entry.type || '醫學術語', title: entry.title, detail: entry.detail }
      };
    }
  }

  // 2. 臨床縮寫錯題 (abbr-<ABBR>)
  if (entry.id.startsWith('abbr-')) {
    const abbrKey = entry.id.slice(5);
    const a = ABBR_BANK.find((x) => x.abbr === abbrKey || x.id === entry.refId);
    if (a) {
      const distractors = shuffle(ABBR_BANK.filter((x) => x.id !== a.id).map((x) => x.zh)).slice(0, 3);
      const options = shuffle([a.zh, ...distractors]);
      return {
        id: entry.id,
        tag: `錯題複習 · 臨床縮寫`,
        audio: a.full.replace(/\(.*?\)/g, '').trim(),
        prompt: `病歷高頻縮寫「${a.abbr}」(${a.full}) 代表什麼意思？`,
        options,
        ans: options.indexOf(a.zh),
        exp: `${a.abbr} = ${a.zh}。例句：${a.example}`,
        err: { id: entry.id, type: '臨床縮寫', title: entry.title, detail: entry.detail }
      };
    }
  }

  // 3. 互動式病歷解密錯題 (ehr-...)
  if (entry.id.startsWith('ehr-')) {
    for (const c of getAllEhrCases()) {
      const eq = c.questions.find((q) => q.id === entry.id);
      if (eq) {
        const tagged = eq.options.map((txt, idx) => ({ txt, ok: idx === eq.ans }));
        const shuffled = shuffle(tagged);
        return {
          id: entry.id,
          tag: `錯題複習 · ${c.dept}病歷解密`,
          audio: c.subtitle,
          prompt: eq.prompt,
          options: shuffled.map((x) => x.txt),
          ans: shuffled.findIndex((x) => x.ok),
          exp: eq.exp,
          err: { id: entry.id, type: '病歷解密', title: entry.title, detail: entry.detail }
        };
      }
    }
  }

  // 4. 易混淆對決錯題 (cp-...)
  const cp = CONFUSABLE_PAIRS.find((p) => p.id === entry.id);
  if (cp) {
    const askA = Math.random() < 0.5;
    const target = askA ? cp.a : cp.b;
    const other = askA ? cp.b : cp.a;
    const extraDistractors = shuffle(
      VOCAB_BANK.filter(
        (w) =>
          w.term.toLowerCase() !== cp.a.term.toLowerCase() &&
          w.term.toLowerCase() !== cp.b.term.toLowerCase()
      ).map((w) => w.term)
    ).slice(0, 2);
    const options = shuffle([target.term, other.term, ...extraDistractors]);
    return {
      id: entry.id,
      tag: `錯題複習 · 易混淆辨析`,
      audio: target.term.replace(/-/g, ''),
      prompt: `${target.prompt}（請選出正確英文術語）`,
      options,
      ans: options.indexOf(target.term),
      exp: cp.distinction,
      err: { id: entry.id, type: '易混淆術語', title: entry.title, detail: entry.detail }
    };
  }

  // 5. 組字挑戰錯題 (bc-...)
  if (entry.id.startsWith('bc-')) {
    const rawBcId = entry.id.slice(3);
    const bc = BUILDER_CHALLENGES.find((b) => b.id === rawBcId);
    const autoWordId = rawBcId.startsWith('bc-auto-') ? rawBcId.slice(8) : '';
    const w = autoWordId ? VOCAB_BANK.find((x) => x.id === autoWordId) : null;
    const targetTerm = bc ? bc.term : w ? w.term : '';
    const targetZh = bc ? bc.zh : w ? w.chinese : '';
    if (targetTerm && targetZh) {
      const distractors = shuffle(
        VOCAB_BANK.filter((x) => x.term.toLowerCase() !== targetTerm.toLowerCase()).map((x) => x.term)
      ).slice(0, 3);
      const options = shuffle([targetTerm, ...distractors]);
      return {
        id: entry.id,
        tag: `錯題複習 · 組字挑戰`,
        audio: targetTerm,
        prompt: `臨床中文「${targetZh}」對應的正確英文醫學組字為？`,
        options,
        ans: options.indexOf(targetTerm),
        exp: entry.detail,
        err: { id: entry.id, type: '組字挑戰', title: entry.title, detail: entry.detail }
      };
    }
  }

  // 6. 護病對話角色扮演錯題 (rp-<scId>-<turnIdx>)
  if (entry.id.startsWith('rp-')) {
    const lastDash = entry.id.lastIndexOf('-');
    const scId = entry.id.slice(3, lastDash);
    const turnIdx = Number(entry.id.slice(lastDash + 1));
    const sc = ROLEPLAY_SCENARIOS.find((s) => s.id === scId);
    const turn = sc && sc.turns[turnIdx];
    if (turn) {
      const tagged = turn.options.map((o) => ({ txt: o.text, ok: Boolean(o.good), fb: o.fb }));
      const shuffled = shuffle(tagged);
      const goodOpt = turn.options.find((o) => o.good);
      return {
        id: entry.id,
        tag: `錯題複習 · 臨床溝通`,
        audio: turn.ptEn,
        prompt: `病人表示：「${turn.ptEn}」(${turn.ptZh})，下列何者為最適當的護理應對？`,
        options: shuffled.map((x) => x.txt),
        ans: shuffled.findIndex((x) => x.ok),
        exp: goodOpt ? goodOpt.fb : entry.detail,
        err: { id: entry.id, type: '臨床溝通', title: entry.title, detail: entry.detail }
      };
    }
  }

  return null;
}

function buildWordMorphemeQuestion(w) {
  const distractors = shuffle(
    VOCAB_BANK.filter((x) => x.id !== w.id).map((x) => x.chinese)
  ).slice(0, 3);
  const options = shuffle([w.chinese, ...distractors]);
  return {
    id: `w-${w.id}`,
    wordId: w.id,
    verifyTrack: 'word',
    tag: `字根單字題 · ${w.department} · Lv.${w.level || 1}`,
    audio: w.term,
    prompt: `醫學術語「${w.term}」(${w.morphemes.map((m) => m.part).join(' + ')}) 的中文意義為？`,
    options,
    ans: options.indexOf(w.chinese),
    exp: `${w.term} = ${w.chinese}（對病人白話：${w.plainTerm?.zh || w.chinese}）。${w.clinicalTip}`,
    err: { id: `w-${w.id}`, type: '醫學術語', title: `${w.term} (${w.chinese})`, detail: w.clinicalTip }
  };
}

function buildContextHighlightQuestion(w) {
  const scenarios = Array.isArray(w.contextScenarios) ? w.contextScenarios : [];
  const patientScenarios = scenarios.filter((s) => s.audience !== 'handover');
  const pickedSc =
    patientScenarios.length > 0
      ? patientScenarios[Math.floor(Math.random() * patientScenarios.length)]
      : scenarios[0] || {
          audience: 'handover',
          en: w.exampleSentence,
          zh: w.clinicalTip
        };

  const audMeta = AUDIENCE_META[pickedSc.audience] || AUDIENCE_META.elderly;
  const askPlain = Boolean(w.plainTerm && Math.random() < 0.45);

  if (askPlain) {
    const distractors = shuffle(
      VOCAB_BANK.filter((x) => x.id !== w.id && x.plainTerm?.zh).map((x) => x.plainTerm.zh)
    ).slice(0, 3);
    const options = shuffle([w.plainTerm.zh, ...distractors]);
    return {
      id: `ctx-${w.id}`,
      wordId: w.id,
      verifyTrack: 'context',
      tag: `情境白話應用 · ${audMeta.icon} ${audMeta.short} · Lv.${w.level || 1}`,
      audio: pickedSc.en,
      contextHtml: highlightTermInSentence(pickedSc.en, w.term, 'highlight'),
      contextAudienceLabel: `${audMeta.icon} ${audMeta.label}`,
      contextAudienceCls: audMeta.badgeCls,
      prompt: `請閱讀上方情境句，向病人／家屬說明高亮詞彙時，下列哪個「白話解釋」最正確？`,
      options,
      ans: options.indexOf(w.plainTerm.zh),
      exp: `【語境解析】${pickedSc.zh}（專業術語 ${w.term} = ${w.chinese}；白話：${w.plainTerm.en}）`,
      err: {
        id: `w-${w.id}`,
        type: '情境應用題',
        title: `${w.term} (${w.chinese})`,
        detail: `${w.plainTerm.zh} — ${pickedSc.zh}`
      }
    };
  }

  const distractors = shuffle(
    VOCAB_BANK.filter((x) => x.id !== w.id).map((x) => x.chinese)
  ).slice(0, 3);
  const options = shuffle([w.chinese, ...distractors]);
  return {
    id: `ctx-${w.id}`,
    wordId: w.id,
    verifyTrack: 'context',
    tag: `情境高亮猜詞 · ${audMeta.icon} ${audMeta.short} · Lv.${w.level || 1}`,
    audio: pickedSc.en,
    contextHtml: highlightTermInSentence(pickedSc.en, w.term, 'highlight'),
    contextAudienceLabel: `${audMeta.icon} ${audMeta.label}`,
    contextAudienceCls: audMeta.badgeCls,
    prompt: `請從上方情境對話推論，以黃色高亮標示的醫學術語最接近下列何者意義？`,
    options,
    ans: options.indexOf(w.chinese),
    exp: `【語境解析】${pickedSc.zh}（${w.term} = ${w.chinese}；對病人白話：${w.plainTerm?.zh || w.chinese}）`,
    err: {
      id: `w-${w.id}`,
      type: '情境應用題',
      title: `${w.term} (${w.chinese})`,
      detail: `${w.clinicalTip} — ${pickedSc.zh}`
    }
  };
}

function generateCombinedPool(mode, focusErrorId = null, customQuestions = null) {
  if (Array.isArray(customQuestions) && customQuestions.length > 0) {
    return customQuestions;
  }

  if (mode === 'mistakes' && appState.errorLog.length > 0) {
    const now = Date.now();
    let orderedEntries = [...appState.errorLog];

    if (focusErrorId) {
      const target = orderedEntries.find((e) => e.id === focusErrorId);
      if (target) {
        const singleQ = buildQuestionFromMistakeEntry(target);
        if (singleQ) return [singleQ];
      }
    }

    // 優先排列已到期的錯題，其次依到期時間由近至遠排序
    orderedEntries.sort((a, b) => {
      const aDue = isErrorLogDue(a, now) ? 0 : 1;
      const bDue = isErrorLogDue(b, now) ? 0 : 1;
      if (aDue !== bDue) return aDue - bDue;
      return (a.nextReviewAt || 0) - (b.nextReviewAt || 0);
    });

    const built = orderedEntries
      .map((e) => buildQuestionFromMistakeEntry(e))
      .filter(Boolean);

    if (built.length > 0) {
      return built.slice(0, 8);
    }
  }

  // 情境高亮猜詞快刷模式（長輩／兒童家屬／團隊交班情境）
  if (mode === 'context') {
    const pickedWords = shuffle(VOCAB_BANK).slice(0, 8);
    return pickedWords.map((w) => buildContextHighlightQuestion(w));
  }

  // 每日簽到 (5 題)：2 題字根單字 + 2 題情境高亮猜詞 + 1 題臨床縮寫，自然推進「真正學會」雙軌驗證
  if (mode === 'daily') {
    const pickedWords = shuffle(VOCAB_BANK).slice(0, 4);
    const wordQs = pickedWords.slice(0, 2).map(buildWordMorphemeQuestion);
    const ctxQs = pickedWords.slice(2, 4).map(buildContextHighlightQuestion);
    const abbrPicked = shuffle(ABBR_BANK)[0];
    const abbrDistractors = shuffle(
      ABBR_BANK.filter((x) => x.id !== abbrPicked.id).map((x) => x.zh)
    ).slice(0, 3);
    const abbrOpts = shuffle([abbrPicked.zh, ...abbrDistractors]);
    const abbrQ = {
      id: `abbr-${abbrPicked.abbr}`,
      tag: `臨床縮寫 · ${abbrPicked.category}`,
      audio: abbrPicked.full.replace(/\(.*?\)/g, '').trim(),
      prompt: `病歷高頻縮寫「${abbrPicked.abbr}」(${abbrPicked.full}) 代表什麼意思？`,
      options: abbrOpts,
      ans: abbrOpts.indexOf(abbrPicked.zh),
      exp: `${abbrPicked.abbr} = ${abbrPicked.zh}。例句：${abbrPicked.example}`,
      err: {
        id: `abbr-${abbrPicked.abbr}`,
        type: '臨床縮寫',
        refId: abbrPicked.id,
        title: `${abbrPicked.abbr} (${abbrPicked.zh})`,
        detail: `${abbrPicked.full} — ${abbrPicked.tip}`
      }
    };
    return shuffle([...wordQs, ...ctxQs, abbrQ]);
  }

  // 極速快刷 (10 題)：混合字根單字、情境高亮猜詞與臨床縮寫
  const pickedForSprint = shuffle(VOCAB_BANK).slice(0, 8);
  const wordSprint = pickedForSprint.slice(0, 4).map(buildWordMorphemeQuestion);
  const ctxSprint = pickedForSprint.slice(4, 8).map(buildContextHighlightQuestion);
  const abbrSprint = shuffle(ABBR_BANK)
    .slice(0, 2)
    .map((a) => {
      const distractors = shuffle(ABBR_BANK.filter((x) => x.id !== a.id).map((x) => x.zh)).slice(0, 3);
      const options = shuffle([a.zh, ...distractors]);
      return {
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
          refId: a.id,
          title: `${a.abbr} (${a.zh})`,
          detail: `${a.full} — ${a.tip}`
        }
      };
    });

  return shuffle([...wordSprint, ...ctxSprint, ...abbrSprint]);
}

export function toggleSelfQuizBuilder() {
  selfQuizOpen = !selfQuizOpen;
  if (selfQuizOpen) {
    dailyQuiz.active = false;
    duelState.active = false;
  }
  renderDailyQuizArena();
  refreshIcons();
}

export function setSelfQuizOption(key, val) {
  selfQuizConfig[key] = key === 'count' ? Number(val) : String(val);
  renderDailyQuizArena();
  refreshIcons();
}

export function launchSelfQuiz() {
  const candidates = VOCAB_BANK.filter((w) => {
    const matchLv = selfQuizConfig.level === 'all' || String(w.level) === selfQuizConfig.level;
    const matchDept = selfQuizConfig.dept === '全部' || w.department === selfQuizConfig.dept;
    return matchLv && matchDept;
  });

  if (candidates.length === 0) {
    showToast('此篩選條件下沒有可用單字，請放寬分級或科別篩選', 'warning');
    return;
  }

  const picked = shuffle(candidates).slice(0, selfQuizConfig.count);
  const questions = picked.map((w, i) => {
    if (selfQuizConfig.track === 'word') return buildWordMorphemeQuestion(w);
    if (selfQuizConfig.track === 'context') return buildContextHighlightQuestion(w);
    // 雙軌混合：優先挑選該單字尚未通過的軌道，加速達成「真正學會」
    const st = getWordLearningStatus(w.id);
    if (!st.wordPassed && st.contextPassed) return buildWordMorphemeQuestion(w);
    if (st.wordPassed && !st.contextPassed) return buildContextHighlightQuestion(w);
    return i % 2 === 0 ? buildWordMorphemeQuestion(w) : buildContextHighlightQuestion(w);
  });

  selfQuizOpen = false;
  startDailyQuiz('self', null, questions);
}

/**
 * 由單字庫單字卡一鍵發起「雙軌驗證測驗」（字根單字題＋情境高亮題）
 */
export function startSingleWordVerifyQuiz(wordId) {
  const w = VOCAB_BANK.find((x) => x.id === wordId);
  if (!w) return;
  markWordViewed(w.id);

  const st = getWordLearningStatus(w.id);
  const questions = [];
  if (!st.wordPassed || st.verified) questions.push(buildWordMorphemeQuestion(w));
  if (!st.contextPassed || st.verified) questions.push(buildContextHighlightQuestion(w));

  selfQuizOpen = false;
  requestTabSwitch('practice');
  startDailyQuiz('verify', null, questions);
  const arenaEl = document.getElementById('quiz-arena');
  if (arenaEl && typeof arenaEl.scrollIntoView === 'function') {
    arenaEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

export function startDailyQuiz(mode, focusErrorId = null, customQuestions = null) {
  if (mode === 'mistakes' && appState.errorLog.length === 0) {
    showToast('目前錯題本沒有待複習題目，已為您開啟每日綜合練習！', 'info');
    mode = 'daily';
  }

  selfQuizOpen = false;
  stopDuelTimer();
  duelState.active = false;
  duelState.view = 'idle';
  if (dailyQuiz.timer) clearInterval(dailyQuiz.timer);
  dailyQuiz = {
    active: true,
    mode,
    questions: generateCombinedPool(mode, focusErrorId, customQuestions),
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

export function startMistakeSingleQuiz(errorId) {
  if (!errorId) return;
  startDailyQuiz('mistakes', errorId);
  const arenaEl = document.getElementById('quiz-arena');
  if (arenaEl && typeof arenaEl.scrollIntoView === 'function') {
    arenaEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

export function endDailyQuiz() {
  if (dailyQuiz.timer) clearInterval(dailyQuiz.timer);
  dailyQuiz.active = false;
  renderPracticeModule();
  refreshIcons();
}

function renderDailyQuizArena() {
  const el = document.getElementById('quiz-arena');
  const launcherEl = document.getElementById('practice-mode-launcher');
  const isBusy = Boolean(dailyQuiz.active || duelState.active || selfQuizOpen);
  if (launcherEl) {
    launcherEl.classList.toggle('hidden', isBusy);
  }
  if (el) {
    el.classList.toggle('hidden', !isBusy && !(dailyQuiz.questions.length > 0 && dailyQuiz.idx > 0));
  }

  if (duelState.active) {
    if (duelState.view === 'play') renderConfusableDuel();
    else if (duelState.view === 'summary') renderConfusableDuelSummary();
    else if (duelState.view === 'reference') renderConfusableReference();
    return;
  }
  if (!dailyQuiz.active) {
    if (selfQuizOpen) {
      const levels = [
        { id: 'all', label: '全部 Level' },
        { id: '1', label: 'Lv.1 基礎' },
        { id: '2', label: 'Lv.2 專科' },
        { id: '3', label: 'Lv.3 進階' }
      ];
      const tracks = [
        { id: 'both', label: '雙軌混合（推薦）', desc: '自動補足未通過軌道，加速解鎖「真正學會」' },
        { id: 'word', label: '字根／單字題', desc: '檢驗字源拆解與專科術語中英對應' },
        { id: 'context', label: '情境高亮猜詞題', desc: '從長輩／兒童家屬衛教情境推論字義與白話說法' }
      ];
      const counts = [5, 10, 15];
      const matchingPoolCount = VOCAB_BANK.filter(
        (w) =>
          (selfQuizConfig.level === 'all' || String(w.level) === selfQuizConfig.level) &&
          (selfQuizConfig.dept === '全部' || w.department === selfQuizConfig.dept)
      ).length;

      el.innerHTML = `
        <div class="space-y-5 fade-in">
          <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h2 class="font-bold text-base text-slate-900">🎛️ 學生自我出題產生器</h2>
              <p class="text-xs text-slate-500 mt-0.5">依程度與專科自由組卷，同時通過「字根單字題＋情境應用題」各 1 次即可驗證為「真正學會」</p>
            </div>
            <button onclick="toggleSelfQuizBuilder()" class="text-xs font-semibold text-slate-400 hover:text-slate-700 cursor-pointer">關閉</button>
          </div>

          <div class="space-y-2">
            <div class="text-xs font-bold text-slate-700">1. 選擇分級程度 (Level 1–3)</div>
            <div class="flex flex-wrap gap-2">
              ${levels
                .map(
                  (lv) => `
                    <button onclick="setSelfQuizOption('level', '${lv.id}')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      selfQuizConfig.level === lv.id
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                    }">${lv.label}</button>
                  `
                )
                .join('')}
            </div>
          </div>

          <div class="space-y-2">
            <div class="text-xs font-bold text-slate-700">2. 選擇臨床專科</div>
            <div class="flex flex-wrap gap-1.5">
              ${DEPARTMENTS.map(
                (d) => `
                  <button onclick="setSelfQuizOption('dept', '${d}')" class="px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    selfQuizConfig.dept === d
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                  }">${d}</button>
                `
              ).join('')}
            </div>
          </div>

          <div class="space-y-2">
            <div class="text-xs font-bold text-slate-700">3. 選擇檢核題型</div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              ${tracks
                .map(
                  (t) => `
                    <button onclick="setSelfQuizOption('track', '${t.id}')" class="text-left p-3 rounded-xl border transition cursor-pointer ${
                      selfQuizConfig.track === t.id
                        ? 'bg-teal-50 border-teal-500 text-teal-950'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                    }">
                      <div class="text-xs font-extrabold">${t.label}</div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${t.desc}</div>
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold text-slate-700">題數：</span>
              ${counts
                .map(
                  (cnt) => `
                    <button onclick="setSelfQuizOption('count', ${cnt})" class="px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      selfQuizConfig.count === cnt
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }">${cnt} 題</button>
                  `
                )
                .join('')}
              <span class="text-[11px] text-slate-400 ml-1">（符合題庫共 ${matchingPoolCount} 詞）</span>
            </div>
            <button onclick="launchSelfQuiz()" class="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-bold transition cursor-pointer">
              立即出題開測 →
            </button>
          </div>
        </div>
      `;
      return;
    }

    const dueNow = getDueErrorCount();
    const summary =
      dailyQuiz.questions.length > 0 && dailyQuiz.idx > 0
        ? `<div class="p-4 rounded-xl bg-teal-50 border border-teal-100 text-sm font-bold text-teal-800">🏁 上回練習結算：獲得 ${dailyQuiz.score} XP（連擊 x${dailyQuiz.combo}）</div>`
        : '';
    el.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
          <h2 class="font-bold text-base text-slate-900">準備好開始今日臨床綜合練習了嗎？</h2>
          <p class="text-xs sm:text-sm text-slate-500">整合「字根單字題」與「長輩／兒童家屬高亮情境題」，兩者皆答對 1 次即解鎖「🎓 真正學會」！${dueNow > 0 ? `<strong class="text-rose-600">（目前有 ${dueNow} 題錯題已到期應複習）</strong>` : ''}</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button onclick="startDailyQuiz('context')" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer">
            🌟 情境高亮猜詞
          </button>
          <button onclick="toggleSelfQuizBuilder()" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold cursor-pointer">
            🎛️ 自我出題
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

  const safeAudio = String(q.audio || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");

  el.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">第 ${dailyQuiz.idx + 1} / ${dailyQuiz.questions.length} 題</span>
          <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">${escapeHtml(q.tag)}</span>
          ${dailyQuiz.mode === 'sprint' ? `<span id="quiz-timer" class="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">${formatTime(dailyQuiz.timeLeft)}</span>` : ''}
          ${dailyQuiz.combo >= 2 ? `<span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold">🔥 Combo x${dailyQuiz.combo}</span>` : ''}
        </div>
        <button onclick="endDailyQuiz()" class="text-xs text-slate-400 hover:text-rose-600 font-semibold cursor-pointer">結束練習</button>
      </div>

      ${
        q.contextHtml
          ? `
            <div class="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="px-2.5 py-0.5 rounded-lg border text-xs font-bold ${q.contextAudienceCls || 'bg-amber-50 text-amber-800 border-amber-200'}">${escapeHtml(q.contextAudienceLabel || '臨床情境')}</span>
                <div class="flex items-center gap-1.5">
                  <button onclick="speakUS('${safeAudio}', 0.92)" class="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer">
                    <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> 朗讀情境
                  </button>
                  <button onclick="speakUS('${safeAudio}', 0.68)" class="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-slate-200 text-amber-700 text-[11px] font-bold cursor-pointer">
                    慢速 0.68x
                  </button>
                </div>
              </div>
              <p class="text-sm sm:text-base text-slate-900 leading-relaxed font-medium">${q.contextHtml}</p>
            </div>
          `
          : ''
      }

      <div class="flex items-start justify-between gap-3">
        <h3 class="text-base sm:text-lg font-bold text-slate-900 leading-snug">${escapeHtml(q.prompt)}</h3>
        ${
          !q.contextHtml
            ? `<button onclick="speakUS('${safeAudio}', 0.95)" class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-600 hover:text-teal-700 flex items-center justify-center shrink-0 cursor-pointer" title="聽發音">
                 <i data-lucide="volume-2" class="w-4 h-4"></i>
               </button>`
            : ''
        }
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        ${q.options
          .map(
            (opt, i) => `
              <button onclick="submitDailyQuizAns(${i})" class="dq-opt text-left p-3.5 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/40 text-sm font-semibold text-slate-800 transition cursor-pointer">
                <span class="text-slate-400 mr-2">${String.fromCharCode(65 + i)}.</span>${escapeHtml(opt)}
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

  let reviewProgressNote = '';
  if (ok) {
    appState.totalCorrect += 1;
    dailyQuiz.combo += 1;
    const xpGain = 15 + (dailyQuiz.combo >= 3 ? 5 : 0);
    dailyQuiz.score += xpGain;
    awardXP(xpGain, dailyQuiz.combo >= 3 ? '答對 + 連擊獎勵' : '答對題目');

    // 雙軌驗證：「字根／單字題」與「情境應用題」各通過 1 次即正式解鎖「真正學會」
    if (q.wordId && q.verifyTrack) {
      const vRes = recordWordVerification(q.wordId, q.verifyTrack);
      if (vRes?.justVerified) {
        reviewProgressNote += `<div class="mt-1.5 text-xs font-extrabold text-emerald-800">🎓 雙軌驗證達成！（字根題 ✓ ＋ 情境題 ✓）此單字正式升級為「真正學會」(+25 XP)</div>`;
      } else if (vRes && !vRes.isVerified) {
        const missingTrack = vRes.wordPassed ? '情境應用題' : '字根／單字題';
        reviewProgressNote += `<div class="mt-1.5 text-xs font-bold text-teal-700">📌 驗證進度 1/2（字根題 ${vRes.wordPassed ? '✓' : '○'} · 情境題 ${vRes.contextPassed ? '✓' : '○'}）：再通過 1 次「${missingTrack}」即真正學會！</div>`;
      }
    }

    const errRes = recordErrorLogAnswer(q.err.id, true);
    if (errRes?.status === 'removed') {
      reviewProgressNote += `<div class="mt-1.5 text-xs font-bold text-emerald-700">🎉 本題已連續答對 ${ERROR_REMOVE_STREAK_TARGET} 次，正式從錯題本移出！</div>`;
    } else if (errRes?.status === 'progressed') {
      reviewProgressNote += `<div class="mt-1.5 text-xs font-bold text-teal-700">📈 錯題連對進度：${errRes.consecutiveCorrect} / ${ERROR_REMOVE_STREAK_TARGET} 次（推進至「${errRes.stage}」階段，再答對 1 次即移出錯題本）</div>`;
    }
  } else {
    dailyQuiz.combo = 0;
    if (q.wordId) markWordViewed(q.wordId);
    addErrorLog(q.err);
    reviewProgressNote = `<div class="mt-1.5 text-xs font-bold text-rose-700">⏱️ 已記錄答錯時間並重設為「20分鐘」複習階段（連對進度歸零：0 / ${ERROR_REMOVE_STREAK_TARGET}）</div>`;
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
    <div>
      <strong>${ok ? '✓ 答對了！' : '✕ 答錯（已收錄錯題本）'}</strong>
      <div class="text-xs mt-0.5">${escapeHtml(q.exp)}</div>
      ${reviewProgressNote}
    </div>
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
    recordErrorLogAnswer(q.pair.id, true);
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
        <button onclick="openConfusableReference()" class="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-bold cursor-pointer">查看全部 ${CONFUSABLE_PAIRS.length} 組對照</button>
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
          <h2 class="font-bold text-base text-slate-900">臨床 ${CONFUSABLE_PAIRS.length} 組高頻易混淆術語對照表</h2>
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
// 艾賓浩斯遺忘曲線錯題本渲染（含答錯時間戳記、4 階段標記與連續答對 2 次移出進度）
// -------------------------------------------------------------------------
export function renderErrorLog() {
  const countEl = document.getElementById('error-count-label');
  const dueCountEl = document.getElementById('error-due-count-label');
  const duePillEl = document.getElementById('error-due-pill');
  const grid = document.getElementById('error-notebook-grid');
  if (!countEl || !grid) return;

  const now = Date.now();
  const dueCount = getDueErrorCount(now);
  countEl.textContent = String(appState.errorLog.length);
  if (dueCountEl) dueCountEl.textContent = String(dueCount);
  if (duePillEl) duePillEl.classList.toggle('hidden', dueCount <= 0);

  if (appState.errorLog.length === 0) {
    grid.innerHTML = `<div class="col-span-full p-6 rounded-xl bg-slate-50 text-center text-xs text-slate-400">目前沒有待複習的錯題，保持得很棒！</div>`;
    return;
  }

  grid.innerHTML = appState.errorLog
    .map((e) => {
      const dueInfo = formatDueCountdown(e, now);
      const streak = Math.min(ERROR_REMOVE_STREAK_TARGET, Number(e.consecutiveCorrect) || 0);
      const safeIdJs = String(e.id).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

      const stageRailHtml = EBBINGHAUS_STAGES.map((st) => {
        const isCurrent = (e.stage || '20分鐘') === st.stage;
        return `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${
          isCurrent
            ? 'bg-amber-500 text-white'
            : 'bg-white border border-slate-200 text-slate-400'
        }">${st.stage}</span>`;
      }).join('<span class="text-slate-300 text-[10px]">→</span>');

      const streakDotsHtml = Array.from({ length: ERROR_REMOVE_STREAK_TARGET })
        .map(
          (_, idx) =>
            `<span class="w-2.5 h-2.5 rounded-full inline-block ${
              idx < streak ? 'bg-emerald-500' : 'bg-slate-200'
            }"></span>`
        )
        .join('');

      return `
        <div class="p-4 rounded-xl border flex flex-col justify-between gap-3 ${
          dueInfo.due
            ? 'bg-rose-50/40 border-rose-200/90'
            : 'bg-slate-50 border-slate-200/70'
        }">
          <div class="space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
              <span class="font-bold text-rose-600">${escapeHtml(e.type)}</span>
              <span class="px-2 py-0.5 rounded-full font-bold ${
                dueInfo.due
                  ? 'bg-rose-100 text-rose-700 border border-rose-200'
                  : 'bg-slate-200/70 text-slate-600'
              }">${dueInfo.label}</span>
            </div>

            <div class="font-bold text-sm text-slate-900 break-words">${escapeHtml(e.title)}</div>
            <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(e.detail)}</p>

            <!-- 遺忘曲線 4 階段與答錯時間戳記 -->
            <div class="pt-1 space-y-1.5">
              <div class="flex flex-wrap items-center gap-1">
                <span class="text-[10px] font-semibold text-slate-400 mr-0.5">複習階段：</span>
                ${stageRailHtml}
              </div>
              <div class="text-[11px] font-mono text-slate-400">
                答錯時間：${formatErrorTimestamp(e.timestamp)}
              </div>
            </div>
          </div>

          <div class="pt-2.5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5 text-[11px] font-bold ${
              streak > 0 ? 'text-emerald-700' : 'text-slate-500'
            }">
              <span class="inline-flex items-center gap-1">${streakDotsHtml}</span>
              <span>連對 ${streak} / ${ERROR_REMOVE_STREAK_TARGET} 次移出</span>
            </div>
            <button type="button" onclick="startMistakeSingleQuiz('${safeIdJs}')"
              class="touch-target px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-teal-700 text-white text-xs font-bold transition cursor-pointer">
              🎯 複習此題
            </button>
          </div>
        </div>
      `;
    })
    .join('');
}

// 註冊錯題本更新回呼
setErrorLogChangeHandler(renderErrorLog);
