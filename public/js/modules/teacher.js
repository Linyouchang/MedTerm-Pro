// =========================================================================
// 功能模組 7 (Phase 2)：教師管理後台 Dashboard
// 班級「讀過 vs 真正學會」學習分析、高頻錯題排行、CSV 匯出與互動病歷案例管理
// =========================================================================

import { VOCAB_BANK, DEPARTMENTS } from '../data/vocabData.js';
import { getAllEhrCases } from '../data/clinicalData.js';
import {
  appState,
  getActiveUser,
  getLearningMetrics,
  calculateStreak,
  switchToStudentRole
} from '../state.js';
import {
  fetchAllStudentsForTeacher,
  saveCloudEhrCase,
  deleteCloudEhrCase
} from '../firebase.js';
import { downloadCsv, showToast, refreshIcons } from '../utils.js';

const teacherState = {
  subTab: 'overview', // 'overview' | 'mistakes' | 'cases'
  dataMode: 'cloud', // 'cloud' | 'demo'
  classFilter: 'ALL',
  searchQuery: '',
  loading: false,
  cloudStatus: 'idle', // 'idle' | 'ok' | 'permission-denied' | 'not-signed-in'
  cloudStudents: []
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * 產生開會示範用模擬班級資料（包含目前登入帳號的真實即時進度 + 7 位護理系示範學生）
 */
function buildDemoStudents() {
  const activeUser = getActiveUser();
  const sampleIds = VOCAB_BANK.map((w) => w.id);
  const pickSlice = (start, count) => sampleIds.slice(start, start + count);

  const meRecord = {
    uid: activeUser?.uid || 'local-current-user',
    displayName: `${activeUser?.displayName || '目前登入帳號'} (本人即時)`,
    email: activeUser?.email || 'current-user@demo.edu.tw',
    role: appState.role || 'student',
    classCode: appState.classCode || 'NURS114A',
    xp: appState.xp || 0,
    viewedIds: [...(appState.viewedIds || [])],
    wordQuizPassedIds: [...(appState.wordQuizPassedIds || [])],
    contextQuizPassedIds: [...(appState.contextQuizPassedIds || [])],
    verifiedIds: [...(appState.verifiedIds || [])],
    masteredIds: [...(appState.masteredIds || [])],
    masteredAbbrIds: [...(appState.masteredAbbrIds || [])],
    checkinDates: [...(appState.checkinDates || [])],
    totalAnswered: appState.totalAnswered || 0,
    totalCorrect: appState.totalCorrect || 0,
    errorLog: [...(appState.errorLog || [])],
    updatedAt: new Date().toISOString()
  };

  const now = Date.now();
  const demoPeers = [
    {
      uid: 'demo-s1',
      displayName: '林佳穎 (護理二甲)',
      email: 'chiaying.lin@nursing.edu.tw',
      role: 'student',
      classCode: 'NURS114A',
      xp: 980,
      viewedIds: pickSlice(0, 96),
      wordQuizPassedIds: pickSlice(0, 74),
      contextQuizPassedIds: pickSlice(0, 68),
      verifiedIds: pickSlice(0, 65),
      masteredAbbrIds: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9', 'a10', 'a11', 'a12'],
      checkinDates: ['2026-12-12', '2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16'],
      totalAnswered: 92,
      totalCorrect: 84,
      errorLog: [
        { id: 'w-pericarditis', type: '醫學術語', title: 'Pericarditis (心包膜炎)' },
        { id: 'abbr-QD', type: '臨床縮寫', title: 'QD (JCI 禁用縮寫)' }
      ],
      updatedAt: new Date(now - 25 * 60000).toISOString()
    },
    {
      uid: 'demo-s2',
      displayName: '陳柏翰 (護理二甲)',
      email: 'bohan.chen@nursing.edu.tw',
      role: 'student',
      classCode: 'NURS114A',
      xp: 620,
      viewedIds: pickSlice(0, 88),
      wordQuizPassedIds: pickSlice(0, 42),
      contextQuizPassedIds: pickSlice(0, 26),
      verifiedIds: pickSlice(0, 24),
      masteredAbbrIds: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6'],
      checkinDates: ['2026-12-14', '2026-12-15', '2026-12-16'],
      totalAnswered: 64,
      totalCorrect: 48,
      errorLog: [
        { id: 'w-dyspnea', type: '情境應用題', title: 'Dyspnea (呼吸困難／喘)' },
        { id: 'abbr-QD', type: '臨床縮寫', title: 'QD (JCI 禁用縮寫)' },
        { id: 'cp-dysphagia', type: '易混淆術語', title: 'Dysphagia vs Dysphasia' }
      ],
      updatedAt: new Date(now - 2 * 3600000).toISOString()
    },
    {
      uid: 'demo-s3',
      displayName: '張語柔 (護理二甲)',
      email: 'yurou.chang@nursing.edu.tw',
      role: 'student',
      classCode: 'NURS114A',
      xp: 1240,
      viewedIds: pickSlice(0, 125),
      wordQuizPassedIds: pickSlice(0, 108),
      contextQuizPassedIds: pickSlice(0, 99),
      verifiedIds: pickSlice(0, 96),
      masteredAbbrIds: Array.from({ length: 28 }, (_, i) => `a${i}`),
      checkinDates: ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16'],
      totalAnswered: 135,
      totalCorrect: 126,
      errorLog: [
        { id: 'w-cholecystectomy', type: '醫學術語', title: 'Cholecystectomy (膽囊切除術)' }
      ],
      updatedAt: new Date(now - 12 * 60000).toISOString()
    },
    {
      uid: 'demo-s4',
      displayName: '黃冠宇 (護理二甲)',
      email: 'guanyu.huang@nursing.edu.tw',
      role: 'student',
      classCode: 'NURS114A',
      xp: 310,
      viewedIds: pickSlice(0, 72),
      wordQuizPassedIds: pickSlice(0, 18),
      contextQuizPassedIds: pickSlice(0, 11),
      verifiedIds: pickSlice(0, 9),
      masteredAbbrIds: ['a1', 'a2', 'a3'],
      checkinDates: ['2026-12-15'],
      totalAnswered: 40,
      totalCorrect: 24,
      errorLog: [
        { id: 'w-dyspnea', type: '情境應用題', title: 'Dyspnea (呼吸困難／喘)' },
        { id: 'abbr-QD', type: '臨床縮寫', title: 'QD (JCI 禁用縮寫)' },
        { id: 'cp-dysphagia', type: '易混淆術語', title: 'Dysphagia vs Dysphasia' },
        { id: 'w-hyperglycemia', type: '情境應用題', title: 'Hyperglycemia (高血糖症)' }
      ],
      updatedAt: new Date(now - 18 * 3600000).toISOString()
    },
    {
      uid: 'demo-s5',
      displayName: '吳宜庭 (護理二乙)',
      email: 'yiting.wu@nursing.edu.tw',
      role: 'student',
      classCode: 'NURS114B',
      xp: 790,
      viewedIds: pickSlice(10, 82),
      wordQuizPassedIds: pickSlice(10, 60),
      contextQuizPassedIds: pickSlice(10, 56),
      verifiedIds: pickSlice(10, 52),
      masteredAbbrIds: Array.from({ length: 18 }, (_, i) => `a${i}`),
      checkinDates: ['2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16'],
      totalAnswered: 80,
      totalCorrect: 69,
      errorLog: [
        { id: 'w-cholecystectomy', type: '醫學術語', title: 'Cholecystectomy (膽囊切除術)' },
        { id: 'cp-dysphagia', type: '易混淆術語', title: 'Dysphagia vs Dysphasia' }
      ],
      updatedAt: new Date(now - 4 * 3600000).toISOString()
    },
    {
      uid: 'demo-s6',
      displayName: '許家豪 (護理二乙)',
      email: 'jiahao.hsu@nursing.edu.tw',
      role: 'student',
      classCode: 'NURS114B',
      xp: 450,
      viewedIds: pickSlice(20, 64),
      wordQuizPassedIds: pickSlice(20, 32),
      contextQuizPassedIds: pickSlice(20, 21),
      verifiedIds: pickSlice(20, 19),
      masteredAbbrIds: Array.from({ length: 9 }, (_, i) => `a${i}`),
      checkinDates: ['2026-12-15', '2026-12-16'],
      totalAnswered: 51,
      totalCorrect: 37,
      errorLog: [
        { id: 'w-pericarditis', type: '醫學術語', title: 'Pericarditis (心包膜炎)' },
        { id: 'w-dyspnea', type: '情境應用題', title: 'Dyspnea (呼吸困難／喘)' }
      ],
      updatedAt: new Date(now - 9 * 3600000).toISOString()
    }
  ];

  return [meRecord, ...demoPeers];
}

function getActiveStudentList() {
  const source = teacherState.dataMode === 'demo' ? buildDemoStudents() : teacherState.cloudStudents;
  const q = teacherState.searchQuery.trim().toLowerCase();
  return source.filter((s) => {
    const matchClass = teacherState.classFilter === 'ALL' || s.classCode === teacherState.classFilter;
    const matchQuery =
      !q ||
      String(s.displayName || '').toLowerCase().includes(q) ||
      String(s.email || '').toLowerCase().includes(q) ||
      String(s.classCode || '').toLowerCase().includes(q);
    return matchClass && matchQuery;
  });
}

function formatLastSeen(isoStr) {
  if (!isoStr) return '尚未同步';
  const ts = Date.parse(isoStr);
  if (!Number.isFinite(ts)) return '尚未同步';
  const diffMin = Math.max(0, Math.round((Date.now() - ts) / 60000));
  if (diffMin < 2) return '剛剛';
  if (diffMin < 60) return `${diffMin} 分鐘前`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr} 小時前`;
  return new Date(ts).toLocaleDateString('zh-TW');
}

export async function refreshTeacherCloudData() {
  teacherState.loading = true;
  renderTeacherViewBody();
  const res = await fetchAllStudentsForTeacher('ALL');
  teacherState.loading = false;
  if (res.ok) {
    teacherState.cloudStatus = 'ok';
    teacherState.cloudStudents = res.students;
    if (res.students.length === 0) {
      showToast('雲端尚無學生紀錄，可切換至「展示模擬班級」預覽完整報表', 'info');
    }
  } else {
    teacherState.cloudStatus = res.reason || 'permission-denied';
    teacherState.cloudStudents = [];
    // 若尚未登入或 Firestore 規則尚未發布，自動平滑切到示範模式方便教師檢視介面
    if (teacherState.dataMode === 'cloud') {
      teacherState.dataMode = 'demo';
      showToast('雲端權限尚未開啟，已自動切換為「展示模擬班級」供預覽', 'info');
    }
  }
  renderTeacherModule();
}

export function switchTeacherSub(sub) {
  teacherState.subTab = sub;
  renderTeacherModule();
}

export function setTeacherDataMode(mode) {
  teacherState.dataMode = mode;
  if (mode === 'cloud') {
    refreshTeacherCloudData();
    return;
  }
  renderTeacherModule();
}

export function setTeacherClassFilter(cls) {
  teacherState.classFilter = cls;
  renderTeacherModule();
}

export function onTeacherSearchInput(val) {
  teacherState.searchQuery = val || '';
  renderTeacherViewBody();
}

export function exportTeacherReportCsv() {
  const students = getActiveStudentList();
  if (students.length === 0) {
    showToast('目前篩選條件下沒有可匯出的學生資料', 'warning');
    return;
  }

  const headers = [
    '學生姓名',
    'Email',
    '班級代碼',
    '已讀過詞數',
    '字根單字題通過',
    '情境應用題通過',
    '真正學會詞數(雙軌)',
    '讀過轉學會率(%)',
    'Lv.1真正學會',
    'Lv.2真正學會',
    'Lv.3真正學會',
    '總經驗值(XP)',
    '練習正確率(%)',
    '連續簽到天數',
    '待複習錯題數',
    '最後活躍時間'
  ];

  const rows = students.map((s) => {
    const m = getLearningMetrics(s);
    const acc = s.totalAnswered > 0 ? Math.round((s.totalCorrect / s.totalAnswered) * 100) : 0;
    const streak = calculateStreak(s.checkinDates || []);
    return [
      s.displayName,
      s.email,
      s.classCode,
      m.viewedCount,
      m.wordPassedCount,
      m.contextPassedCount,
      m.verifiedCount,
      m.verifyRate,
      `${m.levelStats[1].verified}/${m.levelStats[1].total}`,
      `${m.levelStats[2].verified}/${m.levelStats[2].total}`,
      `${m.levelStats[3].verified}/${m.levelStats[3].total}`,
      s.xp,
      acc,
      streak,
      (s.errorLog || []).length,
      s.updatedAt || ''
    ];
  });

  const dateTag = new Date().toISOString().slice(0, 10);
  downloadCsv(`MedTermPro_班級學習報表_${teacherState.classFilter}_${dateTag}.csv`, headers, rows);
  showToast('📊 已匯出 UTF-8 班級學習報表 CSV（Excel 開啟不亂碼）', 'success');
}

export async function handleCreateTeacherEhrCase(event) {
  if (event) event.preventDefault();
  const title = document.getElementById('tc-title')?.value?.trim() || '';
  const dept = document.getElementById('tc-dept')?.value || '內科';
  const patientInfo = document.getElementById('tc-patient')?.value?.trim() || '';
  const en = document.getElementById('tc-en')?.value?.trim() || '';
  const zh = document.getElementById('tc-zh')?.value?.trim() || '';
  const plainEn = document.getElementById('tc-plain-en')?.value?.trim() || '';
  const plainZh = document.getElementById('tc-plain-zh')?.value?.trim() || '';
  const source = document.getElementById('tc-source')?.value?.trim() || '護理系教師授權案例';
  const copyrightStatus = document.getElementById('tc-copyright')?.value || '教師審核通過（去識別化）';
  const qPrompt = document.getElementById('tc-q-prompt')?.value?.trim() || '';
  const qOptA = document.getElementById('tc-q-a')?.value?.trim() || '';
  const qOptB = document.getElementById('tc-q-b')?.value?.trim() || '';
  const qExp = document.getElementById('tc-q-exp')?.value?.trim() || '';

  if (!title || !en) {
    showToast('請至少填寫「病歷標題」與「英文病歷內容」', 'warning');
    return;
  }

  const caseObj = {
    id: `ehr-custom-${Date.now()}`,
    dept,
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    title,
    subtitle: `${dept} Faculty Case — Interactive EHR`,
    patientInfo: patientInfo || `Pt: De-identified Teaching Case · ${dept}`,
    source,
    copyrightStatus,
    sections: [
      {
        heading: 'Clinical Note & Orders (教師教學病歷段落)',
        en,
        zh: zh || '（未填寫中文對照）'
      }
    ],
    plainEducation: plainEn
      ? {
          audience: dept === '兒科' ? 'pediatric' : 'elderly',
          heading: '💬 給病人／家屬的白話衛教版',
          en: plainEn,
          zh: plainZh || ''
        }
      : null,
    questions:
      qPrompt && qOptA && qOptB
        ? [
            {
              id: `ehr-cq-${Date.now()}`,
              prompt: qPrompt,
              options: [qOptA, qOptB],
              ans: 0,
              errTitle: `${dept}教師案例：${title}`,
              exp: qExp || `正確答案為：${qOptA}`
            }
          ]
        : [
            {
              id: `ehr-cq-${Date.now()}`,
              prompt: `針對本篇「${title}」案例，臨床照護最優先的溝通與安全評估原則為何？`,
              options: [
                '先確認病人生命徵象、過敏史與醫囑縮寫安全，並以白話向家屬衛教',
                '直接略過生命徵象評估與縮寫核對'
              ],
              ans: 0,
              errTitle: `${dept}教師案例：${title}`,
              exp: '臨床判讀病歷時須同步確認高風險縮寫與病人安全，並將專業診斷轉譯為家屬聽得懂的白話衛教。'
            }
          ]
  };

  const res = await saveCloudEhrCase(caseObj);
  showToast(
    res.syncedCloud
      ? '☁️ 已新增教學病歷並同步至 Firestore（所有學生立即讀取）'
      : '💾 已儲存教學病歷至本機（學生端互動病歷頁已可檢視）',
    'success'
  );
  renderTeacherModule();
}

export async function handleDeleteTeacherEhrCase(caseId) {
  if (!window.confirm('確定要刪除此筆教師自訂模擬病歷嗎？')) return;
  await deleteCloudEhrCase(caseId);
  showToast('已刪除自訂模擬病歷', 'info');
  renderTeacherModule();
}

export function renderTeacherModule() {
  const container = document.getElementById('view-teacher');
  if (!container) return;

  if (appState.role !== 'teacher') {
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
        <div class="text-3xl">🔒</div>
        <h2 class="font-bold text-lg text-slate-900">此頁面僅限教師端帳號檢視</h2>
        <p class="text-xs sm:text-sm text-slate-500">請前往「成就檔案」輸入教師授權碼切換為教師端模式。</p>
        <button onclick="switchTab('profile')" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer">前往設定</button>
      </div>
    `;
    return;
  }

  // 初次進入教師後台時自動嘗試撈取雲端資料
  if (teacherState.cloudStatus === 'idle' && !teacherState.loading && teacherState.dataMode === 'cloud') {
    refreshTeacherCloudData();
  }

  const allSource = teacherState.dataMode === 'demo' ? buildDemoStudents() : teacherState.cloudStudents;
  const uniqueClasses = Array.from(new Set(allSource.map((s) => s.classCode).filter(Boolean))).sort();

  container.innerHTML = `
    <!-- Header -->
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div>
        <div class="flex items-center gap-2 flex-wrap">
          <h1 class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">👩‍🏫 教師管理與學習成效後台</h1>
          <span class="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold">Teacher Portal</span>
        </div>
        <p class="text-xs sm:text-sm text-slate-500 mt-0.5">掌握全班學生「已讀過 vs. 真正學會（字根題＋情境題雙軌驗證）」落差、高頻錯題與互動病歷庫</p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <div class="inline-flex p-1 rounded-xl bg-slate-200/70">
          <button onclick="setTeacherDataMode('cloud')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
            teacherState.dataMode === 'cloud' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
          }">☁️ 雲端即時資料</button>
          <button onclick="setTeacherDataMode('demo')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
            teacherState.dataMode === 'demo' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
          }">🧪 展示模擬班級</button>
        </div>
        <button onclick="exportTeacherReportCsv()" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer">
          <i data-lucide="download" class="w-3.5 h-3.5"></i> 匯出 CSV 報表
        </button>
        <button onclick="switchToStudentRole()" class="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold cursor-pointer">
          切回學生端
        </button>
      </div>
    </div>

    <!-- Sub-tab Switcher & Filters -->
    <div class="bg-white rounded-2xl border border-slate-200/80 p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div class="inline-flex p-1 rounded-xl bg-slate-100 self-start overflow-x-auto max-w-full no-scrollbar">
        <button onclick="switchTeacherSub('overview')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
          teacherState.subTab === 'overview' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
        }">📊 班級讀過 vs 學會總覽</button>
        <button onclick="switchTeacherSub('mistakes')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
          teacherState.subTab === 'mistakes' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
        }">🔥 高頻錯題與分級弱點</button>
        <button onclick="switchTeacherSub('cases')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
          teacherState.subTab === 'cases' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
        }">📁 互動病歷案例與版權管理</button>
      </div>

      ${
        teacherState.subTab !== 'cases'
          ? `
            <div class="flex flex-wrap items-center gap-2">
              <select onchange="setTeacherClassFilter(this.value)" class="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700">
                <option value="ALL" ${teacherState.classFilter === 'ALL' ? 'selected' : ''}>全部班級 (${allSource.length})</option>
                ${uniqueClasses
                  .map(
                    (c) =>
                      `<option value="${escapeHtml(c)}" ${teacherState.classFilter === c ? 'selected' : ''}>${escapeHtml(c)}</option>`
                  )
                  .join('')}
              </select>
              <input type="text" value="${escapeHtml(teacherState.searchQuery)}" oninput="onTeacherSearchInput(this.value)"
                placeholder="搜尋學生姓名或 Email..."
                class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs w-44 sm:w-52 focus:outline-none focus:border-indigo-500" />
              ${
                teacherState.dataMode === 'cloud'
                  ? `<button onclick="refreshTeacherCloudData()" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer">重新同步</button>`
                  : ''
              }
            </div>
          `
          : ''
      }
    </div>

    <div id="teacher-body" class="space-y-5"></div>
  `;

  renderTeacherViewBody();
  refreshIcons();
}

function renderTeacherViewBody() {
  const body = document.getElementById('teacher-body');
  if (!body) return;

  if (teacherState.loading) {
    body.innerHTML = `<div class="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">☁️ 正在從 Firestore 載入班級學生學習進度...</div>`;
    return;
  }

  if (teacherState.subTab === 'cases') {
    renderTeacherCasesTab(body);
    return;
  }

  const students = getActiveStudentList();
  const metricsList = students.map((s) => ({ student: s, m: getLearningMetrics(s) }));

  const count = students.length;
  const avgViewed = count ? Math.round(metricsList.reduce((acc, x) => acc + x.m.viewedCount, 0) / count) : 0;
  const avgVerified = count ? Math.round(metricsList.reduce((acc, x) => acc + x.m.verifiedCount, 0) / count) : 0;
  const avgRate = count ? Math.round(metricsList.reduce((acc, x) => acc + x.m.verifyRate, 0) / count) : 0;

  if (teacherState.subTab === 'mistakes') {
    renderTeacherMistakesTab(body, metricsList, { count, avgViewed, avgVerified, avgRate });
    return;
  }

  // Overview Tab: KPI Cards + Student "Viewed vs Verified" Comparison Table
  const rowsHtml =
    metricsList.length === 0
      ? `<tr><td colspan="6" class="py-10 text-center text-xs text-slate-400">目前沒有符合條件的學生資料。若剛啟用教師端，請先確認已發布最新的 <code>firestore.rules</code>，或點右上角「🧪 展示模擬班級」體驗完整報表。</td></tr>`
      : metricsList
          .map(({ student: s, m }) => {
            const vPct = Math.min(100, Math.round((m.viewedCount / m.totalVocab) * 100));
            const okPct = Math.min(100, Math.round((m.verifiedCount / m.totalVocab) * 100));
            const acc = s.totalAnswered > 0 ? `${Math.round((s.totalCorrect / s.totalAnswered) * 100)}%` : '--';
            const gapAlert = m.viewedCount >= 20 && m.verifyRate < 35;

            return `
              <tr class="border-b border-slate-100 hover:bg-slate-50/70 transition">
                <td class="py-3.5 px-4">
                  <div class="font-bold text-xs sm:text-sm text-slate-900 flex items-center gap-1.5 flex-wrap">
                    <span>${escapeHtml(s.displayName)}</span>
                    <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[10px]">${escapeHtml(s.classCode)}</span>
                    ${gapAlert ? '<span class="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold" title="讀過字數多但真正學會比例偏低，建議提醒做情境驗證">⚠️ 需輔導</span>' : ''}
                  </div>
                  <div class="text-[11px] text-slate-400 truncate max-w-[200px]">${escapeHtml(s.email)}</div>
                </td>
                <td class="py-3.5 px-4 min-w-[220px]">
                  <div class="flex items-center justify-between text-[11px] font-bold mb-1">
                    <span class="text-sky-700">📖 讀過 ${m.viewedCount} 詞</span>
                    <span class="text-emerald-700">🎓 真正學會 ${m.verifiedCount} 詞</span>
                  </div>
                  <div class="relative w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div class="absolute inset-y-0 left-0 bg-sky-300 rounded-full" style="width: ${vPct}%"></div>
                    <div class="absolute inset-y-0 left-0 bg-emerald-600 rounded-full" style="width: ${okPct}%"></div>
                  </div>
                  <div class="text-[10px] text-slate-400 mt-1">字根題過 ${m.wordPassedCount} · 情境題過 ${m.contextPassedCount} · 轉化率 <strong class="${m.verifyRate >= 50 ? 'text-emerald-700' : 'text-amber-700'}">${m.verifyRate}%</strong></div>
                </td>
                <td class="py-3.5 px-4 text-xs font-mono text-slate-700 whitespace-nowrap">
                  <div>Lv.1: <strong class="text-emerald-700">${m.levelStats[1].verified}</strong>/${m.levelStats[1].total}</div>
                  <div>Lv.2: <strong class="text-sky-700">${m.levelStats[2].verified}</strong>/${m.levelStats[2].total}</div>
                  <div>Lv.3: <strong class="text-violet-700">${m.levelStats[3].verified}</strong>/${m.levelStats[3].total}</div>
                </td>
                <td class="py-3.5 px-4 text-xs font-bold text-slate-800 whitespace-nowrap">
                  <div>${acc}</div>
                  <div class="text-[10px] font-normal text-slate-400">${s.totalCorrect}/${s.totalAnswered} 題</div>
                </td>
                <td class="py-3.5 px-4 text-xs whitespace-nowrap">
                  <span class="font-bold text-indigo-700">${s.xp} XP</span>
                  <div class="text-[10px] text-amber-700">🔥 ${calculateStreak(s.checkinDates || [])} 天</div>
                </td>
                <td class="py-3.5 px-4 text-[11px] text-slate-500 whitespace-nowrap">
                  ${formatLastSeen(s.updatedAt)}
                </td>
              </tr>
            `;
          })
          .join('');

  body.innerHTML = `
    ${
      teacherState.dataMode === 'demo'
        ? `<div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-900 flex flex-wrap items-center justify-between gap-2">
             <span>🧪 目前顯示「<strong>展示模擬班級資料</strong>」（含您本人即時進度 + 6 位模擬學生），非常適合開會報告直接展示教師端監控成效。</span>
             <button onclick="setTeacherDataMode('cloud')" class="px-3 py-1 rounded-lg bg-indigo-600 text-white font-bold cursor-pointer">切換讀取 Firestore 真實資料</button>
           </div>`
        : ''
    }

    <!-- 4 KPI Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      <div class="bg-white rounded-2xl border border-slate-200/80 p-4">
        <div class="text-xs font-semibold text-slate-500">班級學生人數</div>
        <div class="text-2xl font-extrabold text-slate-900 mt-1">${count} <span class="text-xs font-semibold text-slate-400">人</span></div>
      </div>
      <div class="bg-white rounded-2xl border border-sky-200/80 p-4">
        <div class="text-xs font-semibold text-sky-700">平均「已讀過」詞數</div>
        <div class="text-2xl font-extrabold text-sky-900 mt-1">${avgViewed} <span class="text-xs font-semibold text-sky-500">/ ${VOCAB_BANK.length}</span></div>
      </div>
      <div class="bg-white rounded-2xl border border-emerald-200/80 p-4">
        <div class="text-xs font-semibold text-emerald-700">平均「真正學會」詞數</div>
        <div class="text-2xl font-extrabold text-emerald-900 mt-1">${avgVerified} <span class="text-xs font-semibold text-emerald-500">/ ${VOCAB_BANK.length}</span></div>
      </div>
      <div class="bg-white rounded-2xl border border-indigo-200/80 p-4">
        <div class="text-xs font-semibold text-indigo-700">平均讀過 → 學會轉化率</div>
        <div class="text-2xl font-extrabold text-indigo-900 mt-1">${avgRate}%</div>
      </div>
    </div>

    <!-- Student Comparison Table -->
    <div class="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <h2 class="font-bold text-sm text-slate-900">學生個別學習進度對照（已讀過 vs. 雙軌認證真正學會）</h2>
        <div class="flex items-center gap-3 text-[11px] font-semibold">
          <span class="inline-flex items-center gap-1 text-sky-700"><span class="w-2.5 h-2.5 rounded-full bg-sky-300"></span>已讀過</span>
          <span class="inline-flex items-center gap-1 text-emerald-700"><span class="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>真正學會</span>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-200/70 text-[11px] font-bold text-slate-500 uppercase">
              <th class="py-2.5 px-4">學生 / 班級</th>
              <th class="py-2.5 px-4">已讀過 vs. 真正學會進度</th>
              <th class="py-2.5 px-4">Level 1–3 達成</th>
              <th class="py-2.5 px-4">正確率</th>
              <th class="py-2.5 px-4">XP / 簽到</th>
              <th class="py-2.5 px-4">最後活躍</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderTeacherMistakesTab(body, metricsList) {
  const errFreq = new Map();
  metricsList.forEach(({ student }) => {
    (student.errorLog || []).forEach((e) => {
      if (!e || !e.title) return;
      const key = e.title;
      const cur = errFreq.get(key) || { title: e.title, type: e.type || '錯題', count: 0 };
      cur.count += 1;
      errFreq.set(key, cur);
    });
  });

  const topErrors = Array.from(errFreq.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
  const totalStudents = Math.max(1, metricsList.length);

  const lvSummary = [1, 2, 3]
    .map((lv) => {
      const avgV = Math.round(
        metricsList.reduce((acc, x) => acc + x.m.levelStats[lv].verified, 0) / totalStudents
      );
      const total = metricsList[0]?.m.levelStats[lv].total || 120;
      const pct = Math.round((avgV / total) * 100);
      return `
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
          <div class="flex items-center justify-between text-xs font-bold">
            <span class="text-slate-800">Level ${lv} 全班平均真正學會</span>
            <span class="text-emerald-700">${avgV} / ${total} 詞 (${pct}%)</span>
          </div>
          <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div class="h-full bg-emerald-600 rounded-full" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join('');

  body.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4">
        <div>
          <h2 class="font-bold text-base text-slate-900">🔥 班級高頻錯題 Top 10 排行榜</h2>
          <p class="text-xs text-slate-500 mt-0.5">彙整全班學生錯題本，快速鎖定課堂上最需要加強講解的字根、縮寫或衛教情境</p>
        </div>
        ${
          topErrors.length === 0
            ? `<div class="p-8 text-center text-xs text-slate-400">目前班級尚無錯題紀錄。</div>`
            : `<div class="space-y-2.5">
                ${topErrors
                  .map((e, i) => {
                    const pct = Math.round((e.count / totalStudents) * 100);
                    return `
                      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1.5">
                        <div class="flex items-center justify-between gap-2 text-xs">
                          <div class="flex items-center gap-2 min-w-0">
                            <span class="w-6 h-6 rounded-lg bg-rose-100 text-rose-700 font-extrabold flex items-center justify-center shrink-0">${i + 1}</span>
                            <span class="font-bold text-slate-900 truncate">${escapeHtml(e.title)}</span>
                            <span class="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-semibold text-slate-500 shrink-0">${escapeHtml(e.type)}</span>
                          </div>
                          <span class="font-extrabold text-rose-700 shrink-0">${e.count} 人答錯 (${pct}%)</span>
                        </div>
                        <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div class="h-full bg-rose-500 rounded-full" style="width: ${pct}%"></div>
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>`
        }
      </div>

      <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4">
        <div>
          <h2 class="font-bold text-base text-slate-900">📈 Level 1–3 分級達成概況</h2>
          <p class="text-xs text-slate-500 mt-0.5">追蹤大學部初學者循序漸進的雙軌驗證成效</p>
        </div>
        <div class="space-y-3">${lvSummary}</div>
      </div>
    </div>
  `;
}

function renderTeacherCasesTab(body) {
  const allCases = getAllEhrCases();
  const depts = DEPARTMENTS.filter((d) => d !== '全部');

  body.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Left: Add New Case Form -->
      <div class="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4">
        <div>
          <h2 class="font-bold text-base text-slate-900">➕ 新增／匯入互動模擬病歷案例</h2>
          <p class="text-xs text-slate-500 mt-0.5">可將郭老師或護理教師提供之去識別化案例匯入，系統會自動標記縮寫並啟用逐句朗讀！</p>
        </div>
        <form onsubmit="handleCreateTeacherEhrCase(event)" class="space-y-3 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label class="font-bold text-slate-700 block mb-1">專科分類</label>
              <select id="tc-dept" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold">
                ${depts.map((d) => `<option value="${d}">${d}</option>`).join('')}
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="font-bold text-slate-700 block mb-1">案例標題 *</label>
              <input id="tc-title" type="text" required placeholder="例：高齡長輩糖尿病足部照護衛教紀錄"
                class="w-full px-3 py-2 rounded-xl border border-slate-200" />
            </div>
          </div>

          <div>
            <label class="font-bold text-slate-700 block mb-1">去識別化病人基本資料</label>
            <input id="tc-patient" type="text" placeholder="例：Pt: Mr. Chen, 72M · Ward 6A · NKDA"
              class="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono" />
          </div>

          <div>
            <label class="font-bold text-slate-700 block mb-1">英文病歷與醫囑段落 *（自動偵測 170 組縮寫並支援逐句朗讀）</label>
            <textarea id="tc-en" rows="3" required placeholder="例：72 y/o male with DM and HTN admitted for cellulitis. Check CBC, BMP, and FBS AC..."
              class="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"></textarea>
          </div>

          <div>
            <label class="font-bold text-slate-700 block mb-1">中文臨床翻譯</label>
            <textarea id="tc-zh" rows="2" placeholder="填寫對照中文病歷說明..."
              class="w-full px-3 py-2 rounded-xl border border-slate-200"></textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label class="font-bold text-slate-700 block mb-1">對病人白話衛教版（英文，支援朗讀）</label>
              <textarea id="tc-plain-en" rows="2" placeholder="Grandpa, your foot skin has an infection..."
                class="w-full px-3 py-2 rounded-xl border border-slate-200"></textarea>
            </div>
            <div>
              <label class="font-bold text-slate-700 block mb-1">對病人白話衛教版（中文）</label>
              <textarea id="tc-plain-zh" rows="2" placeholder="阿公，您腳上的傷口有細菌感染..."
                class="w-full px-3 py-2 rounded-xl border border-slate-200"></textarea>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label class="font-bold text-slate-700 block mb-1">資料來源 / 提供教師</label>
              <input id="tc-source" type="text" value="護理系教師提供案例"
                class="w-full px-3 py-2 rounded-xl border border-slate-200" />
            </div>
            <div>
              <label class="font-bold text-slate-700 block mb-1">版權與審核狀態</label>
              <select id="tc-copyright" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold">
                <option value="教師審核通過（去識別化）">教師審核通過（去識別化）</option>
                <option value="系所授權教學案例">系所授權教學案例</option>
                <option value="AI 模擬編寫 · 待教師複核">AI 模擬編寫 · 待教師複核</option>
              </select>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2">
            <div class="font-bold text-slate-700">隨堂情境題（選填，留空則自動產生預設安全題）</div>
            <input id="tc-q-prompt" type="text" placeholder="題目敘述..." class="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white" />
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input id="tc-q-a" type="text" placeholder="正確選項 (A)" class="w-full px-3 py-1.5 rounded-lg border border-emerald-200 bg-white" />
              <input id="tc-q-b" type="text" placeholder="干擾選項 (B)" class="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white" />
            </div>
            <input id="tc-q-exp" type="text" placeholder="解析說明..." class="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white" />
          </div>

          <button type="submit" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold transition cursor-pointer">
            發布至互動病歷庫（即時同步學生端）
          </button>
        </form>
      </div>

      <!-- Right: Existing EHR Cases & Copyright Audit List -->
      <div class="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3.5">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="font-bold text-base text-slate-900">📁 現有病歷案例與版權查核清單</h2>
            <p class="text-xs text-slate-500 mt-0.5">共 ${allCases.length} 篇互動模擬病歷（內建 + 教師匯入）</p>
          </div>
          <button onclick="switchClinicalSub('ehr'); switchTab('clinical');" class="px-3 py-1.5 rounded-xl bg-teal-50 text-teal-700 text-xs font-bold cursor-pointer">
            前往預覽 →
          </button>
        </div>

        <div class="space-y-2.5">
          ${allCases
            .map(
              (c) => `
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <div class="flex items-center gap-1.5 flex-wrap">
                        <span class="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold text-slate-700">${escapeHtml(c.dept)}</span>
                        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
                          c.isBuiltin ? 'bg-slate-200/70 text-slate-600' : 'bg-indigo-100 text-indigo-700'
                        }">${c.isBuiltin ? '系統內建' : '教師匯入'}</span>
                        <span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">${escapeHtml(c.copyrightStatus || '教學模擬')}</span>
                      </div>
                      <div class="font-bold text-sm text-slate-900 mt-1">${escapeHtml(c.title)}</div>
                      <div class="text-[11px] text-slate-500">來源：${escapeHtml(c.source || 'AI 模擬編寫 · 待教師複核')} · ${(c.questions || []).length} 題情境題</div>
                    </div>
                    ${
                      !c.isBuiltin
                        ? `<button onclick="handleDeleteTeacherEhrCase('${c.id}')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold shrink-0 cursor-pointer">刪除</button>`
                        : ''
                    }
                  </div>
                </div>
              `
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
}
