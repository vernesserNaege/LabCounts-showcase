// Excerpt from LabCounts (CSV export with spreadsheet formula-injection guard). Shown for reading only:
// it depends on the rest of the app and does not run on its own.
// Copyright (c) 2026 Naegele Quito. All rights reserved.

/* ---------- CSV export ---------- */
// Text cells that start with = + - @ are prefixed with ' so spreadsheets never run them as formulas.
const csvCell = v => {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};
function exportCsv() {
  const rows = [['Date', 'Type', 'Description', 'Category', 'Amount', 'Status']];
  for (const t of model.transactions.slice().sort((a, b) => a.date.localeCompare(b.date))) {
    rows.push([t.date, t.type === 'in' ? 'Money in' : 'Money out', csvCell(t.name), csvCell(category(categoryOf(t)).label),
      (t.type === 'in' ? '' : '-') + t.amount.toFixed(2), t.voided ? 'Reversed' : 'Recorded']);
  }
  // The byte-order mark lets Excel read currency symbols such as ₱ correctly.
  download('labcounts-transactions-' + today() + '.csv', '﻿' + rows.map(r => r.join(',')).join('\r\n'), 'text/csv;charset=utf-8');
  notify('Transactions exported as a spreadsheet file.');
}
