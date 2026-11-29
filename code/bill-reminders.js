// Excerpt from LabCounts (bill reminders on Home). Shown for reading only:
// it depends on the rest of the app and does not run on its own.
// Copyright (c) 2026 Naegele Quito. All rights reserved.

/* ---------- Bill reminders ---------- */
function renderDueSoon() {
  const t = today(), soon = upcomingExpenses().filter(o => o.date && o.date <= addDays(t, 3) && !o.amountMissing).sort((a, b) => a.date.localeCompare(b.date));
  const node = $('due-soon');
  node.classList.toggle('hidden', !soon.length || page !== 'home');
  const badge = document.querySelector('[data-page="home"] .nav-badge');
  if (badge) { badge.textContent = soon.length; badge.classList.toggle('hidden', !soon.length); }
  if (!soon.length) return;
  const when = d => { const n = serial(d) - serial(t); return n < 0 ? 'overdue by ' + -n + ' day' + (n === -1 ? '' : 's') : n === 0 ? 'due today' : n === 1 ? 'due tomorrow' : 'due in ' + n + ' days'; };
  node.innerHTML = `<div class="due-head"><b>Heads up</b><span class="small">${soon.length} bill${soon.length === 1 ? '' : 's'} need${soon.length === 1 ? 's' : ''} attention</span></div>` +
    soon.map(o => `<div class="due-row ${o.date < t ? 'late' : ''}"><span><b>${esc(o.name)}</b> · ${when(o.date)} · ${money(o.remaining)}</span>${typeof canEnter !== 'undefined' && canEnter ? `<button class="paid-btn" data-pay="${esc(o.id)}">Pay</button>` : ''}</div>`).join('');
}
