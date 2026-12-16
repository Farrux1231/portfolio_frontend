/**
 * Yuklanish vaqtini konsolga yozadi: dev rejimida doim, production'da `?perf` bilan (masalan /?perf).
 * Vaqt sahifa ochilgan paytdan (navigationStart) hisoblanadi.
 */
const inBrowser = typeof window !== 'undefined';
export const perfOn = inBrowser && (import.meta.env.DEV || new URLSearchParams(window.location.search).has('perf'));

export const mark = (label: string) => {
  if (!perfOn) return;
  console.log(`[perf] ${String(Math.round(performance.now())).padStart(6)} ms  ${label}`);
};

if (perfOn) {
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) mark(`brauzer: ${e.name}`);
  }).observe({ type: 'paint', buffered: true });
  window.addEventListener('load', () => mark('brauzer: window load (hamma resurs yuklandi)'));
  document.addEventListener('DOMContentLoaded', () => mark('brauzer: DOMContentLoaded'));
}
