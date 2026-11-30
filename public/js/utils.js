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
 * 使用 Web Speech API 朗讀美式英文
 */
export function speakUS(text, rate = 1.0) {
  try {
    if (!('speechSynthesis' in window)) {
      showToast('此瀏覽器不支援語音合成功能', 'warning');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  } catch (e) {
    showToast('語音播放失敗，請稍後再試', 'warning');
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
