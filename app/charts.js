// Hearth Ledger charts: small SVG builders, no library.
// Every chart is drawn from the household's own figures at render time,
// so an edit anywhere in the app redraws it.

// A donut of spending by category. slices: [{label, value, color}].
export function donutChart(slices, size = 200, thickness = 30) {
  const total = slices.reduce((sum, slice) => sum + slice.value, 0) || 1;
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const rings = slices
    .filter((slice) => slice.value > 0)
    .map((slice) => {
      const frac = slice.value / total;
      const dash = `${(frac * circumference).toFixed(1)} ${(circumference - frac * circumference).toFixed(1)}`;
      const ring = `<circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="${slice.color}" stroke-width="${thickness}" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset * circumference).toFixed(1)}" />`;
      offset += frac;
      return ring;
    })
    .join('');
  const legend = slices
    .filter((slice) => slice.value > 0)
    .map(
      (slice) =>
        `<li><span class="dot" style="background:${slice.color}"></span>${slice.label} <b>$${slice.value.toFixed(0)}</b></li>`,
    )
    .join('');
  return `<div class="donut-wrap"><svg class="donut" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category"><circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="#e9e2d3" stroke-width="${thickness}" />${rings}<text x="50%" y="47%" text-anchor="middle" class="donut-total">$${total.toFixed(0)}</text><text x="50%" y="60%" text-anchor="middle" class="donut-label">spent in Nov</text></svg><ul class="legend">${legend}</ul></div>`;
}

// Grouped bars: income vs spending per month. rows: [{month, income, spent}].
export function monthBars(rows, height = 220) {
  const max = Math.max(...rows.flatMap((row) => [row.income, row.spent])) * 1.05;
  const barW = 26;
  const gap = 8;
  const groupW = barW * 2 + gap;
  const width = rows.length * (groupW + 26) + 10;
  const bars = rows
    .map((row, i) => {
      const x = 10 + i * (groupW + 26);
      const incomeH = (row.income / max) * (height - 34);
      const spentH = (row.spent / max) * (height - 34);
      return `<g>
        <rect x="${x}" y="${(height - 30 - incomeH).toFixed(1)}" width="${barW}" height="${incomeH.toFixed(1)}" rx="4" fill="#2f6b4f"><title>${row.month} income $${row.income}</title></rect>
        <rect x="${x + barW + gap}" y="${(height - 30 - spentH).toFixed(1)}" width="${barW}" height="${spentH.toFixed(1)}" rx="4" fill="#c98a1b"><title>${row.month} spending $${row.spent}</title></rect>
        <text x="${x + groupW / 2}" y="${height - 10}" text-anchor="middle" class="axis">${row.month}</text>
      </g>`;
    })
    .join('');
  return `<svg class="bars" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Income versus spending, June to November">${bars}</svg>
  <p class="chart-key"><span class="dot" style="background:#2f6b4f"></span> Income &nbsp; <span class="dot" style="background:#c98a1b"></span> Spending</p>`;
}

// A horizontal bar for one budget line: spent against planned.
export function budgetBar(spent, planned, color) {
  const pct = planned > 0 ? Math.min(100, (spent / planned) * 100) : 0;
  const over = spent > planned;
  return `<div class="bar-track"><div class="bar-fill${over ? ' over' : ''}" style="width:${pct.toFixed(1)}%;background:${over ? '#b3402e' : color}"></div></div>`;
}
