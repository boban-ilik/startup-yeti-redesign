// SaaS metrics calculator. Everything runs in the browser; nothing is sent anywhere.
//
// Formulas
//   ARPA            = MRR / customers
//   LTV             = ARPA × gross margin / monthly churn
//   LTV:CAC         = LTV / CAC
//   CAC payback     = CAC / (ARPA × gross margin)            (months)
//   Net MRR growth  = (new + expansion MRR − MRR × churn) / MRR
//   Yearly churn    = 1 − (1 − monthly churn)^12
//   Projection      = a[t+1] = a[t] × (1 − churn) + new MRR   (second line uses churn / 2)
//
// Thresholds
//   LTV:CAC         < 1 losing money · < 3 below target · 3–5 healthy · > 5 room to grow faster
//   Payback         ≤ 12 good · ≤ 24 OK · > 24 slow
//   Net MRR growth  ≥ 5% good · ≥ 0 flat · < 0 shrinking
//   Monthly churn   ≤ 2% good · ≤ 5% OK · > 5% high

type Level = 'warn' | 'ok' | 'good';
type Tip = [Level, string];

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const input = (id: string) => $<HTMLInputElement>(id);

const defaults: Record<string, number> = { cMrr: 50000, cCust: 500, cCac: 900, cGm: 80, cChurn: 2, cNew: 5000 };
const urlKeys: Record<string, string> = { cMrr: 'mrr', cCust: 'customers', cCac: 'cac', cGm: 'margin', cChurn: 'churn', cNew: 'new' };
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function num(id: string): number {
  const v = parseFloat(input(id).value);
  return Number.isFinite(v) && v >= 0 ? v : 0;
}
function pill(el: HTMLElement, cls: string, txt: string) { el.className = `st ${cls}`; el.textContent = txt; }
function mark(el: HTMLElement, v: number, lo: number, hi: number) {
  el.style.left = `${Math.min(1, Math.max(0, (v - lo) / (hi - lo))) * 100}%`;
  el.style.display = '';
}

function calc() {
  const mrr = num('cMrr'), cust = num('cCust'), cac = num('cCac');
  const gm = Math.min(num('cGm'), 100) / 100, ch = Math.min(num('cChurn'), 100) / 100, nw = num('cNew');
  const arpa = cust > 0 ? mrr / cust : 0, gp = arpa * gm;
  input('cArpa').value = arpa ? (Math.round(arpa * 100) / 100).toLocaleString('en-US') : '–';
  const ltv = ch > 0 ? gp / ch : null;
  const ratio = ltv !== null && cac > 0 ? ltv / cac : null;
  const pay = gp > 0 ? cac / gp : null;
  const grow = mrr > 0 ? ((nw - mrr * ch) / mrr) * 100 : null;
  const yr = (1 - Math.pow(1 - ch, 12)) * 100;
  let tips: Tip[] = [];

  // Ratio and verdict
  let verdict: string, verdictText: string, arc = 0;
  if (ratio === null) {
    verdict = 'Need a few more numbers';
    verdictText = ch > 0 ? 'Add your CAC to see the ratio.' : 'Add your churn: without it, lifetime value has no end.';
    $('gaugeText').textContent = '–';
  } else {
    $('gaugeText').textContent = `${ratio >= 10 ? Math.round(ratio) : ratio.toFixed(1)}:1`;
    arc = Math.min(ratio / 6, 1) * 100;
    if (ratio < 1) {
      verdict = 'Losing money'; verdictText = 'Each customer costs more to win than they will ever pay back.';
      tips.push(['warn', `<b>Fix the ratio first.</b> At ${ratio.toFixed(1)}:1, growth burns cash. Cut your most expensive channel or raise prices before spending more.`]);
    } else if (ratio < 3) {
      verdict = 'Below target'; verdictText = 'Customers pay back their cost, but with little room to spare. The usual target is 3:1.';
      tips.push(['ok', '<b>Lift LTV:CAC toward 3:1.</b> Compare CAC by channel, and remember every point of churn you remove raises LTV.']);
    } else if (ratio <= 5) {
      verdict = 'Healthy'; verdictText = 'Each customer brings back more than three times what it cost to win them.';
    } else {
      verdict = 'Room to grow faster'; verdictText = 'A ratio this high often means you could spend more on acquisition.';
      tips.push(['ok', `<b>You may be under-investing.</b> At ${ratio.toFixed(1)}:1 you could test a bigger acquisition budget and still stay above 3:1.`]);
    }
  }
  $('verdict').textContent = verdict;
  $('verdictText').textContent = verdictText;
  $('gaugeArc').setAttribute('stroke-dasharray', `${arc} 100`);

  // LTV
  $('vLtv').textContent = ltv !== null ? usd.format(ltv) : '–';
  $('pLtv').textContent = ltv !== null
    ? `Gross profit from one customer over about ${Math.round(1 / ch)} months.`
    : 'Add your churn rate to see how long a customer stays.';
  pill($('stLtv'), 'none', ltv !== null ? `${usd.format(gp)} / mo` : 'Info');

  // Payback
  if (pay === null) { $('vPay').textContent = '–'; pill($('stPay'), 'none', 'n/a'); $('mPay').style.display = 'none'; }
  else {
    $('vPay').textContent = `${pay.toFixed(1)} mo`; mark($('mPay'), pay, 0, 36);
    if (pay <= 12) pill($('stPay'), 'good', 'Good');
    else if (pay <= 24) {
      pill($('stPay'), 'ok', 'OK');
      tips.push(['ok', `<b>Shorten payback.</b> ${pay.toFixed(0)} months is fine for larger contracts, but ties up cash at SMB prices. Annual prepay plans help.`]);
    } else {
      pill($('stPay'), 'warn', 'Slow');
      tips.push(['warn', '<b>Payback is over two years.</b> You need a lot of cash to grow. Lower CAC or raise ARPA before scaling spend.']);
    }
  }

  // Growth
  if (grow === null) { $('vGrow').textContent = '–'; pill($('stGrow'), 'none', 'n/a'); $('mGrow').style.display = 'none'; }
  else {
    $('vGrow').textContent = `${grow > 0 ? '+' : ''}${grow.toFixed(1)}%`; mark($('mGrow'), grow, -10, 15);
    if (grow >= 5) pill($('stGrow'), 'good', 'Good');
    else if (grow >= 0) pill($('stGrow'), 'ok', 'Flat');
    else {
      pill($('stGrow'), 'warn', 'Shrinking');
      tips.unshift(['warn', `<b>MRR is shrinking.</b> You lose ${usd.format(mrr * ch)} a month to churn and add ${usd.format(nw)}. Plug churn before adding acquisition.`]);
    }
  }

  // Churn
  $('vChurn').textContent = `${yr.toFixed(1)}%`; mark($('mChurn'), ch * 100, 0, 10);
  if (ch * 100 <= 2) pill($('stChurn'), 'good', 'Good');
  else if (ch * 100 <= 5) pill($('stChurn'), 'ok', 'OK');
  else {
    pill($('stChurn'), 'warn', 'High');
    tips.push(['warn', `<b>Churn is high.</b> ${(ch * 100).toFixed(1)}% a month loses ${yr.toFixed(0)}% of revenue in a year. Talk to the last ten customers who left.`]);
  }

  // Warnings first (stable), at most three.
  const rank: Record<Level, number> = { warn: 0, ok: 1, good: 2 };
  tips = tips.map((t, i) => [t, i] as const).sort((x, y) => rank[x[0][0]] - rank[y[0][0]] || x[1] - y[1]).map((x) => x[0]);
  if (!tips.length) tips.push(['good', '<b>All four numbers look healthy.</b> Keep an eye on churn as you grow: it is usually the first to slip.']);
  const col: Record<Level, string> = { warn: '#B91C1C', ok: '#C2410C', good: '#15803D' };
  $('adviceList').innerHTML = tips.slice(0, 3).map(([lvl, html]) =>
    `<li><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="none" stroke="${col[lvl]}" stroke-width="3"/><circle cx="11" cy="11" r="3.5" fill="${col[lvl]}"/></svg><span>${html}</span></li>`).join('');

  drawProj(mrr, ch, nw);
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

// Share link: the numbers ride in the query string (?mrr=…&churn=…). Nothing is sent anywhere.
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

$('calcForm').addEventListener('input', calc);
$('calcReset').addEventListener('click', () => {
  Object.keys(defaults).forEach((k) => { input(k).value = String(defaults[k]); });
  try { history.replaceState(null, '', location.pathname); } catch { /* ignore */ }
  calc();
});

readParams();
calc();
