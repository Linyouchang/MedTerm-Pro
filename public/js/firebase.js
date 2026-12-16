// =========================================================================
// 雲端服務層：Firebase Auth 多帳號獨立切換、防覆寫讀取鎖與強制寫入保護
// =========================================================================

import {
  appState,
  getActiveUser,
  markCloudHydrated,
  isCloudHydratedForActiveUser,
  mergeCloudData,
  switchAccountSession,
  setCloudSyncHandler,
  setCloudOverwriteHandler
} from './state.js';
import { showToast, refreshIcons } from './utils.js';
import {
  setCloudEhrCases,
  getCustomEhrCases,
  saveLocalCustomEhrCases
} from './data/clinicalData.js';

let _onCasesUpdatedHandler = null;
export function setCasesUpdatedHandler(fn) {
  _onCasesUpdatedHandler = fn;
}

const firebaseConfig = {
  apiKey: 'AIzaSyC3JPZtSGTT6GAG7GsiB2v6RNxWkighYYI',
  authDomain: 'medterm-pro.firebaseapp.com',
  projectId: 'medterm-pro',
  storageBucket: 'medterm-pro.firebasestorage.app',
  messagingSenderId: '780313785610',
  appId: '1:780313785610:web:9193bc1bf01ee5e46236f3',
  measurementId: 'G-DZ4FQZ4SV6'
};

let auth = null;
let db = null;
let firebaseSdk = null;
let currentUser = null;
let syncTimer = null;
let pendingSnapshot = null;
let pendingUser = null;
let isSigningIn = false;
let cloudPermissionWarned = false;

function updateAuthUI(user) {
  const container = document.getElementById('header-auth-area');
  if (!container) return;

  if (user) {
    const displayName = (user.displayName || user.email || '已登入').replace(/</g, '&lt;');
    const avatar = user.photoURL
      ? `<img src="${user.photoURL}" alt="${displayName}" class="w-6 h-6 rounded-full object-cover border border-slate-200" />`
      : `<span class="w-6 h-6 rounded-full bg-teal-600 text-white text-[11px] font-bold flex items-center justify-center">${displayName.charAt(0).toUpperCase()}</span>`;

    container.innerHTML = `
      <div class="flex items-center gap-1 sm:gap-1.5 pl-1.5 pr-2 py-1 rounded-xl bg-slate-100 border border-slate-200/80">
        ${avatar}
        <span class="hidden md:inline text-xs font-semibold text-slate-700 max-w-[92px] truncate" title="${displayName}">${displayName}</span>
        <button onclick="signInWithGoogle()" ${isSigningIn ? 'disabled' : ''} class="text-[11px] font-bold text-teal-700 hover:text-teal-800 px-1.5 py-0.5 rounded-md hover:bg-white transition cursor-pointer" title="切換其他 Google 帳號（各自獨立紀錄經驗值）">切換</button>
        <button onclick="signOutFirebase()" class="text-[11px] font-bold text-slate-500 hover:text-rose-600 px-1.5 py-0.5 rounded-md hover:bg-white transition cursor-pointer" title="登出並切回本機訪客模式">登出</button>
      </div>
    `;
  } else {
    container.innerHTML = `
      <button id="btn-google-signin" onclick="signInWithGoogle()" ${isSigningIn ? 'disabled' : ''}
        class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-bold transition cursor-pointer"
        title="使用 Google 帳號登入，依帳號獨立儲存經驗值與學習進度">
        <i data-lucide="cloud" class="w-3.5 h-3.5"></i>
        <span class="hidden sm:inline">${isSigningIn ? '登入中...' : '帳號登入'}</span>
      </button>
    `;
  }
  refreshIcons();
}

async function writeCloudSnapshot(stateObj, targetUser = currentUser, merge = false) {
  if (!targetUser || !targetUser.uid || !stateObj || !db || !firebaseSdk) return;
  try {
    const { doc, setDoc } = firebaseSdk;
    const payload = JSON.parse(JSON.stringify(stateObj));
    await setDoc(
      doc(db, 'users', targetUser.uid),
      {
        ...payload,
        email: targetUser.email || '',
        displayName: targetUser.displayName || '',
        updatedAt: new Date().toISOString()
      },
      { merge }
    );
  } catch (err) {
    console.error('[Firebase] 雲端寫入失敗:', err);
    if (!cloudPermissionWarned) {
      cloudPermissionWarned = true;
      showToast('雲端同步受限，已自動為此帳號獨立保存於本機瀏覽器', 'warning');
    }
  }
}

/**
 * 立即將排程中尚未送出的最新經驗值寫入雲端（用於切換帳號、登出、關閉分頁前）
 */
export async function flushPendingCloudSync() {
  clearTimeout(syncTimer);
  syncTimer = null;
  if (!pendingUser || !pendingSnapshot) return;
  const usr = pendingUser;
  const snap = pendingSnapshot;
  pendingUser = null;
  pendingSnapshot = null;
  await writeCloudSnapshot(snap, usr, false);
}

export function syncStateToCloud(stateObj) {
  if (!currentUser || !isCloudHydratedForActiveUser()) return;
  pendingUser = currentUser;
  pendingSnapshot = JSON.parse(JSON.stringify(stateObj));
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    flushPendingCloudSync();
  }, 450);
}

export async function overwriteCloudSnapshot(stateObj) {
  clearTimeout(syncTimer);
  syncTimer = null;
  pendingUser = null;
  pendingSnapshot = null;
  if (!currentUser) return;
  const snapshotCopy = JSON.parse(JSON.stringify(stateObj));
  markCloudHydrated(currentUser.uid);
  await writeCloudSnapshot(snapshotCopy, currentUser, false);
}

export async function signInWithGoogle() {
  if (!auth || !firebaseSdk) {
    showToast('雲端認證模組尚未就緒，請確認網路連線', 'warning');
    return;
  }
  if (isSigningIn) return;
  isSigningIn = true;

  // 切換帳號前，務必先把前一個帳號尚未送出的最新經驗值寫回雲端！
  await flushPendingCloudSync();
  updateAuthUI(currentUser);

  const { GoogleAuthProvider, signInWithPopup, signInWithRedirect } = firebaseSdk;
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  try {
    const result = await signInWithPopup(auth, provider);
    showToast(
      `☁️ 已切換至 ${result.user.displayName || result.user.email || '雲端帳號'} 的專屬學習紀錄`,
      'success'
    );
  } catch (err) {
    if (
      err.code === 'auth/popup-blocked' ||
      err.code === 'auth/operation-not-supported-in-this-environment'
    ) {
      try {
        await signInWithRedirect(auth, provider);
        return;
      } catch (redirectErr) {
        console.error('[Firebase] Redirect 登入失敗:', redirectErr);
      }
    } else if (
      err.code === 'auth/cancelled-popup-request' ||
      err.code === 'auth/popup-closed-by-user'
    ) {
      showToast('已關閉帳號選擇視窗', 'info');
    } else {
      console.error('[Firebase] Google 登入失敗:', err);
      showToast(`登入失敗：${err.code || err.message}`, 'warning');
    }
  } finally {
    isSigningIn = false;
    updateAuthUI(currentUser);
  }
}

export async function signOutFirebase() {
  if (!auth || !firebaseSdk) return;
  // 登出前強制將此帳號最後一筆經驗變更寫入雲端
  await flushPendingCloudSync();
  try {
    await firebaseSdk.signOut(auth);
    showToast('已登出帳號，切換回本機訪客獨立紀錄', 'info');
  } catch (err) {
    console.error('[Firebase] 登出失敗:', err);
  }
}

export async function initFirebaseCloudSync() {
  setCloudSyncHandler(syncStateToCloud);
  setCloudOverwriteHandler(overwriteCloudSnapshot);

  // 若啟動時本機快取已有上次登入者資訊，先預渲染頂部頭像避免閃爍
  const cachedUser = getActiveUser();
  if (cachedUser) {
    updateAuthUI(cachedUser);
  }

  // 當使用者關閉分頁或重新整理 (F5) 時，立即送出尚未滿 450ms 的雲端儲存
  if (typeof window !== 'undefined') {
    window.addEventListener('pagehide', () => {
      flushPendingCloudSync();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        flushPendingCloudSync();
      }
    });
  }

  try {
    const [appMod, analyticsMod, authMod, firestoreMod] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.12.5/firebase-analytics.js'),
      import('https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js')
    ]);

    firebaseSdk = {
      ...authMod,
      ...firestoreMod
    };

    const app = appMod.initializeApp(firebaseConfig);
    try {
      analyticsMod.getAnalytics(app);
    } catch (e) {
      console.warn('[Firebase] Analytics skipped:', e);
    }

    auth = authMod.getAuth(app);
    db = firestoreMod.getFirestore(app);

    authMod
      .getRedirectResult(auth)
      .then((result) => {
        if (result?.user) {
          showToast(
            `☁️ 已載入 ${result.user.displayName || result.user.email || '雲端帳號'} 的專屬學習紀錄`,
            'success'
          );
        }
      })
      .catch((err) => {
        console.error('[Firebase] Redirect 結果讀取失敗:', err);
      });

    authMod.onAuthStateChanged(auth, async (user) => {
      const previousUid = currentUser?.uid || getActiveUser()?.uid || null;
      currentUser = user;

      // 清除任何殘留計時器（上一位帳號已在 signIn / signOut 前 flush 完畢）
      clearTimeout(syncTimer);
      syncTimer = null;
      pendingUser = null;
      pendingSnapshot = null;

      updateAuthUI(user);

      if (user) {
        // 1. 讀取雲端前先鎖定寫入，並切換至該 UID 的專屬本機儲存空間
        markCloudHydrated(null);
        switchAccountSession(user);

        // 2. 讀取雲端該 UID 的專屬進度
        try {
          const ref = firestoreMod.doc(db, 'users', user.uid);
          const snap = await firestoreMod.getDoc(ref);
          if (!currentUser || currentUser.uid !== user.uid) return;

          if (snap.exists()) {
            const localIsNewer = mergeCloudData(snap.data());
            markCloudHydrated(user.uid);
            if (localIsNewer) {
              await writeCloudSnapshot(appState, user, false);
            }
          } else {
            markCloudHydrated(user.uid);
            await writeCloudSnapshot(appState, user, false);
          }

          // 3. 同步載入教師建立之雲端互動病歷案例
          fetchCloudEhrCases();
        } catch (err) {
          console.error('[Firebase] 讀取雲端資料失敗:', err);
          if (!cloudPermissionWarned) {
            cloudPermissionWarned = true;
            showToast('雲端讀取受限，目前以此帳號專屬本機空間獨立紀錄經驗值', 'warning');
          }
        }
      } else if (previousUid !== null) {
        markCloudHydrated(null);
        switchAccountSession(null);
      }
    });
  } catch (err) {
    console.warn('[Firebase] 離線或無法載入 Firebase SDK，維持本機儲存模式:', err);
  }
}

// =========================================================================
// Phase 2 教師端雲端查詢與互動病歷案例管理 API
// =========================================================================

/**
 * 教師端讀取 Firestore 學生學習進度（支援依班級代碼篩選）
 */
export async function fetchAllStudentsForTeacher(classCodeFilter = 'ALL') {
  if (!db || !firebaseSdk || !currentUser) {
    return { ok: false, reason: 'not-signed-in', students: [] };
  }
  try {
    const { collection, getDocs } = firebaseSdk;
    const snap = await getDocs(collection(db, 'users'));
    const students = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() || {};
      const cls = String(data.classCode || 'NURS114A').toUpperCase();
      if (classCodeFilter !== 'ALL' && cls !== classCodeFilter) return;
      students.push({
        uid: docSnap.id,
        displayName: data.displayName || data.email?.split('@')[0] || `學生 ${docSnap.id.slice(0, 6)}`,
        email: data.email || '',
        role: data.role || 'student',
        classCode: cls,
        xp: Number(data.xp) || 0,
        viewedIds: Array.isArray(data.viewedIds) ? data.viewedIds : [],
        wordQuizPassedIds: Array.isArray(data.wordQuizPassedIds) ? data.wordQuizPassedIds : [],
        contextQuizPassedIds: Array.isArray(data.contextQuizPassedIds) ? data.contextQuizPassedIds : [],
        verifiedIds: Array.isArray(data.verifiedIds) ? data.verifiedIds : [],
        masteredIds: Array.isArray(data.masteredIds) ? data.masteredIds : [],
        masteredAbbrIds: Array.isArray(data.masteredAbbrIds) ? data.masteredAbbrIds : [],
        checkinDates: Array.isArray(data.checkinDates) ? data.checkinDates : [],
        totalAnswered: Number(data.totalAnswered) || 0,
        totalCorrect: Number(data.totalCorrect) || 0,
        errorLog: Array.isArray(data.errorLog) ? data.errorLog : [],
        updatedAt: data.updatedAt || (data.updatedAtMs ? new Date(data.updatedAtMs).toISOString() : '')
      });
    });
    return { ok: true, reason: '', students };
  } catch (err) {
    console.warn('[Firebase] 教師讀取學生清單受限:', err);
    return { ok: false, reason: err?.code || 'permission-denied', students: [] };
  }
}

/**
 * 讀取 Firestore cases 集合中之教師自訂模擬病歷
 */
export async function fetchCloudEhrCases() {
  if (!db || !firebaseSdk) return [];
  try {
    const { collection, getDocs } = firebaseSdk;
    const snap = await getDocs(collection(db, 'cases'));
    const cases = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      if (d && d.title && Array.isArray(d.sections)) {
        cases.push({ ...d, id: docSnap.id, isBuiltin: false });
      }
    });
    setCloudEhrCases(cases);
    if (typeof _onCasesUpdatedHandler === 'function') _onCasesUpdatedHandler();
    return cases;
  } catch (err) {
    console.warn('[Firebase] 讀取雲端模擬病歷略過:', err?.code || err?.message);
    return [];
  }
}

/**
 * 儲存教師新增之互動式模擬病歷（同時備份於本機並於登入時寫入 Firestore cases/{id}）
 */
export async function saveCloudEhrCase(caseObj) {
  if (!caseObj || !caseObj.id) return { ok: false, syncedCloud: false };

  const localList = getCustomEhrCases().filter((c) => c.id !== caseObj.id);
  localList.push({ ...caseObj, isBuiltin: false });
  saveLocalCustomEhrCases(localList);

  let syncedCloud = false;
  if (db && firebaseSdk && currentUser) {
    try {
      const { doc, setDoc } = firebaseSdk;
      await setDoc(doc(db, 'cases', caseObj.id), {
        ...caseObj,
        createdBy: currentUser.email || currentUser.uid,
        updatedAt: new Date().toISOString()
      });
      syncedCloud = true;
      await fetchCloudEhrCases();
    } catch (err) {
      console.warn('[Firebase] 雲端儲存病歷案例失敗，已改存於本機:', err);
    }
  }

  if (typeof _onCasesUpdatedHandler === 'function') _onCasesUpdatedHandler();
  return { ok: true, syncedCloud };
}

/**
 * 刪除教師自訂之模擬病歷
 */
export async function deleteCloudEhrCase(caseId) {
  const nextLocal = getCustomEhrCases().filter((c) => c.id !== caseId);
  saveLocalCustomEhrCases(nextLocal);

  if (db && firebaseSdk && currentUser && typeof firebaseSdk.deleteDoc === 'function') {
    try {
      const { doc, deleteDoc } = firebaseSdk;
      await deleteDoc(doc(db, 'cases', caseId));
      await fetchCloudEhrCases();
    } catch (err) {
      console.warn('[Firebase] 雲端刪除病歷略過:', err);
    }
  }
  if (typeof _onCasesUpdatedHandler === 'function') _onCasesUpdatedHandler();
}
