// =========================================================================
// 雲端服務層：Firebase Auth 多帳號獨立切換與 Firestore 專屬紀錄同步
// =========================================================================

import {
  appState,
  mergeCloudData,
  switchAccountSession,
  setCloudSyncHandler,
  setCloudOverwriteHandler
} from './state.js';
import { showToast, refreshIcons } from './utils.js';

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
let isSigningIn = false;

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

async function writeCloudSnapshot(stateObj, targetUser = currentUser, merge = true) {
  if (!targetUser || !stateObj || !db || !firebaseSdk) return;
  try {
    const { doc, setDoc } = firebaseSdk;
    await setDoc(
      doc(db, 'users', targetUser.uid),
      {
        ...stateObj,
        email: targetUser.email || '',
        displayName: targetUser.displayName || '',
        updatedAt: new Date().toISOString()
      },
      { merge }
    );
  } catch (err) {
    console.error('[Firebase] 雲端寫入失敗:', err);
    showToast('雲端同步失敗，請確認 Firestore 安全規則已發布', 'warning');
  }
}

export function syncStateToCloud(stateObj) {
  if (!currentUser) return;
  const snapshotUser = currentUser;
  const snapshotCopy = JSON.parse(JSON.stringify(stateObj));
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    if (currentUser && currentUser.uid === snapshotUser.uid) {
      writeCloudSnapshot(snapshotCopy, snapshotUser, true);
    }
  }, 600);
}

export async function overwriteCloudSnapshot(stateObj) {
  if (!currentUser) return;
  clearTimeout(syncTimer);
  const snapshotCopy = JSON.parse(JSON.stringify(stateObj));
  await writeCloudSnapshot(snapshotCopy, currentUser, false);
}

export async function signInWithGoogle() {
  if (!auth || !firebaseSdk) {
    showToast('雲端認證模組尚未就緒，請確認網路連線', 'warning');
    return;
  }
  if (isSigningIn) return;
  isSigningIn = true;
  clearTimeout(syncTimer);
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
  clearTimeout(syncTimer);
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
      const previousUid = currentUser?.uid || null;
      currentUser = user;
      clearTimeout(syncTimer);
      updateAuthUI(user);

      if (user) {
        // 1. 先立即切換至該 UID 的專屬本機儲存空間，清空前一位使用者或訪客的畫面數據
        switchAccountSession(user);

        // 2. 讀取雲端該 UID 的專屬進度
        try {
          const ref = firestoreMod.doc(db, 'users', user.uid);
          const snap = await firestoreMod.getDoc(ref);
          // 確認等待期間使用者未再次切換成其他帳號
          if (!currentUser || currentUser.uid !== user.uid) return;

          if (snap.exists()) {
            mergeCloudData(snap.data());
            await writeCloudSnapshot(appState, user, true);
          } else {
            await writeCloudSnapshot(appState, user, false);
          }
        } catch (err) {
          console.error('[Firebase] 讀取雲端資料失敗:', err);
          showToast('讀取雲端進度失敗，請檢查 Firestore 規則', 'warning');
        }
      } else if (previousUid !== null) {
        // 從已登入狀態登出：立即切回獨立的本機訪客紀錄
        switchAccountSession(null);
      }
    });
  } catch (err) {
    console.warn('[Firebase] 離線或無法載入 Firebase SDK，維持本機訪客儲存模式:', err);
  }
}
