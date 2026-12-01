// =========================================================================
// 工具層：美式語音合成 (TTS)、彈窗 (Modal)、浮動通知 (Toast) 與通用輔助函式
// =========================================================================

/**
 * 重新渲染頁面上所有 Lucide SVG 圖示
 */
export function refreshIcons() {
  if (typeof window !== 'undefined' && window.lucide) {
    window.lucide.createIcons();
  }
}

/**
 * 檢查目前瀏覽器環境是否完整支援 Web Speech API 語音合成
 */
export function isSpeechSynthesisSupported() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.speechSynthesis) &&
    typeof window.speechSynthesis.speak === 'function' &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

/**
 * 使用 Web Speech API 朗讀美式英文（含 window.speechSynthesis 支援度檢查與錯誤防呆）
 */
export function speakUS(text, rate = 1.0) {
  try {
    const cleanText = String(text ?? '').trim();
    if (!cleanText) return false;

    if (!isSpeechSynthesisSupported()) {
      showToast('目前瀏覽器環境不支援語音朗讀，建議使用 Chrome、Edge 或 Safari 開啟', 'warning');
      return false;
    }

    if (typeof window.speechSynthesis.cancel === 'function') {
      window.speechSynthesis.cancel();
    }

    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = 'en-US';
    utter.rate = Number.isFinite(Number(rate)) ? Number(rate) : 1.0;
    utter.onerror = (event) => {
      const errType = event?.error || '';
      if (errType === 'canceled' || errType === 'interrupted') return;
      showToast('語音播放失敗，請確認裝置音量或語音引擎設定', 'warning');
    };
    window.speechSynthesis.speak(utter);
    return true;
  } catch (e) {
    showToast('目前環境無法播放語音，請稍後再試或更換瀏覽器', 'warning');
    return false;
  }
}

/**
 * 顯示右上角浮動通知與 XP 獲得提示
 */
export function showToast(message, type = 'info') {
  const stack = document.getElementById('toast-stack');
  if (!stack) return;
  const styleMap = {
    xp: 'bg-indigo-600 text-white border-indigo-500',
    success: 'bg-emerald-600 text-white border-emerald-500',
    badge: 'bg-amber-500 text-white border-amber-400',
    warning: 'bg-rose-600 text-white border-rose-500',
    info: 'bg-slate-900 text-white border-slate-700'
  };
  const toast = document.createElement('div');
  toast.className = `xp-toast pointer-events-auto px-4 py-2.5 rounded-xl border shadow-lg text-xs font-bold ${styleMap[type] || styleMap.info}`;
  toast.textContent = message;
  stack.appendChild(toast);
  setTimeout(() => toast.remove(), 2900);
}

/**
 * 開啟共用彈窗並填入 HTML 內容
 */
export function openModal(htmlContent) {
  const contentEl = document.getElementById('modal-content');
  const backdropEl = document.getElementById('modal-backdrop');
  if (contentEl) contentEl.innerHTML = htmlContent;
  if (backdropEl) backdropEl.classList.remove('hidden');
  refreshIcons();
}

/**
 * 關閉共用彈窗
 */
export function closeModal() {
  const backdropEl = document.getElementById('modal-backdrop');
  if (backdropEl) backdropEl.classList.add('hidden');
}

/**
 * 綁定彈窗背景點擊關閉事件
 */
export function initModalBackdrop() {
  const backdropEl = document.getElementById('modal-backdrop');
  if (!backdropEl) return;
  backdropEl.addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  });
}

/**
 * Fisher-Yates 陣列隨機洗牌（回傳新陣列）
 */
export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 將秒數格式化為 MM:SS
 */
export function formatTime(sec) {
  const s = Math.max(0, sec);
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

/**
 * 轉義正規表示式特殊字元
 */
export function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
