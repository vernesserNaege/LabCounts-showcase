// Excerpt from LabCounts (night mode and reduced-motion-aware count-up). Shown for reading only:
// it depends on the rest of the app and does not run on its own.
// Copyright (c) 2026 Naegele Quito. All rights reserved.

/* ---------- Night mode ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('labcounts-theme', theme); } catch {}
  const night = theme === 'night';
  $('theme-toggle').textContent = night ? 'Day mode' : 'Night mode';
  $('theme-toggle').setAttribute('aria-pressed', String(night));
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = night ? '#160a18' : '#f1caa7';
}
$('theme-toggle').onclick = () => applyTheme(document.documentElement.getAttribute('data-theme') === 'night' ? 'day' : 'night');
applyTheme(document.documentElement.getAttribute('data-theme') || 'day');

/* ---------- Count-up balance (once, after real data arrives) ---------- */
let countedUp = false;
function countUp() {
  if (countedUp || typeof sharedReady === 'undefined' || !sharedReady || !setupDone()) return;
  countedUp = true;
  const target = cash();
  if (reducedMotion() || !target) return;
  const start = performance.now(), ms = 900;
  const step = now => {
    const p = Math.min(1, (now - start) / ms), eased = 1 - Math.pow(1 - p, 3);
    $('balance').textContent = money(p < 1 ? round(target * eased) : cash());
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
