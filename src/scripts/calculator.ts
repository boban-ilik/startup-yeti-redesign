// SaaS metrics calculator UI (Summit design: live update, gauge, 12-month chart, share link).
// All numbers, bands and messages come from ./calc-core.js, which keeps the pre-Summit formulas.
// Everything runs in the browser; nothing is sent anywhere.
import { compute, fmt } from './calc-core.js';

type Level = 'warn' | 'ok' | 'good';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const input = (id: string) => $<HTMLInputElement>(id);

const defaults: Record<string, number> = { cMrr: 50000, cCust: 500, cCac: 900, cGm: 80, cChurn: 2, cNew: 5000 };
const urlKeys: Record<string, string> = { cMrr: 'mrr', cCust: 'customers', cCac: 'cac', cGm: 'margin', cChurn: 'churn', cNew: 'new' };
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function num(id: string): number {
  const v = parseFloat(input(id).value);
  return Number.isFinite(v) && v >= 0 ? v : 0;
}
function pill(el: HTMLElement, band: { level: Level; label: string } | null) {
  if (!band) { el.hidden = true; return; }
  el.hidden = false; el.className = `st ${band.level}`; el.textContent = band.label;
}
function mark(el: HTMLElement, v: number | null, lo: number, hi: number) {
  if (v === null) { el.style.display = 'none'; return; }
  el.style.left = `${Math.min(1, Math.max(0, (v - lo) / (hi - lo))) * 100}%`;
  el.style.display = '';
}
const col: Record<Level, string> = { warn: '#B91C1C', ok: '#C2410C', good: '#15803D' };
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

let tracked = false;

function calc(userEdit = false) {
  const mrr = num('cMrr'), nw = num('cNew');
  const r = compute({
    mrr, customers: num('cCust'), churn: num('cChurn'), cac: num('cCac'),
    margin: input('cGm').value, newMrr: nw,
  });
  input('cArpa').value = fmt.arpa(r.arpa);

  if (!r.ok) {
    $('gaugeText').textContent = '0:1';
    $('gaugeArc').setAttribute('stroke-dasharray', '0 100');
    $('verdict').textContent = '-';
    $('verdictText').textContent = 'Please fill in all fields to calculate metrics.';
    $('vLtv').textContent = '$0'; $('vRatio').textContent = '0:1'; $('vPay').textContent = '0 mo'; $('vGrow').textContent = '0%';
    $('vChurn').textContent = `${num('cChurn')}%`;
    pill($('stPay'), null); pill($('stChurn'), null); pill($('stRatio'), null);
    mark($('mPay'), null, 0, 36); mark($('mChurn'), null, 0, 4);
    $('adviceList').innerHTML = '<li><span>Please fill in all fields to calculate metrics.</span></li>';
    drawProj(mrr, num('cChurn') / 100, nw);
    return;
  }

  // GA4 key event, once per page view, only after the reader changes a number
  // (not for the example on load or numbers arriving through a share link).
  if (userEdit && !tracked) {
    tracked = true;
    // Non-bot sessions only (syTrack is undefined for bots).
    if ((window as any).syTrack) (window as any).syTrack('calculator_use', {});
  }

  $('gaugeText').textContent = fmt.ratio(r.ratio);
  $('gaugeArc').setAttribute('stroke-dasharray', `${Math.min(r.ratio / 6, 1) * 100} 100`);
  $('verdict').textContent = r.badge;
  $('verdictText').textContent = 'Target: 3:1 or higher';

  $('vLtv').textContent = fmt.ltv(r.ltv);
  $('vRatio').textContent = fmt.ratio(r.ratio);
  pill($('stRatio'), { level: r.level, label: r.badge });
  $('vPay').textContent = fmt.payback(r.paybackPeriod);
  pill($('stPay'), r.paybackBand); mark($('mPay'), r.paybackPeriod, 0, 36);
  $('vGrow').textContent = fmt.growth(r.growthRate);
  $('vChurn').textContent = `${r.churn}%`;
  pill($('stChurn'), r.churnBand); mark($('mChurn'), r.churn, 0, 4);

  $('adviceList').innerHTML = r.insights.map(({ level, text }: { level: Level; text: string }) =>
    `<li><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="none" stroke="${col[level]}" stroke-width="3"/><circle cx="11" cy="11" r="3.5" fill="${col[level]}"/></svg><span>${esc(text)}</span></li>`).join('');

  drawProj(mrr, r.churn / 100, nw);
}

// 12-month projection chart
const NS = 'http://www.w3.org/2000/svg';
const P = { l: 64, r: 676, t: 18, b: 262 };
const VB_W = 760;
let proj: { a: number[]; b: number[]; X: (m: number) => number; Y: (v: number) => number; g: SVGGElement } | null = null;

function el<K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number>, text?: string) {
  const e = document.createElementNS(NS, name);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  if (text != null) e.textContent = text;
  return e;
}
function short(v: number) {
  const a = Math.abs(v);
  return `${v < 0 ? '−' : ''}$${a >= 1e6 ? (a / 1e6).toFixed(a >= 1e7 ? 0 : 1) + 'M' : a >= 1e3 ? Math.round(a / 1e3) + 'k' : Math.round(a)}`;
}
function niceStep(r: number) {
  const p = Math.pow(10, Math.floor(Math.log10(r))), f = r / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
}

function drawProj(mrr: number, ch: number, nw: number) {
  const svg = $('projSvg') as unknown as SVGSVGElement;
  while (svg.childNodes.length > 1) svg.removeChild(svg.lastChild!);
  $('projRows').innerHTML = '';
  if (!(mrr > 0)) {
    proj = null;
    svg.appendChild(el('text', { x: 380, y: 150, 'text-anchor': 'middle', fill: '#64748B', 'font-size': 14 }, 'Add your MRR to see the projection.'));
    return;
  }
  const a = [mrr], b = [mrr];
  for (let i = 0; i < 12; i++) { a.push(a[i] * (1 - ch) + nw); b.push(b[i] * (1 - ch / 2) + nw); }
  const all = a.concat(b);
  let lo = Math.min(...all), hi = Math.max(...all);
  if (hi - lo < mrr * 0.02) { lo -= mrr * 0.05; hi += mrr * 0.05; }
  const st = niceStep((hi - lo) / 4), y0 = Math.floor(lo / st) * st, y1 = Math.ceil(hi / st) * st;
  const X = (m: number) => P.l + ((P.r - P.l) * m) / 12;
  const Y = (v: number) => P.b - ((P.b - P.t) * (v - y0)) / (y1 - y0);
  const font = { 'font-size': 12, 'font-family': 'Inter,sans-serif', fill: '#64748B' };

  for (let v = y0; v <= y1 + st / 2; v += st) {
    svg.appendChild(el('line', { x1: P.l, x2: P.r, y1: Y(v), y2: Y(v), stroke: '#E2E8F0', 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: P.l - 10, y: Y(v) + 4, 'text-anchor': 'end', ...font }, short(v)));
  }
  [0, 3, 6, 9, 12].forEach((m) => svg.appendChild(el('text', { x: X(m), y: P.b + 24, 'text-anchor': 'middle', ...font }, m === 0 ? 'Now' : `Month ${m}`)));

  const path = (s: number[]) => s.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
  svg.appendChild(el('path', { d: path(b), fill: 'none', stroke: '#F97316', 'stroke-width': 2.5, 'stroke-dasharray': '7 6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  svg.appendChild(el('path', { d: path(a), fill: 'none', stroke: '#0284C7', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));

  // End labels, nudged apart when they would overlap.
  let ya = Y(a[12]), yb = Y(b[12]);
  if (Math.abs(ya - yb) < 18) { const m = (ya + yb) / 2, s = ya >= yb ? 1 : -1; ya = m + 9 * s; yb = m - 9 * s; }
  ([[a, ya, '#0284C7'], [b, yb, '#F97316']] as const).forEach(([series, ly, color]) => {
    svg.appendChild(el('circle', { cx: X(12), cy: Y(series[12]), r: 4.5, fill: color, stroke: '#fff', 'stroke-width': 2 }));
    svg.appendChild(el('text', { x: X(12) + 12, y: ly + 4, fill: '#0F172A', 'font-size': 13, 'font-weight': 700, 'font-family': 'Inter,sans-serif' }, short(series[12])));
  });

  // Hover crosshair
  const g = el('g', { visibility: 'hidden' });
  g.appendChild(el('line', { y1: P.t, y2: P.b, stroke: '#94A3B8', 'stroke-width': 1 }));
  g.appendChild(el('circle', { r: 5, fill: '#0284C7', stroke: '#fff', 'stroke-width': 2 }));
  g.appendChild(el('circle', { r: 5, fill: '#F97316', stroke: '#fff', 'stroke-width': 2 }));
  svg.appendChild(g);
  svg.appendChild(el('rect', { x: P.l - 10, y: P.t, width: P.r - P.l + 20, height: P.b - P.t, fill: 'transparent', id: 'projHit' }));
  proj = { a, b, X, Y, g };

  $('projDesc').textContent = `Projected MRR over 12 months: ${short(a[12])} at this pace, ${short(b[12])} if churn is halved.`;
  $('projRows').innerHTML = a.map((v, i) =>
    `<tr><td>${i === 0 ? 'Now' : `Month ${i}`}</td><td class="num">${usd.format(v)}</td><td class="num">${usd.format(b[i])}</td></tr>`).join('');
}

function hideTip() { $('projTip').hidden = true; proj?.g.setAttribute('visibility', 'hidden'); }

$('projChart').addEventListener('pointermove', (e) => {
  if (!proj || (e.target as Element).id !== 'projHit') { hideTip(); return; }
  const svg = $('projSvg') as unknown as SVGSVGElement;
  const r = svg.getBoundingClientRect(), sx = VB_W / r.width, x = (e.clientX - r.left) * sx;
  const m = Math.max(0, Math.min(12, Math.round(((x - P.l) / (P.r - P.l)) * 12)));
  const cx = proj.X(m), c = proj.g.childNodes as NodeListOf<SVGElement>;
  c[0].setAttribute('x1', String(cx)); c[0].setAttribute('x2', String(cx));
  c[1].setAttribute('cx', String(cx)); c[1].setAttribute('cy', String(proj.Y(proj.a[m])));
  c[2].setAttribute('cx', String(cx)); c[2].setAttribute('cy', String(proj.Y(proj.b[m])));
  proj.g.setAttribute('visibility', 'visible');
  const t = $('projTip');
  t.innerHTML = `<b>${m === 0 ? 'Now' : `Month ${m}`}</b><br>At this pace: <b>${usd.format(proj.a[m])}</b><br>Half the churn: <b>${usd.format(proj.b[m])}</b>`;
  t.hidden = false;
  t.style.left = `${Math.max(90, Math.min(r.width - 90, cx / sx))}px`;
  t.style.top = `${Math.min(proj.Y(proj.a[m]), proj.Y(proj.b[m])) / sx - 90}px`;
});
$('projChart').addEventListener('pointerleave', hideTip);

// Share link: the numbers ride in the query string (?mrr=...&churn=...). Nothing is sent anywhere.
function readParams() {
  const p = new URLSearchParams(location.search);
  Object.keys(urlKeys).forEach((id) => {
    const v = p.get(urlKeys[id]);
    if (v !== null && Number.isFinite(parseFloat(v))) input(id).value = String(parseFloat(v));
  });
}
$('calcShare').addEventListener('click', () => {
  const p = new URLSearchParams();
  Object.keys(urlKeys).forEach((id) => p.set(urlKeys[id], String(num(id))));
  const url = `${location.origin}${location.pathname}?${p}`;
  try { history.replaceState(null, '', `?${p}`); } catch { /* ignore */ }
  const note = $('shareNote');
  const shown = (ok: boolean) => {
    note.textContent = ok ? 'Link copied. Anyone who opens it sees these numbers.' : `Copy this link: ${url}`;
  };
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(() => shown(true), () => shown(false));
  else shown(false);
});

$('calcForm').addEventListener('input', () => calc(true));
$('calcForm').addEventListener('submit', (e) => e.preventDefault());
$('calcReset').addEventListener('click', () => {
  Object.keys(defaults).forEach((k) => { input(k).value = String(defaults[k]); });
  try { history.replaceState(null, '', location.pathname); } catch { /* ignore */ }
  calc();
});

readParams();
calc();
