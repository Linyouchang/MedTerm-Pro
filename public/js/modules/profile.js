// =========================================================================
// 功能模組 5：成就檔案 (帳號歸屬、等級進度、簽到月曆、專科魔王挑戰、徽章牆與重置)
// =========================================================================

import { VOCAB_BANK, DEPARTMENTS } from '../data/vocabData.js';
import { ABBR_BANK } from '../data/clinicalData.js';
import {
  appState,
  getActiveUser,
  getLevelInfo,
  calculateStreak,
  getLocalDateKey,
  BADGES,
  checkBadgeUnlocks,
  awardXP,
  addErrorLog
} from '../state.js';
import { shuffle, openModal, closeModal, showToast, refreshIcons } from '../utils.js';

function escapeHtmlBasic(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderAccountBanner() {
  const banner = document.getElementById('profile-account-banner');
  if (!banner) return;

  const user = getActiveUser();
  if (user) {
    const name = escapeHtmlBasic(user.displayName || 'Google 使用者');
    const email = escapeHtmlBasic(user.email || '');
    const avatar = user.photoURL
      ? `<img src="${escapeHtmlBasic(user.photoURL)}" alt="${name}" class="w-9 h-9 rounded-full object-cover border border-teal-200 shrink-0" />`
      : `<span class="w-9 h-9 rounded-full bg-teal-600 text-white text-sm font-bold flex items-center justify-center shrink-0">${name.charAt(0).toUpperCase()}</span>`;

    banner.innerHTML = `
      <div class="flex items-center gap-3 min-w-0">
        ${avatar}
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-bold text-slate-900 truncate">${name}</span>
            <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">☁️ 帳號專屬紀錄同步中</span>
          </div>
          <div class="text-[11px] text-slate-500 truncate">${email || '已綁定專屬雲端經驗值與學習進度'}</div>
        </div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button onclick="signInWithGoogle()" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-700 text-xs font-bold transition cursor-pointer">
          切換帳號
        </button>
        <button onclick="signOutFirebase()" class="px-3 py-1.5 rounded-xl border border-slate-200 hover:border-rose-200 hover:bg-rose-50 text-slate-500 hover:text-rose-600 text-xs font-semibold transition cursor-pointer">
          登出
        </button>
      </div>
    `;
  } else {
    banner.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
          <i data-lucide="user" class="w-4 h-4"></i>
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-bold text-slate-800">本機訪客模式（未登入）</span>
            <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold">僅儲存於此瀏覽器</span>
          </div>
          <div class="text-[11px] text-slate-500">登入不同 Google 帳號即可各自獨立保存經驗值（XP）、簽到天數與學習紀錄</div>
        </div>
      </div>
      <button onclick="signInWithGoogle()" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shrink-0">
        <i data-lucide="cloud" class="w-3.5 h-3.5"></i> 登入專屬帳號
      </button>
    `;
  }
  refreshIcons();
}

export function renderProfileModule() {
  renderAccountBanner();

  const lv = getLevelInfo(appState.xp);
  const streak = calculateStreak(appState.checkinDates);
  const acc =
    appState.totalAnswered > 0
      ? Math.round((appState.totalCorrect / appState.totalAnswered) * 100)
      : 100;

  document.getElementById('profile-level-num').textContent = lv.level;
  document.getElementById('profile-rank-name').textContent = lv.title;
  document.getElementById('profile-total-xp').textContent = appState.xp;
  document.getElementById('profile-xp-bar').style.width = `${lv.pct}%`;
  document.getElementById('profile-next-level-hint').textContent = `距離下一等級還需 ${Math.max(0, lv.nextMin - appState.xp)} XP`;

  document.getElementById('profile-stat-streak').textContent = `${streak} 天`;
  document.getElementById('profile-stat-mastered').textContent = `${appState.masteredIds.length}/${VOCAB_BANK.length}`;
  document.getElementById('profile-stat-abbr').textContent = `${appState.masteredAbbrIds.length}/${ABBR_BANK.length}`;
  document.getElementById('profile-stat-accuracy').textContent = `${acc}%`;

  renderMonthlyCalendar();
  renderDepartmentTracks();
  renderBadgesWall();
}

function renderMonthlyCalendar() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const todayKey = getLocalDateKey(now);

  document.getElementById('calendar-month-title').textContent = `${year} 年 ${month + 1} 月 簽到月曆`;
  document.getElementById('calendar-total-days').textContent = appState.checkinDates.length;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const set = new Set(appState.checkinDates);

  let cells = '';
  for (let i = 0; i < firstDay; i++) cells += `<div></div>`;
  for (let day = 1; day <= daysInMonth; day++) {
    const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const checked = set.has(key);
    const isToday = key === todayKey;
    cells += `
      <div class="aspect-square rounded-xl flex items-center justify-center text-xs font-bold ${
        checked
          ? 'bg-teal-600 text-white'
          : isToday
            ? 'bg-amber-50 text-amber-800 border-2 border-amber-400'
            : 'bg-slate-50 text-slate-500'
      }">${day}</div>
    `;
  }
  document.getElementById('monthly-calendar-grid').innerHTML = cells;
}

function renderDepartmentTracks() {
  const depts = DEPARTMENTS.filter((d) => d !== '全部');
  document.getElementById('dept-progress-list').innerHTML = depts
    .map((d) => {
      const words = VOCAB_BANK.filter((w) => w.department === d);
      const done = words.filter((w) => appState.masteredIds.includes(w.id)).length;
      const pct = words.length > 0 ? Math.round((done / words.length) * 100) : 0;
      const cleared = appState.clearedDepts.includes(d);

      return `
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2 flex flex-col justify-between">
          <div class="flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-bold text-xs sm:text-sm text-slate-900">${d}</span>
                ${cleared ? '<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">👑 已通關</span>' : ''}
              </div>
              <div class="text-[11px] text-slate-500 mt-0.5">${done}/${words.length} 詞 (${pct}%)</div>
            </div>
            <button onclick="openDeptBoss('${d}')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-teal-600 hover:text-white border border-slate-200 text-[11px] font-semibold text-slate-700 transition cursor-pointer shrink-0">
              魔王挑戰
            </button>
          </div>
          <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div class="h-full bg-teal-600 rounded-full transition-all" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join('');
}

export function openDeptBoss(dept) {
  const words = VOCAB_BANK.filter((w) => w.department === dept);
  const target = words[Math.floor(Math.random() * words.length)];
  const distractors = shuffle(
    VOCAB_BANK.filter((w) => w.id !== target.id).map((w) => w.chinese)
  ).slice(0, 3);
  const opts = shuffle([target.chinese, ...distractors]);
  const ans = opts.indexOf(target.chinese);

  const alreadyCleared = appState.clearedDepts.includes(dept);
  const rewardLabel = alreadyCleared ? '+15 XP 複習' : '+100 XP 首通';

  openModal(`
    <div class="flex items-center justify-between">
      <span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold">⚔️ ${dept}專科魔王挑戰 (${rewardLabel})</span>
      <button onclick="closeModal()" class="text-slate-400 hover:text-slate-700 cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>
    <div class="p-4 rounded-xl bg-slate-900 text-white text-center space-y-1">
      <div class="text-2xl font-extrabold">${target.term}</div>
      <div class="text-xs text-teal-300">字源提示：${target.morphemes[0].part} = ${target.morphemes[0].meaning}</div>
    </div>
    <div class="space-y-2">
      ${opts
        .map(
          (o, i) => `
            <button onclick="resolveBoss('${dept}', '${target.id}', ${i}, ${ans})"
              class="w-full text-left px-4 py-3 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50 text-sm font-semibold text-slate-800 transition cursor-pointer">
              ${String.fromCharCode(65 + i)}. ${o}
            </button>
          `
        )
        .join('')}
    </div>
  `);
}

export function resolveBoss(dept, wordId, pick, ans) {
  closeModal();
  if (pick === ans) {
    const firstClear = !appState.clearedDepts.includes(dept);
    const newlyMastered = !appState.masteredIds.includes(wordId);
    if (firstClear) appState.clearedDepts.push(dept);
    if (newlyMastered) appState.masteredIds.push(wordId);

    const bossXp = (firstClear ? 100 : 15) + (newlyMastered ? 10 : 0);
    awardXP(bossXp, firstClear ? `首次通過${dept}魔王挑戰` : `複習通過${dept}魔王挑戰`);
    renderProfileModule();
  } else {
    const w = VOCAB_BANK.find((x) => x.id === wordId);
    addErrorLog({
      id: `w-${w.id}`,
      type: '魔王挑戰錯題',
      title: `${w.term} (${w.chinese})`,
      detail: w.clinicalTip
    });
    showToast('挑戰未通過，已收錄至錯題本！', 'warning');
  }
}

function renderBadgesWall() {
  checkBadgeUnlocks();
  document.getElementById('badges-ratio-label').textContent = `${appState.unlockedBadges.length} / ${BADGES.length} 已解鎖`;
  document.getElementById('badges-grid').innerHTML = BADGES.map((b) => {
    const unlocked = appState.unlockedBadges.includes(b.id);
    return `
      <div class="p-4 rounded-2xl border flex items-center gap-3.5 ${
        unlocked
          ? 'bg-white border-teal-200'
          : 'bg-slate-50 border-slate-200/70 opacity-60 grayscale'
      }">
        <div class="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-2xl shrink-0">${b.icon}</div>
        <div>
          <div class="font-bold text-sm text-slate-900">${b.title}</div>
          <div class="text-xs text-slate-500 mt-0.5">${b.desc}</div>
        </div>
      </div>
    `;
  }).join('');
}

export function openResetModal() {
  const user = getActiveUser();
  const targetLabel = user
    ? `目前登入帳號「${escapeHtmlBasic(user.displayName || user.email)}」的雲端與本機紀錄`
    : '目前「本機訪客模式」的學習紀錄（不會影響其他已登入帳號）';

  openModal(`
    <div class="space-y-2">
      <h3 class="font-bold text-base text-slate-900">重置目前學習紀錄？</h3>
      <p class="text-xs text-slate-500 leading-relaxed">將清除${targetLabel}（包含經驗值、簽到天數、已掌握單字與縮寫、錯題本）並歸零重新計算。</p>
    </div>
    <div class="flex justify-end gap-2 pt-2">
      <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer">取消</button>
      <button onclick="confirmReset()" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer">確認重置</button>
    </div>
  `);
}
