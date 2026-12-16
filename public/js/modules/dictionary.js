// =========================================================================
// 功能模組 6：醫學字典查詢 (A-Z 整合檢索 + 即時字根智慧拆解 + 最近查詢紀錄)
// =========================================================================

import { VOCAB_BANK, MORPHEME_CHEATSHEET, LEVEL_META } from '../data/vocabData.js';
import { ABBR_BANK } from '../data/clinicalData.js';
import { refreshIcons } from '../utils.js';

export const DICT_RECENT_STORAGE_KEY = 'medterm_pro_v4_dict_recent';
const DICT_PAGE_SIZE = 30;
const MAX_RECENT_SEARCHES = 10;

const dictState = {
  type: 'all', // 'all' | 'vocab' | 'morpheme' | 'abbr'
  letter: 'ALL',
  browseAll: false,
  visibleLimit: DICT_PAGE_SIZE
};

let recentSaveTimer = null;
let cachedEntries = null;

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function loadRecentDictSearches() {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(DICT_RECENT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x) => typeof x === 'string' && x.trim().length > 0).slice(0, MAX_RECENT_SEARCHES)
      : [];
  } catch (e) {
    return [];
  }
}

export function saveRecentDictSearch(term) {
  const clean = String(term || '').trim();
  if (clean.length < 2) return;
  try {
    if (typeof localStorage === 'undefined') return;
    const prev = loadRecentDictSearches().filter(
      (item) => item.toLowerCase() !== clean.toLowerCase()
    );
    const next = [clean, ...prev].slice(0, MAX_RECENT_SEARCHES);
    localStorage.setItem(DICT_RECENT_STORAGE_KEY, JSON.stringify(next));
  } catch (e) {
    // Ignore storage errors
  }
}

export function removeRecentDictSearch(term) {
  const target = String(term || '').trim().toLowerCase();
  try {
    if (typeof localStorage === 'undefined') return;
    const next = loadRecentDictSearches().filter((x) => x.toLowerCase() !== target);
    localStorage.setItem(DICT_RECENT_STORAGE_KEY, JSON.stringify(next));
  } catch (e) {
    // Ignore storage errors
  }
  renderDictionaryResults();
}

export function clearRecentDictSearches() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(DICT_RECENT_STORAGE_KEY);
    }
  } catch (e) {
    // Ignore storage errors
  }
  renderDictionaryResults();
}

function getUnifiedDictionaryEntries() {
  if (cachedEntries) return cachedEntries;

  const entries = [];
  VOCAB_BANK.forEach((w) => {
    entries.push({
      entryType: 'vocab',
      id: w.id,
      key: w.term,
      sortKey: w.term.toUpperCase(),
      zh: w.chinese,
      sub: `${w.ipa} · ${w.department}`,
      desc: w.clinicalTip,
      extra: w.exampleSentence,
      level: w.level || 1,
      plainZh: w.plainTerm?.zh || '',
      plainEn: w.plainTerm?.en || '',
      morphemeLine: w.morphemes.map((m) => `${m.part} (${m.meaning.split(' ')[0]})`).join(' + '),
      speakText: w.term,
      searchBlob: `${w.term} ${w.chinese} ${w.department} ${w.plainTerm?.zh || ''} ${w.plainTerm?.en || ''} ${w.morphemes.map((m) => m.part + ' ' + m.meaning).join(' ')} ${w.clinicalTip}`.toLowerCase()
    });
  });

  MORPHEME_CHEATSHEET.forEach((m) => {
    const typeZh =
      m.type === 'prefix' ? '字首 Prefix' : m.type === 'root' ? '字根 Root' : '字尾 Suffix';
    const alphaLetter = m.part.replace(/[^a-zA-Z]/g, '').toUpperCase();
    entries.push({
      entryType: 'morpheme',
      id: m.id,
      key: m.part,
      sortKey: alphaLetter || m.part.toUpperCase(),
      zh: m.zh,
      sub: `${typeZh} · ${m.origin}`,
      desc: m.en,
      extra: `常見衍生詞：${m.extras.join('、')}`,
      morphemeType: m.type,
      speakText: m.extras[0] ? m.extras[0].split(' ')[0] : m.part.replace(/-/g, ''),
      searchBlob: `${m.part} ${m.zh} ${m.en} ${m.origin} ${m.keys.join(' ')} ${m.extras.join(' ')}`.toLowerCase()
    });
  });

  ABBR_BANK.forEach((a) => {
    entries.push({
      entryType: 'abbr',
      id: a.id,
      key: a.abbr,
      sortKey: a.abbr.replace(/[^a-zA-Z]/g, '').toUpperCase(),
      zh: a.zh,
      sub: `${a.full} · ${a.category}`,
      desc: a.tip,
      extra: `${a.example}（${a.exampleZh}）`,
      jciHighRisk: Boolean(a.jciHighRisk),
      jciWarning: a.jciWarning || '',
      speakText: a.full.replace(/\(.*?\)/g, '').trim(),
      searchBlob: `${a.abbr} ${a.full} ${a.zh} ${a.category} ${a.example} ${a.tip} ${a.jciHighRisk ? 'jci 高風險 ' + a.jciWarning : ''}`.toLowerCase()
    });
  });

  cachedEntries = entries.sort((a, b) => a.sortKey.localeCompare(b.sortKey));
  return cachedEntries;
}

export function renderDictionaryModule() {
  const total = VOCAB_BANK.length + MORPHEME_CHEATSHEET.length + ABBR_BANK.length;
  const totalEl = document.getElementById('dict-total-entries');
  if (totalEl) totalEl.textContent = `共收錄 ${total} 筆詞條`;

  const inputEl = document.getElementById('dict-search-input');
  if (inputEl && !inputEl.dataset.keybound) {
    inputEl.dataset.keybound = '1';
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = inputEl.value.trim();
        if (val.length >= 2) saveRecentDictSearch(val);
      }
    });
  }

  const filters = [
    { id: 'all', label: `全部 (${total})` },
    { id: 'vocab', label: `醫學單字 (${VOCAB_BANK.length})` },
    { id: 'morpheme', label: `字根字首字尾 (${MORPHEME_CHEATSHEET.length})` },
    { id: 'abbr', label: `臨床縮寫 (${ABBR_BANK.length})` }
  ];
  document.getElementById('dict-type-filters').innerHTML = filters
    .map(
      (f) => `
        <button onclick="setDictionaryType('${f.id}')"
          class="px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
            dictState.type === f.id
              ? 'bg-slate-900 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
          }">${f.label}</button>
      `
    )
    .join('');

  const letters = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
  document.getElementById('dict-az-rail').innerHTML = letters
    .map(
      (L) => `
        <button onclick="setDictionaryLetter('${L}')"
          class="px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 transition cursor-pointer ${
            dictState.letter === L
              ? 'bg-teal-600 text-white'
              : 'bg-slate-50 text-slate-500 hover:bg-slate-200/70'
          }">${L === 'ALL' ? 'A–Z 全部' : L}</button>
      `
    )
    .join('');

  renderDictionaryResults();
}

export function setDictionaryType(type) {
  dictState.type = type;
  dictState.visibleLimit = DICT_PAGE_SIZE;
  if (type === 'all' && dictState.letter === 'ALL') {
    dictState.browseAll = false;
  }
  renderDictionaryModule();
}

export function setDictionaryLetter(letter) {
  dictState.letter = letter;
  dictState.visibleLimit = DICT_PAGE_SIZE;
  if (letter === 'ALL' && dictState.type === 'all') {
    dictState.browseAll = false;
  }
  renderDictionaryModule();
}

export function browseAllDictionary() {
  dictState.browseAll = true;
  dictState.visibleLimit = DICT_PAGE_SIZE;
  renderDictionaryResults();
}

export function loadMoreDictionaryResults() {
  dictState.visibleLimit += DICT_PAGE_SIZE;
  renderDictionaryResults();
}

export function quickDictSearch(term) {
  const input = document.getElementById('dict-search-input');
  if (!input) return;
  input.value = term;
  saveRecentDictSearch(term);
  const clearBtn = document.getElementById('btn-dict-clear');
  if (clearBtn) clearBtn.classList.toggle('hidden', !term.trim());
  dictState.letter = 'ALL';
  dictState.type = 'all';
  dictState.visibleLimit = DICT_PAGE_SIZE;
  renderDictionaryModule();
}

export function clearDictionarySearch() {
  clearTimeout(recentSaveTimer);
  const input = document.getElementById('dict-search-input');
  if (input) input.value = '';
  dictState.letter = 'ALL';
  dictState.type = 'all';
  dictState.browseAll = false;
  dictState.visibleLimit = DICT_PAGE_SIZE;
  const clearBtn = document.getElementById('btn-dict-clear');
  if (clearBtn) clearBtn.classList.add('hidden');
  renderDictionaryModule();
}

export function onDictionarySearchInput() {
  const val = (document.getElementById('dict-search-input')?.value || '').trim();
  const clearBtn = document.getElementById('btn-dict-clear');
  if (clearBtn) clearBtn.classList.toggle('hidden', !val);
  dictState.visibleLimit = DICT_PAGE_SIZE;
  if (val) {
    dictState.letter = 'ALL';
  } else {
    dictState.browseAll = false;
  }
  renderDictionaryResults();

  clearTimeout(recentSaveTimer);
  if (val.length >= 2) {
    recentSaveTimer = setTimeout(() => {
      const currentVal = (document.getElementById('dict-search-input')?.value || '').trim();
      if (currentVal === val && currentVal.length >= 2) {
        const all = getUnifiedDictionaryEntries();
        const hasHit =
          all.some((it) => it.searchBlob.includes(currentVal.toLowerCase())) ||
          analyzeEnglishMedicalTerm(currentVal).length > 0;
        if (hasHit) saveRecentDictSearch(currentVal);
      }
    }, 800);
  }
}

function analyzeEnglishMedicalTerm(rawQuery) {
  const clean = rawQuery.trim().toLowerCase().replace(/[^a-z]/g, '');
  if (clean.length < 4) return [];
  const hits = [];

  MORPHEME_CHEATSHEET.forEach((m) => {
    for (const k of m.keys) {
      const lk = k.toLowerCase();
      if (lk === 'a-' || lk === 'an-') continue;
      const token = lk.replace(/-/g, '');
      if (token.length < 3) continue;

      if (m.type === 'prefix' && clean.startsWith(token)) {
        hits.push({ ...m, pos: 0, matchedToken: token });
        break;
      } else if (m.type === 'suffix' && clean.endsWith(token)) {
        hits.push({ ...m, pos: clean.length - token.length, matchedToken: token });
        break;
      } else if (m.type === 'root' && clean.includes(token)) {
        hits.push({ ...m, pos: clean.indexOf(token), matchedToken: token });
        break;
      }
    }
  });

  const unique = [];
  const seen = new Set();
  hits
    .sort((a, b) => a.pos - b.pos)
    .forEach((h) => {
      if (!seen.has(h.id)) {
        seen.add(h.id);
        unique.push(h);
      }
    });
  return unique;
}

function renderEmptyDictionaryGuide(gridEl, resultCountEl) {
  if (resultCountEl) resultCountEl.classList.add('hidden');
  const recents = loadRecentDictSearches();
  const totalCount = VOCAB_BANK.length + MORPHEME_CHEATSHEET.length + ABBR_BANK.length;

  const recentSectionHtml =
    recents.length > 0
      ? `
        <div class="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 text-xs font-bold text-slate-700">
              <i data-lucide="history" class="w-4 h-4 text-teal-600"></i>
              <span>最近查詢紀錄</span>
            </div>
            <button onclick="clearRecentDictSearches()" class="text-[11px] font-semibold text-slate-400 hover:text-rose-600 transition cursor-pointer">
              清除紀錄
            </button>
          </div>
          <div class="flex flex-wrap gap-2">
            ${recents
              .map((term) => {
                const safeJs = term.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                const safeHtml = escapeHtmlAttr(term);
                return `
                  <span class="inline-flex items-center gap-1 pl-3 pr-1.5 py-1.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200/80 text-xs font-semibold text-slate-700 transition">
                    <button onclick="quickDictSearch('${safeJs}')" class="hover:text-teal-700 cursor-pointer">${safeHtml}</button>
                    <button onclick="removeRecentDictSearch('${safeJs}')" class="w-4 h-4 rounded-md hover:bg-slate-200/70 text-slate-400 hover:text-slate-700 flex items-center justify-center cursor-pointer" title="移除此紀錄">×</button>
                  </span>
                `;
              })
              .join('')}
          </div>
        </div>
      `
      : '';

  gridEl.innerHTML = `
    <div class="col-span-full space-y-4 fade-in">
      ${recentSectionHtml}
      <div class="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 text-xs font-bold">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> 智慧醫學檢索準備就緒
            </div>
            <h2 class="text-base sm:text-lg font-bold text-slate-900 pt-1">請於上方輸入關鍵字，或選擇分類／字母開始查詢</h2>
            <p class="text-xs sm:text-sm text-slate-500">支援中英文模糊比對、臨床縮寫全稱反查，以及陌生英文醫學單字即時字源拆解。</p>
          </div>
          <button onclick="browseAllDictionary()" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer self-start sm:self-center shrink-0">
            <i data-lucide="library" class="w-4 h-4"></i> 瀏覽全部 ${totalCount} 筆詞條
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60 space-y-1">
            <div class="text-xs font-bold text-slate-800">1. 中英文與專科檢索</div>
            <p class="text-[11px] text-slate-500 leading-relaxed">輸入「心內膜炎」、「腎臟」或「Endocarditis」，即時定位單字音標與交班例句。</p>
          </div>
          <div class="p-3.5 rounded-xl bg-indigo-50/50 border border-indigo-100 space-y-1">
            <div class="text-xs font-bold text-indigo-900">2. 陌生長字智慧拆解</div>
            <p class="text-[11px] text-slate-600 leading-relaxed">輸入未收錄的複合醫學字（如 Cholecystolithiasis），自動推論字首、字根、字尾語意。</p>
          </div>
          <div class="p-3.5 rounded-xl bg-amber-50/50 border border-amber-100 space-y-1">
            <div class="text-xs font-bold text-amber-900">3. 病歷縮寫快速判讀</div>
            <p class="text-[11px] text-slate-600 leading-relaxed">輸入「NPO」、「PRN」、「ABG」或切換上方「臨床縮寫」標籤查閱給藥與檢驗縮寫。</p>
          </div>
        </div>
      </div>
    </div>
  `;
  refreshIcons();
}

export function renderDictionaryResults() {
  const rawQuery = (document.getElementById('dict-search-input')?.value || '').trim();
  const q = rawQuery.toLowerCase();
  const resultCountEl = document.getElementById('dict-result-count');
  const grid = document.getElementById('dict-results-grid');

  // Smart Morpheme Auto-Analyzer for English inputs
  const analyzerEl = document.getElementById('dict-auto-analyzer');
  if (/^[a-zA-Z\-]{4,}$/.test(rawQuery)) {
    const detected = analyzeEnglishMedicalTerm(rawQuery);
    if (detected.length > 0) {
      analyzerEl.classList.remove('hidden');
      const inferredSummary = detected.map((d) => d.zh.split('／')[0]).join(' ＋ ');
      analyzerEl.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-bold">✨ 即時字根智慧解析</span>
            <span class="font-mono font-extrabold text-base text-slate-900">${escapeHtmlAttr(rawQuery)}</span>
          </div>
          <button onclick="speakUS('${rawQuery.replace(/'/g, "\\'")}', 0.9)" class="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-bold flex items-center gap-1 cursor-pointer">
            <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> 朗讀此字
          </button>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          ${detected
            .map((d, idx) => {
              const cls =
                d.type === 'prefix'
                  ? 'bg-indigo-100 text-indigo-900 border-indigo-200'
                  : d.type === 'root'
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-200'
                    : 'bg-amber-100 text-amber-900 border-amber-200';
              const plus =
                idx < detected.length - 1 ? '<span class="text-slate-400 font-bold">+</span>' : '';
              return `<button onclick="jumpToCheatSheetMorpheme('${d.id}')" class="px-3 py-1.5 rounded-xl border text-xs font-bold ${cls} hover:opacity-85 transition cursor-pointer">${d.part} <span class="font-semibold opacity-80">${d.zh}</span></button>${plus}`;
            })
            .join('')}
        </div>
        <div class="text-xs text-indigo-900 font-medium">
          💡 字源推論語意：<strong>${inferredSummary}</strong>（點擊上方色塊可前往字根速查表反查同源詞）
        </div>
      `;
    } else {
      analyzerEl.classList.add('hidden');
    }
  } else {
    analyzerEl.classList.add('hidden');
  }

  // 搜尋框為空且未主動篩選分類／字母時：隱藏「顯示 0 筆結果」，改顯示最近查詢紀錄與引導面板
  const isDefaultIdleState =
    !q && dictState.type === 'all' && dictState.letter === 'ALL' && !dictState.browseAll;
  if (isDefaultIdleState) {
    renderEmptyDictionaryGuide(grid, resultCountEl);
    return;
  }

  const all = getUnifiedDictionaryEntries();
  const filtered = all.filter((item) => {
    const matchType = dictState.type === 'all' || item.entryType === dictState.type;
    const matchLetter = dictState.letter === 'ALL' || item.sortKey.startsWith(dictState.letter);
    const matchQuery = !q || item.searchBlob.includes(q);
    return matchType && matchLetter && matchQuery;
  });

  if (filtered.length === 0) {
    if (resultCountEl) resultCountEl.classList.add('hidden');
    grid.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
        <div class="text-2xl">🔍</div>
        <div class="text-sm font-bold text-slate-700">詞庫中找不到直接對應「${escapeHtmlAttr(rawQuery || dictState.letter)}」的條目</div>
        <p class="text-xs text-slate-400">可嘗試輸入字根（如 cardio, nephr, -itis）或切換上方分類篩選。</p>
      </div>
    `;
    refreshIcons();
    return;
  }

  if (resultCountEl) {
    resultCountEl.textContent = `顯示 ${Math.min(dictState.visibleLimit, filtered.length)} / 共 ${filtered.length} 筆結果`;
    resultCountEl.classList.remove('hidden');
  }

  const visibleItems = filtered.slice(0, dictState.visibleLimit);
  const remaining = filtered.length - visibleItems.length;

  const cardsHtml = visibleItems
    .map((item) => {
      const badge =
        item.entryType === 'vocab'
          ? '<span class="px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 text-[10px] font-bold">醫學單字</span>'
          : item.entryType === 'morpheme'
            ? '<span class="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[10px] font-bold">醫學字根</span>'
            : '<span class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[10px] font-bold">臨床縮寫</span>';

      const actionBtn =
        item.entryType === 'vocab'
          ? `<button onclick="jumpToMorpheme('${item.id}')" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-teal-700 text-white text-[11px] font-bold transition cursor-pointer">拆解字根</button>`
          : item.entryType === 'morpheme'
            ? `<button onclick="jumpToCheatSheetMorpheme('${item.id}')" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition cursor-pointer">反查同源詞</button>`
            : `<button onclick="jumpToClinicalAbbr()" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold transition cursor-pointer">前往縮寫庫</button>`;

      const lvBadge =
        item.entryType === 'vocab' && item.level
          ? `<span class="px-1.5 py-0.5 rounded border text-[10px] font-extrabold ${(LEVEL_META[item.level] || LEVEL_META[1]).badgeCls}">Lv.${item.level}</span>`
          : '';
      const safeSpeak = item.speakText.replace(/'/g, "\\'");
      return `
        <div class="bg-white rounded-2xl border ${item.jciHighRisk ? 'border-rose-300 ring-1 ring-rose-100' : 'border-slate-200/80'} p-4 flex flex-col justify-between gap-3 hover:border-teal-300 transition">
          <div class="space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  ${badge}
                  ${lvBadge}
                  ${item.jciHighRisk ? '<span class="px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 border border-rose-200 text-[10px] font-extrabold">🚨 臨床高風險／JCI 警示</span>' : ''}
                  <span class="${item.entryType === 'vocab' ? 'font-bold' : 'font-mono font-extrabold'} text-base text-slate-900">${item.key}</span>
                  <span class="text-sm font-bold text-teal-700">${item.zh}</span>
                </div>
                <div class="text-[11px] text-slate-400 font-mono mt-0.5 truncate">${item.sub}</div>
              </div>
              <button onclick="speakUS('${safeSpeak}', 0.92)" class="w-8 h-8 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-600 hover:text-teal-700 flex items-center justify-center shrink-0 transition cursor-pointer" title="美式發音">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
              </button>
            </div>
            ${item.jciHighRisk ? `<div class="text-[11px] font-medium text-rose-900 bg-rose-50 border border-rose-200 px-2.5 py-1.5 rounded-lg leading-relaxed">⚠️ ${escapeHtmlAttr(item.jciWarning)}</div>` : ''}
            ${item.plainZh ? `<div class="text-[11px] bg-amber-50/70 border border-amber-100 text-amber-950 px-2.5 py-1.5 rounded-lg"><strong class="text-amber-800">💬 對病人白話：</strong>${escapeHtmlAttr(item.plainZh)}</div>` : ''}
            ${item.morphemeLine ? `<div class="text-[11px] font-semibold text-indigo-700 bg-indigo-50/60 px-2.5 py-1.5 rounded-lg">${item.morphemeLine}</div>` : ''}
            <p class="text-xs text-slate-600 leading-relaxed">${item.desc}</p>
            <p class="text-[11px] text-slate-400 leading-relaxed">${item.extra}</p>
          </div>
          <div class="pt-2 border-t border-slate-100 flex items-center justify-end">
            ${actionBtn}
          </div>
        </div>
      `;
    })
    .join('');

  const loadMoreHtml =
    remaining > 0
      ? `
        <div class="col-span-full flex justify-center pt-2">
          <button onclick="loadMoreDictionaryResults()" class="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs sm:text-sm font-bold text-slate-700 transition cursor-pointer shadow-2xs">
            載入更多詞條（剩餘 ${remaining} 筆）
          </button>
        </div>
      `
      : '';

  grid.innerHTML = cardsHtml + loadMoreHtml;
  refreshIcons();
}
