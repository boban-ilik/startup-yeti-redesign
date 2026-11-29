// SaaS metrics calculator: the numbers. Formulas, bands and messages are the pre-Summit
// calculator's (src/pages/calculator.astro before the redesign); published articles describe them.
// Kept free of DOM code so it can be checked with plain Node.
//
//   ARPA            = MRR / customers
//   Gross margin    = input %, defaults to 80, clamped to 1..100
//   LTV             = ARPA × gross margin / monthly revenue churn
//   LTV:CAC         = LTV / CAC
//   CAC payback     = CAC / (ARPA × gross margin)   (months; warning above 24)
//   Net MRR growth  = (new + expansion MRR − MRR × churn) / MRR
//
//   LTV:CAC bands   5+ Excellent · 3 to 4.99 Good · 1 to 2.99 Below target · under 1 Needs improvement
//   Churn messages  above 2.3% high · below 0.8% excellent · otherwise typical B2B SaaS range

export function compute({ mrr, customers, churn, cac, margin, newMrr }) {
  mrr = Number(mrr) || 0;
  customers = Number(customers) || 0;
  churn = Number(churn) || 0;
  cac = Number(cac) || 0;
  newMrr = Number(newMrr) || 0;
  // The old page read ARPA back from its field, which held arpa.toFixed(2); do the same.
  const arpa = customers > 0 ? parseFloat((mrr / customers).toFixed(2)) : 0;

  // Same guard as before: all four core inputs are needed.
  if (mrr === 0 || customers === 0 || churn === 0 || cac === 0) {
    return { ok: false, arpa };
  }

  const gm = Math.min(Math.max(parseFloat(margin) || 80, 1), 100) / 100;
  const ltv = (arpa * gm) / (churn / 100);
  const ratio = ltv / cac;
  const growthRate = ((newMrr - mrr * (churn / 100)) / mrr) * 100;
  const paybackPeriod = cac / (arpa * gm);

  let badge, level;
  if (ratio >= 5) { badge = 'Excellent'; level = 'good'; }
  else if (ratio >= 3) { badge = 'Good'; level = 'good'; }
  else if (ratio >= 1) { badge = 'Below target'; level = 'ok'; }
  else { badge = 'Needs improvement'; level = 'warn'; }

  // Insights: same messages, order and conditions as the pre-Summit page.
  const insights = [];
  if (ratio >= 5) {
    insights.push({ level: 'good', text: "Your LTV:CAC ratio is excellent! You're efficiently acquiring customers." });
  } else if (ratio >= 3) {
    insights.push({ level: 'good', text: 'Your LTV:CAC ratio clears the common 3:1 bar. Compare it with benchmarks for your growth rate and stage.' });
  } else if (ratio < 1) {
    insights.push({ level: 'warn', text: "Your LTV:CAC ratio is below 1. You're spending more to acquire customers than they generate in value." });
  } else {
    insights.push({ level: 'ok', text: 'Your LTV:CAC ratio could be improved. Aim for 3:1 or higher.' });
  }

  let churnBand;
  if (churn > 2.3) {
    churnBand = { level: 'warn', label: 'High' };
    insights.push({ level: 'warn', text: 'Your revenue churn is high: above about 2.3% a month is roughly the weakest quarter of B2B SaaS. Focus on retention to improve LTV.' });
  } else if (churn < 0.8) {
    churnBand = { level: 'good', label: 'Excellent' };
    insights.push({ level: 'good', text: 'Excellent revenue churn! Under about 0.8% a month is roughly top-quartile B2B SaaS.' });
  } else {
    churnBand = { level: 'ok', label: 'Typical' };
    insights.push({ level: 'ok', text: 'Your revenue churn is in the typical B2B SaaS range, roughly 0.8% to 2.3% a month.' });
  }

  let paybackBand = null;
  if (paybackPeriod > 24) {
    paybackBand = { level: 'warn', label: 'Over 2 years' };
    insights.push({ level: 'warn', text: 'Your CAC payback period is over two years. Consider optimizing your sales efficiency.' });
  } else if (paybackPeriod < 6) {
    paybackBand = { level: 'good', label: 'Great' };
    insights.push({ level: 'good', text: "Great payback period! You're recovering acquisition costs quickly." });
  }

  if (arpa < 50) {
    insights.push({ level: 'ok', text: 'Consider increasing prices or upselling to improve ARPA and LTV.' });
  }

  return { ok: true, arpa, gm, ltv, ratio, growthRate, paybackPeriod, badge, level, churn, churnBand, paybackBand, insights };
}

// Display formats, as on the pre-Summit page.
export const fmt = {
  ltv: (v) => `$${Math.round(v).toLocaleString()}`,
  ratio: (v) => `${v.toFixed(1)}:1`,
  growth: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`,
  payback: (v) => `${Math.round(v)} mo`,
  arpa: (v) => v.toFixed(2),
};
