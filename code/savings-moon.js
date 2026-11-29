// Excerpt from LabCounts (savings goal progress drawn as a filling moon). Shown for reading only:
// it depends on the rest of the app and does not run on its own.
// Copyright (c) 2026 Naegele Quito. All rights reserved.

// A moon that fills with light from the bottom as the goal is reached.
function moon(pct, id) {
  const p = Math.max(0, Math.min(1, pct)), top = 6 + 52 * (1 - p);
  return `<svg class="goal-moon" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="glow-${id}" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#fff6ea"/><stop offset="1" stop-color="#f1caa7"/></radialGradient><clipPath id="fill-${id}"><rect x="0" y="${top}" width="64" height="64"/></clipPath></defs><circle cx="32" cy="32" r="26" class="moon-dark"/><circle cx="32" cy="32" r="26" fill="url(#glow-${id})" clip-path="url(#fill-${id})"/>${p >= 1 ? '<circle cx="32" cy="32" r="30" fill="none" stroke="#f1caa7" stroke-width="2" opacity=".7"/>' : ''}</svg>`;
}
