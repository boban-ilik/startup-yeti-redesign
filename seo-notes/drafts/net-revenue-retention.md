---
title: "Net Revenue Retention: Formula, Benchmarks and What's Good"
slug: net-revenue-retention
category: startup
meta_description: "How to calculate net revenue retention, what's good for your stage and ACV, and why Anthropic's 900% usage-based NRR is no benchmark for a seat-based startup."
primary_keyword: net revenue retention
word_count: 2353
---

# Net Revenue Retention: Formula, Benchmarks and What's Good

Net revenue retention (NRR) is the recurring revenue you get today from the customers you had a year ago, divided by what those same customers paid you then. New customers are left out.

Median NRR was 101% in SaaS Capital's 2025 survey and 102% in Benchmarkit's 2026 report on 2025 data. In that report, companies under $5M in annual recurring revenue (ARR) had a median of 94%.

Anthropic's S-1 and its [final IPO prospectus](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm) report NRR of approximately 900% as of September 30, 2026. Next to that, a 97% in your board deck can look like failure, but the two numbers are not measured the same way.

## What net revenue retention measures

NRR follows a fixed group of customers, a cohort, for a period, usually 12 months. Some expand through upsells, cross-sells, price increases or higher usage, some contract by downgrading or using less, and some churn. New sign-ups belong to a later cohort and stay out.

Expansion minus contraction minus churn is the "net." Above 100%, your installed base grew on its own, with zero new logos. Below 100%, new sales must refill a hole before they add growth.

Net dollar retention (NDR) is the same metric under another name for the SaaS Metrics Standards Board and ChartMogul. Public companies add labels such as Datadog's "dollar-based net retention" and MongoDB's "net ARR expansion rate." The footnoted definition matters more than the name.

## How to calculate NRR (with a worked example)

**NRR = (starting MRR + expansion − contraction − churn) ÷ starting MRR**, where MRR is monthly recurring revenue.

1.  Freeze the list of customers active on a start date, with their MRR.
2.  Twelve months later, pull MRR for exactly those customers.
3.  Split the change into expansion, contraction and churn.
4.  Exclude anyone who signed after the start date.
5.  Divide ending cohort MRR by starting MRR.

In our example, 40 customers paid $50,000 MRR on Oct 1, 2025. Over the next 12 months they added $9,000 of expansion (upgrades, seats, price increases), lost $2,500 to downgrades and lost $4,000 when 6 of them canceled. Customers signed after Oct 1 brought another $12,000 of MRR, which stays out.

| Metric | Result | Calculation |
| --- | --- | --- |
| NRR | 105% | (50,000 + 9,000 − 2,500 − 4,000) ÷ 50,000 |
| GRR (gross revenue retention) | 87% | (50,000 − 2,500 − 4,000) ÷ 50,000 |
| Wrong NRR, new customers included | 129% | (52,500 + 12,000) ÷ 50,000 |
| Logo retention | 85% | 34 of 40 customers still paying |

Note: an illustrative cohort with made-up numbers, not company data.

105% is honest. 129% is what lumping everyone together produces, and the 24-point gap came from sales, not retention.

Build the number from the customer list, not summed movement totals. The [SaaS Metrics Standards Board](https://www.saasmetricsboard.com/net-revenue-retention) calls this cohort method the most accurate and warns that a movement formula can be thrown off by customers who joined and churned inside the window.

Our [SaaS metrics calculator](/calculator) does not compute NRR, but it covers the board-deck figures that sit beside it: LTV, the [LTV:CAC ratio](/startup/ltv-to-cac-ratio), net MRR growth and CAC payback period. NRR also feeds the [burn multiple](/startup/burn-multiple), because expansion and churn both count in its net new ARR.

## NRR vs GRR vs net dollar retention vs logo retention

| Metric | What it counts | Can exceed 100%? | What it tells you |
| --- | --- | --- | --- |
| NRR (also called NDR) | Cohort revenue after expansion, contraction and churn | Yes | Whether the installed base grows on its own |
| GRR (gross revenue retention) | Cohort revenue, each customer capped at starting MRR | No | Revenue kept before any upsell |
| Logo retention | Share of cohort customers still paying | No | Churn that a few large accounts can hide |

NRR is always at least as high as GRR, since expansion only adds. A wide gap means expansion is covering for churn, and expansion can slow.

## Six calculation mistakes that flatter or sink the number

1.  **New-logo revenue leaking into expansion.** Aleph, which co-published Benchmarkit's 2026 report, calls this the most common error. In the example it turns 105% into 129% and hides a 13% gross loss.
2.  **Contraction dropped or folded into churn.** Drop it and NRR is overstated. Fold it into churn and NRR stays correct, but downgrades vanish as a separate warning sign.
3.  **Multiplying a monthly rate instead of compounding.** The Standards Board's rule is monthly to the 12th power and quarterly to the 4th, so 101% monthly is 1.01 to the 12th, or 112.7% a year, not 112%. A 99% month compounds to 88.6%.
4.  **Inconsistent windows.** Some companies report a point-in-time rate, while Datadog averages 12 trailing point-in-time rates, weighted. ChartMogul recommends 12 months, to wash out seasonality, measured the same way every time.
5.  **Unstated basis choices.** The Standards Board prefers recognized revenue over bookings or cash, allows a 30 to 90 day win-back window for returning customers, and wants usage overages clearly flagged.
6.  **A cohort too young to measure.** The Standards Board notes the cohort method may not help a company with few or no customers older than a year. You can annualize a quarter, but with a dozen customers one upgrade swings it, so say so and lean on GRR and logo retention (our [SaaS churn rate](/startup/saas-churn-rate) guide covers both).

## What is a good net revenue retention?

Published medians disagree, largely because they measure different companies. Compare yourself with the row matching your ARR, annual contract value (ACV) and pricing model.

| Source | Population | Statistic | NRR |
| --- | --- | --- | --- |
| [SaaS Capital](https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf), 2025 | 1,000+ private B2B SaaS companies | Median | 101% (GRR 91%) |
| SaaS Capital 2025, by ACV | $1M+ ARR, ACV under $12k / over $250k | Median (read from charts) | 98% / 106% |
| [Benchmarkit](https://www.getaleph.com/answers/net-revenue-retention-saas-2026), 2026 | 230 of 342 B2B SaaS and AI-native companies reporting NRR | Median / bottom quartile | 102% / 92% |
| Benchmarkit 2026, by ARR | Under $5M ARR | Median | 94% |
| Benchmarkit 2026, by pricing | Usage-based vs seat-based | Median | 108% vs 98% |
| [ChartMogul](https://chartmogul.com/reports/saas-retention-the-ai-churn-wave/), Dec 2025 | B2B SaaS companies with $250k+ ARR | Median / upper quartile | 82% / 97% |

Note: SaaS Capital surveyed in Q1 2025, Benchmarkit published in June 2026 on calendar 2025 data (the link is Aleph's summary), and ChartMogul's figures cover 2025 retention.

[Bessemer](https://www.bvp.com/atlas/state-of-the-cloud-2023) published investor guidance in April 2023, not measured data: 100% is good, 110% better and 120%+ best.

The 82% versus 101% to 102% gap is mostly about who is counted. ChartMogul's sample starts at $250k ARR, SaaS Capital's ACV cuts at $1M ARR, and the datasets cover different periods and respondents. That is our reading, not a published finding.

The [High Alpha and Visible 2026 Startup Benchmarks Report](https://www.highalpha.com/saas-benchmarks) cuts NRR by ARR band:

| ARR band | Median | 25th to 75th percentile |
| --- | --- | --- |
| Under $1M | 100% | 94% to 101% |
| $1M to $5M | 109% | 92% to 114% |
| $5M to $20M | 103% | 90% to 110% |
| $20M to $50M | 113% | 102% to 122% |
| Over $50M | 102% | 91% to 110% |

Note: PDF dated November 2026, ARR as of Q2 2026, 500+ survey respondents, n per metric not published; NRR is annual and cohort-based. By pricing, High Alpha gives usage-based companies a 112% median against 100% for subscription or seat-based and hybrid companies, a comparator that includes hybrid pricing, so it is not the same split as Benchmarkit's.

Below 100% is common under $5M ARR and at low ACV. A 97% at $2M ARR beats Benchmarkit's under-$5M median yet trails High Alpha's 109% for $1M to $5M, so name the dataset you compare against.

Watch GRR too: SaaS Capital calls 90% or more "table stakes." Contract length barely moves its NRR medians: multi-year 103%, annual 101%, month-to-month 100%.

## Anthropic's 900% and why usage revenue is not comparable

The S-1, as amended, calculates NRR by dividing Qualified Customers' revenue in the three months ending on the measurement date by their revenue in the three months ending a year earlier. A Qualified Customer is any customer with at least $1 of revenue in the base period, excluding subscribers to the Claude Pro, Max and Ultra plans, whose fixed-price subscriptions do not reflect the expansion and contraction the metric is meant to capture.

So approximately 900% as of September 30, 2026 means those customers generated roughly nine times the revenue of the same quarter a year before. Consumption-based revenue, metered in tokens, was 80% of revenue for the six months ended June 30, 2026, according to the original filing.

The November 10 amendment puts revenue for the nine months ended September 30, 2026 at $33.2 billion, up from $2.5 billion a year earlier. Those are multi-month revenue totals; the NRR compares two quarters.

Why it runs hot next to a seat-based startup's ARR-based NRR (our reading):

-   Spend follows workload, so usage grows without a new contract.
-   A customer with a few dollars of base-quarter revenue can multiply many times over.
-   Quarterly revenue windows capture spikes that 12-month ARR smooths out.
-   The fixed-price plans are excluded.

Usage-heavy public companies report figures in the 120s, each under its own definition. Snowflake reported 126% on product revenue as of July 31, 2026, and MongoDB's net ARR expansion rate was 122% on the same date. Datadog's trailing-12 rate was in the low 120s as of June 30, 2026.

The same filings show the volatility. [Datadog's 10-Q](https://www.sec.gov/Archives/edgar/data/1561550/000162828026054458/ddog-20260630.htm) notes reduced usage from its largest customer starting in the third quarter of 2026. [Snowflake's 10-Q](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000037/snow-20260731.htm) says it expects NRR to decrease over the long term.

Anthropic says its metrics are not independently verified and many contracts let customers reduce usage with limited or no notice. So compare your number with companies that share your pricing model and definition, not with Anthropic.

Date the 900% when you cite it, because an S-1 can be amended. Anthropic's was filed on October 26, 2026 and amended on November 2, 10 and 17, three amendments within 22 days of filing. Its final prospectus, dated November 18, was filed on November 19, and the IPO closed on November 20 (Nasdaq: ANT).

## What investors read into your NRR

One reading is growth without new logos. In SaaS Capital's 2025 data, companies with NRR of 110% to 120% grew 9 percentage points faster than those at 100% to 110%. Kyle Poyar, co-author of [High Alpha's 2025 report](https://kylepoyar.substack.com/p/2025-saas-benchmarks-report), calls NRR and CAC payback "the two strongest predictors of long term and profitable growth."

Another is a fundability bar, and Bessemer's 2023 tiers above are one investor's published version of it. Retention also shows up in price; our [SaaS valuation multiples guide](/startup/saas-valuation-multiples) covers the link to valuation.

A third treats it as a definition to audit. Altimeter's Jamin Ball [wrote in 2021](https://cloudedjudgement.substack.com/p/clouded-judgement-8621) that net retention is non-GAAP with no standard definition, so the footnote matters more than the headline. Aleph advises reporting NRR and GRR together, because NRR alone can mask churn.

Show NRR, GRR and logo retention side by side, with a one-line footnote such as "NRR = MRR on Oct 1, 2026 from customers active on Oct 1, 2025 ÷ their MRR on Oct 1, 2025; recognized revenue; new customers excluded; usage overages included."

## Levers that move NRR

**Price on an axis that grows with the customer.** High Alpha advises building natural upsell levers into packaging, negotiating annual increases at renewal, and charging for new core features instead of bundling them. See [how pricing models fit each go-to-market motion](/marketing/saas-pricing-models).

**Add a usage or hybrid component where value scales with consumption.** Both surveys that split by pricing put usage-based companies ahead (see the benchmarks above), and the cost is the volatility the Datadog and Snowflake filings describe. For definitions, see [the seven SaaS pricing models explained](/startup/choosing-the-right-pricing-model-for-saas-startups).

**Give expansion a path that fits your motion.** In our view, product-led companies expand through self-serve upgrades and sales-led ones through account managers. Your [product-led vs sales-led decision](/startup/plg-saas) sets which to build.

**Right-size first deals and default to annual.** In ChartMogul's December 2025 report, Poyar advises starting small and proving value quickly rather than overselling the first deal, and selling more annual plans. SaaS Capital's term data (above) suggests annual terms alone won't lift NRR much.

**Catch downgrades before they become cancellations.** Stripe advises offering paths that keep a customer rather than losing them entirely; a lower tier or pause option is our suggestion.

**Fix involuntary churn.** ChartMogul flags expired cards and declined payments; Stripe suggests renewal reminders and flexible payment options.

**Point customer success at accounts with room to grow.** That is our editorial judgment.

Your next step: pull last year's cohort this week, compute NRR, GRR and logo retention, and write the footnote before anyone asks. Our [SaaS metrics guide](/startup/saas-metrics) shows which other metrics matter at your ARR.

## FAQ

### What is net revenue retention?

Recurring revenue today from the customers you had at the start of a period, usually 12 months, divided by what they paid then. It nets expansion against contraction and churn, excludes new customers, and is also called NDR.

### How do you calculate net revenue retention?

Take a fixed cohort's starting MRR, add expansion, subtract contraction and churn, and divide by starting MRR; new customers stay out.

### What is the difference between NRR and GRR?

NRR includes expansion and can exceed 100%, while GRR caps each customer at starting revenue, so it cannot.

### Can net revenue retention exceed 100%?

Yes, when expansion from existing customers outweighs revenue lost to contraction and churn. GRR and logo retention cannot, because they ignore expansion.
