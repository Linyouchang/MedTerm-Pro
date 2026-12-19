// =========================================================================
// 功能模組 5：成就檔案 (帳號歸屬、等級進度、簽到月曆、專科魔王挑戰、徽章牆與重置)
// =========================================================================

import { VOCAB_BANK, DEPARTMENTS, LEVEL_META } from '../data/vocabData.js';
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
  addErrorLog,
  recordErrorLogAnswer,
  recordWordVerification,
  getLearningMetrics,
  setUserClassCode,
  activateTeacherRole,
  switchToStudentRole,
  TEACHER_ACCESS_CODE,
  requestTabSwitch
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
  const accText =
    appState.totalAnswered > 0
      ? `${Math.round((appState.totalCorrect / appState.totalAnswered) * 100)}%`
      : '--';

  document.getElementById('profile-level-num').textContent = lv.level;
  document.getElementById('profile-rank-name').textContent = lv.title;
  document.getElementById('profile-total-xp').textContent = appState.xp;
  document.getElementById('profile-xp-bar').style.width = `${lv.pct}%`;
  document.getElementById('profile-next-level-hint').textContent = `距離下一等級還需 ${Math.max(0, lv.nextMin - appState.xp)} XP`;

  document.getElementById('profile-stat-streak').textContent = `${streak} 天`;
  document.getElementById('profile-stat-mastered').textContent = `${appState.verifiedIds.length}/${VOCAB_BANK.length}`;
  document.getElementById('profile-stat-abbr').textContent = `${appState.masteredAbbrIds.length}/${ABBR_BANK.length}`;
  document.getElementById('profile-stat-accuracy').textContent = accText;

  renderVerificationAndLevelCard();
  renderRoleAndClassCard();
  renderMonthlyCalendar();
  renderDepartmentTracks();
  renderBadgesWall();
  refreshIcons();
}

function renderVerificationAndLevelCard() {
  const el = document.getElementById('profile-verification-card');
  if (!el) return;
  const m = getLearningMetrics();
  const viewedPct = m.totalVocab > 0 ? Math.round((m.viewedCount / m.totalVocab) * 100) : 0;
  const verifiedPct = m.totalVocab > 0 ? Math.round((m.verifiedCount / m.totalVocab) * 100) : 0;

  const levelRows = [1, 2, 3]
    .map((lvNum) => {
      const meta = LEVEL_META[lvNum];
      const st = m.levelStats[lvNum];
      const vPct = st.total > 0 ? Math.round((st.viewed / st.total) * 100) : 0;
      const okPct = st.total > 0 ? Math.round((st.verified / st.total) * 100) : 0;
      return `
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-md border text-[11px] font-extrabold ${meta.badgeCls}">${meta.label}</span>
              <span class="text-[11px] text-slate-400 hidden sm:inline">${meta.desc}</span>
            </div>
            <div class="text-xs font-bold text-slate-700 shrink-0">
              <span class="text-sky-600">讀過 ${st.viewed}</span> · <span class="text-emerald-700">學會 ${st.verified}</span> / ${st.total}
            </div>
          </div>
          <div class="relative w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div class="absolute inset-y-0 left-0 bg-sky-300 rounded-full transition-all" style="width: ${vPct}%"></div>
            <div class="absolute inset-y-0 left-0 bg-emerald-600 rounded-full transition-all" style="width: ${okPct}%"></div>
          </div>
        </div>
      `;
    })
    .join('');

  el.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div>
        <h2 class="font-bold text-base text-slate-900">📖「讀過」vs. 🎓「真正學會」雙軌學習檢核</h2>
        <p class="text-xs text-slate-500 mt-0.5">每個單字須同時通過「字根／單字題」與「情境應用題」各 1 次，才會正式認證為「真正學會」</p>
      </div>
      <span class="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold self-start sm:self-center">
        讀過 → 學會轉化率：${m.verifyRate}%
      </span>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div class="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200/70">
        <div class="text-xs font-semibold text-sky-700">📖 已讀過詞數</div>
        <div class="text-2xl font-extrabold text-sky-900 mt-0.5">${m.viewedCount}</div>
        <div class="text-[11px] text-sky-600/80">佔全庫 ${viewedPct}%</div>
      </div>
      <div class="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/70">
        <div class="text-xs font-semibold text-amber-800">⏳ 驗證進行中 (1/2)</div>
        <div class="text-2xl font-extrabold text-amber-900 mt-0.5">${m.inProgressCount}</div>
        <div class="text-[11px] text-amber-700/80">字根通過 ${m.wordPassedCount} · 情境通過 ${m.contextPassedCount}</div>
      </div>
      <div class="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200/80">
        <div class="text-xs font-semibold text-emerald-800">🎓 真正學會詞數</div>
        <div class="text-2xl font-extrabold text-emerald-900 mt-0.5">${m.verifiedCount}</div>
        <div class="text-[11px] text-emerald-700/80">佔全庫 ${verifiedPct}%（雙軌認證）</div>
      </div>
      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
        <div class="text-xs font-semibold text-slate-600">尚未探索詞數</div>
        <div class="text-2xl font-extrabold text-slate-800 mt-0.5">${m.unreadCount}</div>
        <div class="text-[11px] text-slate-400">共 ${m.totalVocab} 個專科術語</div>
      </div>
    </div>

    <div class="space-y-2.5 pt-1">
      <div class="flex items-center justify-between text-xs font-bold text-slate-700">
        <span>大學部分級學習進度（Level 1 → Level 3）</span>
        <div class="flex items-center gap-3 text-[11px] font-semibold">
          <span class="inline-flex items-center gap-1 text-sky-600"><span class="w-2.5 h-2.5 rounded-full bg-sky-300"></span>已讀過</span>
          <span class="inline-flex items-center gap-1 text-emerald-700"><span class="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>真正學會</span>
        </div>
      </div>
      ${levelRows}
    </div>
  `;
}

function renderRoleAndClassCard() {
  const el = document.getElementById('profile-role-card');
  if (!el) return;
  const isTeacher = appState.role === 'teacher';

  el.innerHTML = `
    <div class="space-y-3.5">
      <div class="space-y-1">
        <div class="flex items-center gap-2 flex-wrap">
          <h2 class="font-bold text-base text-slate-900">🏫 班級歸屬與師生端角色設定</h2>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
            isTeacher
              ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
              : 'bg-teal-50 text-teal-700 border border-teal-200'
          }">${isTeacher ? '👩‍🏫 教師端模式' : '🎓 學生端模式'}</span>
        </div>
        <p class="text-xs text-slate-500">學生填寫所屬班級代碼後，學習進度將自動彙整至教師後台；教師輸入授權碼即可解鎖「教師後台」管理介面。</p>
      </div>

      <div class="flex flex-wrap items-center gap-3 pt-1">
        <div class="flex items-center gap-2">
          <label for="input-class-code" class="text-xs font-semibold text-slate-600 shrink-0">所屬班級：</label>
          <input type="text" id="input-class-code" value="${escapeHtmlBasic(appState.classCode || 'NURS114A')}"
            placeholder="班級代碼（如 NURS114A）"
            class="w-32 px-3 py-2 text-xs font-mono font-bold uppercase rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:outline-none focus:border-teal-500" />
          <button onclick="saveClassCodeFromProfile()" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer shrink-0">
            儲存班級
          </button>
        </div>

        <span class="hidden sm:inline text-slate-200">|</span>

        ${
          isTeacher
            ? `
              <div class="flex items-center gap-2">
                <button onclick="switchTab('teacher')" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition cursor-pointer shrink-0">
                  開啟教師後台 →
                </button>
                <button onclick="handleSwitchToStudent()" class="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold transition cursor-pointer shrink-0">
                  切回學生端
                </button>
              </div>
            `
            : `
              <div class="flex items-center gap-2">
                <label for="input-teacher-code" class="text-xs font-semibold text-slate-600 shrink-0">教師切換：</label>
                <input type="password" id="input-teacher-code" placeholder="輸入教師授權碼"
                  class="w-52 px-3 py-2 text-xs font-mono font-semibold rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:outline-none focus:border-indigo-500" />
                <button onclick="handleActivateTeacher()" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition cursor-pointer shrink-0">
                  切換教師端
                </button>
              </div>
            `
        }
      </div>
    </div>
    ${
      !isTeacher
        ? `<div class="mt-2 text-[11px] text-slate-400">💡 展示／測試提示：教師授權碼為 <code class="font-mono font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">${TEACHER_ACCESS_CODE}</code>（正式上線後亦可在 Firestore 直接為教師帳號設定 <code>role: "teacher"</code>）。</div>`
        : ''
    }
  `;
}

export function saveClassCodeFromProfile() {
  const val = document.getElementById('input-class-code')?.value || '';
  if (setUserClassCode(val)) {
    renderProfileModule();
  }
}

export function handleActivateTeacher() {
  const val = document.getElementById('input-teacher-code')?.value || '';
  if (activateTeacherRole(val)) {
    requestTabSwitch('teacher');
  }
}

export function handleSwitchToStudent() {
  switchToStudentRole();
  renderProfileModule();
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
    recordWordVerification(wordId, 'word');
    recordErrorLogAnswer(`w-${wordId}`, true);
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
  const cloudNoticeHtml = user
    ? `
      <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 space-y-1">
        <div class="font-bold flex items-center gap-1.5">
          <span>☁️ 將同步清空雲端 Firestore 資料！</span>
        </div>
        <p class="leading-relaxed">您目前已登入 Google 帳號「<strong>${escapeHtmlBasic(user.displayName || user.email)}</strong>」，執行重置將會<strong>同時清空雲端 Firestore（users/${escapeHtmlBasic(user.uid)}）與此裝置本機</strong>的所有學習紀錄。</p>
      </div>
    `
    : `
      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
        <div class="font-bold flex items-center gap-1.5">
          <span>💻 僅清空本機訪客紀錄（不影響雲端 Firestore）</span>
        </div>
        <p class="leading-relaxed">您目前處於未登入的「本機訪客模式」，重置僅會清除此瀏覽器內的訪客進度，<strong>不會清空或影響任何雲端 Firestore 帳號資料</strong>。</p>
      </div>
    `;

  openModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">步驟 1 / 2 · 重置範圍確認</span>
        <button onclick="closeModal()" class="text-slate-400 hover:text-slate-700 cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <h3 class="font-bold text-base text-slate-900">確定要重置目前的學習紀錄嗎？</h3>
      ${cloudNoticeHtml}
      <p class="text-xs text-slate-500 leading-relaxed">重置項目包含：總經驗值（目前 ${appState.xp} XP）、等級稱號、簽到天數、已掌握單字（${appState.masteredIds.length} 詞）、已掌握縮寫（${appState.masteredAbbrIds.length} 組）、專科通關與錯題本。</p>
    </div>
    <div class="flex justify-end gap-2 pt-2">
      <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer">取消</button>
      <button onclick="openResetFinalConfirmModal()" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer">下一步：最終確認 →</button>
    </div>
  `);
}

export function openResetFinalConfirmModal() {
  const user = getActiveUser();
  const scopeWarning = user
    ? `帳號「<strong>${escapeHtmlBasic(user.displayName || user.email)}</strong>」的<strong>雲端 Firestore 資料與本機紀錄</strong>將立即歸零，且無法復原！`
    : `此瀏覽器的<strong>本機訪客紀錄</strong>將立即歸零，且無法復原！（雲端 Firestore 帳號資料不受影響）`;

  openModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <span class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-bold">步驟 2 / 2 · 高風險最終確認</span>
        <button onclick="closeModal()" class="text-slate-400 hover:text-slate-700 cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <h3 class="font-bold text-base text-rose-700">🚨 最後確認：此操作無法復原！</h3>
      <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-950 leading-relaxed">
        ${scopeWarning}
      </div>
    </div>
    <div class="flex items-center justify-between gap-2 pt-2">
      <button onclick="openResetModal()" class="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer">← 返回上一步</button>
      <button onclick="confirmReset()" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer">我已了解，確定永久重置</button>
    </div>
  `);
}
