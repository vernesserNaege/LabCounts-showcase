// Excerpt from LabCounts (hand-built SVG charts, no chart library). Shown for reading only:
// it depends on the rest of the app and does not run on its own.
// Copyright (c) 2026 Naegele Quito. All rights reserved.

/* ---------- Charts (plain SVG, no libraries) ---------- */
function donut(slices, total) {
  const r = 70, C = 2 * Math.PI * r;
  let offset = 0;
  const rings = slices.map(s => {
    const len = total ? (s.value / total) * C : 0;
    const ring = `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${s.color}" stroke-width="26" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 100 100)"><title>${esc(s.label)}: ${money(s.value)}</title></circle>`;
    offset += len;
    return ring;
  }).join('');
  return `<svg class="chart donut" viewBox="0 0 200 200" role="img" aria-label="Spending by category"><circle cx="100" cy="100" r="${r}" fill="none" class="chart-track" stroke-width="26"/>${rings}<text x="100" y="95" text-anchor="middle" class="chart-label">Money out</text><text x="100" y="118" text-anchor="middle" class="chart-value">${esc(compact(total))}</text></svg>`;
}

function bars(months) {
  const max = Math.max(1, ...months.flatMap(m => [m.in, m.out])), W = 320, H = 160, base = 132, group = W / months.length;
  const body = months.map((m, i) => {
    const x = i * group + group / 2, hIn = (m.in / max) * 110, hOut = (m.out / max) * 110;
    return `<rect x="${x - 15}" y="${base - hIn}" width="13" height="${hIn}" rx="3" fill="#a9537f"><title>${esc(monthName(m.month, 'short'))} money in: ${money(m.in)}</title></rect>` +
      `<rect x="${x + 2}" y="${base - hOut}" width="13" height="${hOut}" rx="3" fill="#df7694"><title>${esc(monthName(m.month, 'short'))} money out: ${money(m.out)}</title></rect>` +
      `<text x="${x}" y="${base + 18}" text-anchor="middle" class="chart-axis">${esc(new Date(m.month + '-15T12:00:00Z').toLocaleDateString('en-US', {timeZone: 'UTC', month: 'short'}))}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Money in and out by month"><line x1="0" x2="${W}" y1="${base}" y2="${base}" class="chart-grid"/>${body}</svg>`;
}

function cashLine() {
  const end = today(), start = [addDays(end, -89), openingDate()].sort().at(-1);
  const days = Math.max(1, serial(end) - serial(start) + 1), list = counted();
  let balance = openingBalance() + list.filter(t => t.date >= openingDate() && t.date < start).reduce((n, t) => n + (t.type === 'in' ? t.amount : -t.amount), 0);
  const points = [];
  for (let i = 0; i < days; i++) {
    const d = addDays(start, i);
    for (const t of list) if (t.date === d && d >= openingDate()) balance += t.type === 'in' ? t.amount : -t.amount;
    points.push({d, v: round(balance)});
  }
  const W = 320, H = 150, lo = Math.min(0, ...points.map(p => p.v)), hi = Math.max(1, ...points.map(p => p.v));
  const x = i => (points.length === 1 ? W / 2 : (i / (points.length - 1)) * W), y = v => 12 + (1 - (v - lo) / (hi - lo || 1)) * (H - 36);
  const line = points.map((p, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.v).toFixed(1)).join(' ');
  const area = line + ` L${x(points.length - 1).toFixed(1)} ${H - 24} L${x(0).toFixed(1)} ${H - 24} Z`;
  const last = points.at(-1);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Cash over the last ${days} days"><defs><linearGradient id="cash-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#df7694" stop-opacity=".45"/><stop offset="1" stop-color="#f1caa7" stop-opacity="0"/></linearGradient></defs><path d="${area}" fill="url(#cash-fill)"/><path d="${line}" fill="none" stroke="#a9537f" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${x(points.length - 1)}" cy="${y(last.v)}" r="5" fill="#f1caa7" stroke="#a9537f" stroke-width="2"/><text x="0" y="${H - 6}" class="chart-axis">${esc(dateLabel(start))}</text><text x="${W}" y="${H - 6}" text-anchor="end" class="chart-axis">Today · ${esc(money(last.v))}</text></svg>`;
}

/* ---------- Insights page and monthly summary ---------- */
let insightsMonth = null;
