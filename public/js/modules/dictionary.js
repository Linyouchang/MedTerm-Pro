// =========================================================================
// 功能模組 6：醫學字典查詢 (A-Z 整合檢索 + 即時字根智慧拆解引擎)
// =========================================================================

import { VOCAB_BANK, MORPHEME_CHEATSHEET } from '../data/vocabData.js';
import { ABBR_BANK } from '../data/clinicalData.js';
import { refreshIcons } from '../utils.js';

const dictState = {
  type: 'all', // 'all' | 'vocab' | 'morpheme' | 'abbr'
  letter: 'ALL'
};

function getUnifiedDictionaryEntries() {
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
      morphemeLine: w.morphemes.map((m) => `${m.part} (${m.meaning.split(' ')[0]})`).join(' + '),
      speakText: w.term,
      searchBlob: `${w.term} ${w.chinese} ${w.department} ${w.morphemes.map((m) => m.part + ' ' + m.meaning).join(' ')} ${w.clinicalTip}`.toLowerCase()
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
      speakText: a.full.replace(/\(.*?\)/g, '').trim(),
      searchBlob: `${a.abbr} ${a.full} ${a.zh} ${a.category} ${a.example} ${a.tip}`.toLowerCase()
    });
  });

  return entries.sort((a, b) => a.sortKey.localeCompare(b.sortKey));
}

export function renderDictionaryModule() {
  const total = VOCAB_BANK.length + MORPHEME_CHEATSHEET.length + ABBR_BANK.length;
  const totalEl = document.getElementById('dict-total-entries');
  if (totalEl) totalEl.textContent = `共收錄 ${total} 筆詞條`;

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
  renderDictionaryModule();
}

export function setDictionaryLetter(letter) {
  dictState.letter = letter;
  renderDictionaryModule();
}

export function quickDictSearch(term) {
  const input = document.getElementById('dict-search-input');
  if (!input) return;
  input.value = term;
  dictState.letter = 'ALL';
  dictState.type = 'all';
  renderDictionaryModule();
}

export function clearDictionarySearch() {
  const input = document.getElementById('dict-search-input');
  if (input) input.value = '';
  dictState.letter = 'ALL';
  onDictionarySearchInput();
}

export function onDictionarySearchInput() {
  const val = (document.getElementById('dict-search-input')?.value || '').trim();
  const clearBtn = document.getElementById('btn-dict-clear');
  if (clearBtn) clearBtn.classList.toggle('hidden', !val);
  if (val) dictState.letter = 'ALL';
  renderDictionaryResults();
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

export function renderDictionaryResults() {
  const rawQuery = (document.getElementById('dict-search-input')?.value || '').trim();
  const q = rawQuery.toLowerCase();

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
            <span class="font-mono font-extrabold text-base text-slate-900">${rawQuery}</span>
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

  const all = getUnifiedDictionaryEntries();
  const filtered = all.filter((item) => {
    const matchType = dictState.type === 'all' || item.entryType === dictState.type;
    const matchLetter = dictState.letter === 'ALL' || item.sortKey.startsWith(dictState.letter);
    const matchQuery = !q || item.searchBlob.includes(q);
    return matchType && matchLetter && matchQuery;
  });

  document.getElementById('dict-result-count').textContent = `顯示 ${filtered.length} 筆結果`;
  const grid = document.getElementById('dict-results-grid');

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
        <div class="text-2xl">🔍</div>
        <div class="text-sm font-bold text-slate-700">詞庫中找不到直接對應「${rawQuery}」的條目</div>
        <p class="text-xs text-slate-400">可嘗試輸入字根（如 cardio, nephr, -itis）或切換上方分類篩選。</p>
      </div>
    `;
    refreshIcons();
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const badge =
        item.entryType === 'vocab'
          ? '<span class="px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 text-[10px] font-bold">醫學單字</span>'
          : item.entryType === 'morpheme'
            ? '<span class="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[10px] font-bold">醫學字根</span>'
            : '<span class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[10px] font-bold">臨床縮寫</span>';

      const actionBtn =
        item.entryType === 'vocab'
          ? `<button onclick="jumpToMorpheme('${item.id}')" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-teal-700 text-white text-[11px] font-bold transition cursor-pointer">積木拆解</button>`
          : item.entryType === 'morpheme'
            ? `<button onclick="jumpToCheatSheetMorpheme('${item.id}')" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition cursor-pointer">反查同源詞</button>`
            : `<button onclick="jumpToClinicalAbbr()" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold transition cursor-pointer">前往縮寫庫</button>`;

      const safeSpeak = item.speakText.replace(/'/g, "\\'");
      return `
        <div class="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col justify-between gap-3 hover:border-teal-300 transition">
          <div class="space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  ${badge}
                  <span class="${item.entryType === 'vocab' ? 'font-bold' : 'font-mono font-extrabold'} text-base text-slate-900">${item.key}</span>
                  <span class="text-sm font-bold text-teal-700">${item.zh}</span>
                </div>
                <div class="text-[11px] text-slate-400 font-mono mt-0.5 truncate">${item.sub}</div>
              </div>
              <button onclick="speakUS('${safeSpeak}', 0.92)" class="w-8 h-8 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-600 hover:text-teal-700 flex items-center justify-center shrink-0 transition cursor-pointer" title="美式發音">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
              </button>
            </div>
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

  refreshIcons();
}
