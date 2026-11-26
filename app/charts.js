// Small SVG charts, drawn from the data in data.js. No library, no network:
// every chart is plain inline SVG with axes, gridlines and labelled values.

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const rounded = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = rounded * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  const abs = Math.abs(v);
  if (abs >= 1000) return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// A line chart over YEARS. options: { width, height, unit, decimals, color,
// zero (force the axis through zero), area (fill under the line) }.
export function lineChart(years, values, options = {}) {
  const width = options.width ?? 760;
  const height = options.height ?? 300;
  const padL = 56;
  const padR = 16;
  const padT = 14;
  const padB = 30;
  const pts = years.map((y, i) => ({ x: y, y: values[i] })).filter((p) => p.y !== null && p.y !== undefined);
  let min = Math.min(...pts.map((p) => p.y));
  let max = Math.max(...pts.map((p) => p.y));
  if (options.zero) min = Math.min(0, min);
  const pad = (max - min) * 0.08 || 1;
  min -= pad;
  max += pad;
  const x = (year) => padL + ((year - years[0]) / (years[years.length - 1] - years[0])) * (width - padL - padR);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (height - padT - padB);
  const ticks = niceTicks(min, max);
  const grid = ticks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}" class="grid"/>` +
        `<text x="${padL - 8}" y="${y(t) + 4}" class="tick" text-anchor="end">${escape(fmtTick(t))}${options.unit ? ' ' + escape(options.unit) : ''}</text>`,
    )
    .join('');
  const labels = years
    .filter((_, i) => i % 2 === 0 || i === years.length - 1)
    .map((yr) => `<text x="${x(yr)}" y="${height - 8}" class="tick" text-anchor="middle">${yr}</text>`)
    .join('');
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.x).toFixed(1)},${y(p.y).toFixed(1)}`).join(' ');
  const area =
    options.area === false
      ? ''
      : `<path d="${line} L${x(pts[pts.length - 1].x).toFixed(1)},${y(min).toFixed(1)} L${x(pts[0].x).toFixed(1)},${y(min).toFixed(1)} Z" class="area" fill="${options.color ?? '#0e7c7b'}" fill-opacity="0.12"/>`;
  const dots = pts
    .map(
      (p) =>
        `<circle cx="${x(p.x).toFixed(1)}" cy="${y(p.y).toFixed(1)}" r="3.5" class="dot" fill="${options.color ?? '#0e7c7b'}"/>` +
        `<title>${p.x}: ${fmtTick(p.y)}${options.unit ? ' ' + escape(options.unit) : ''}</title>`,
    )
    .join('');
  const last = pts[pts.length - 1];
  const lastLabel = `<text x="${x(last.x) - 4}" y="${y(last.y) - 10}" class="last" text-anchor="end">${escape(fmtTick(last.y))}${options.unit ? ' ' + escape(options.unit) : ''}</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart, ${escape(options.label ?? '')}" preserveAspectRatio="xMidYMid meet">${grid}${area}<path d="${line}" class="line" stroke="${options.color ?? '#0e7c7b'}" fill="none"/>${dots}${lastLabel}${labels}</svg>`;
}

// A vertical bar chart over YEARS.
export function barChart(years, values, options = {}) {
  const width = options.width ?? 760;
  const height = options.height ?? 300;
  const padL = 56;
  const padR = 16;
  const padT = 22;
  const padB = 30;
  const pts = years.map((y, i) => ({ x: y, y: values[i] })).filter((p) => p.y !== null && p.y !== undefined);
  let min = Math.min(0, ...pts.map((p) => p.y));
  let max = Math.max(...pts.map((p) => p.y));
  const pad = (max - min) * 0.06 || 1;
  max += pad;
  const slot = (width - padL - padR) / years.length;
  const barW = Math.min(44, slot * 0.62);
  const x = (year) => padL + (years.indexOf(year) + 0.5) * slot;
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (height - padT - padB);
  const zeroY = y(0);
  const ticks = niceTicks(min, max);
  const grid = ticks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}" class="grid"/>` +
        `<text x="${padL - 8}" y="${y(t) + 4}" class="tick" text-anchor="end">${escape(fmtTick(t))}${options.unit ? ' ' + escape(options.unit) : ''}</text>`,
    )
    .join('');
  const labels = years.map((yr) => `<text x="${x(yr)}" y="${height - 8}" class="tick" text-anchor="middle">${yr}</text>`).join('');
  const bars = pts
    .map((p) => {
      const top = Math.min(y(p.y), zeroY);
      const h = Math.abs(zeroY - y(p.y));
      const neg = p.y < 0;
      return `<rect x="${(x(p.x) - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="2" fill="${neg ? '#b3382e' : (options.color ?? '#12395b')}"><title>${p.x}: ${fmtTick(p.y)}${options.unit ? ' ' + escape(options.unit) : ''}</title></rect>`;
    })
    .join('');
  const vals = pts
    .map((p) => `<text x="${x(p.x)}" y="${(p.y < 0 ? y(p.y) + 14 : y(p.y) - 6).toFixed(1)}" class="barval" text-anchor="middle">${escape(fmtTick(p.y))}</text>`)
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart, ${escape(options.label ?? '')}" preserveAspectRatio="xMidYMid meet">${grid}<line x1="${padL}" y1="${zeroY}" x2="${width - padR}" y2="${zeroY}" class="zero"/>${bars}${vals}${labels}</svg>`;
}

// Horizontal bars for shares (age groups, sectors).
export function shareBars(rows, options = {}) {
  const width = options.width ?? 760;
  const rowH = 44;
  const height = rows.length * rowH + 8;
  const padL = 190;
  const padR = 64;
  const max = Math.max(...rows.map((r) => r.share));
  const x = (v) => padL + (v / (max * 1.12)) * (width - padL - padR);
  const body = rows
    .map((r, i) => {
      const cy = 8 + i * rowH + rowH / 2;
      return `<text x="${padL - 12}" y="${cy + 4}" class="sharelabel" text-anchor="end">${escape(r.label)}</text>` +
        `<rect x="${padL}" y="${cy - 11}" width="${Math.max(x(r.share) - padL, 2).toFixed(1)}" height="22" rx="3" fill="${options.color ?? '#0e7c7b'}"/>` +
        `<text x="${x(r.share) + 8}" y="${cy + 4}" class="shareval">${escape(r.value ?? `${r.share}%`)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escape(options.label ?? 'Shares')}" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
}
