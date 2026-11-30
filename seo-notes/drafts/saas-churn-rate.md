---
title: "SaaS Churn Rate: How to Calculate It, 2026 Benchmarks and What's Good"
slug: saas-churn-rate
category: startup
meta_description: "SaaS churn rate formulas for customers and revenue, monthly vs annual conversion, 2026 churn benchmarks on one basis, and where the 5 to 7% rule came from."
primary_keyword: saas churn rate
word_count: 3098
---

# SaaS Churn Rate: How to Calculate It, 2026 Benchmarks and What's Good

Churn rate is the share of customers, or of recurring revenue, lost in a period out of what you had at its start. The median B2B SaaS company lost 16% of its revenue base in 2025, about 1.4% a month, in [Benchmarkit's June 2026 report](https://www.benchmarkit.ai/2026-saas-ai-native-metrics). Its gross revenue retention (GRR), revenue kept from existing customers before expansion, was 84%.

SaaS Capital's 2025 survey put median gross revenue churn at 9% a year, about 0.8% a month. The "5 to 7% annual churn is good" line in vendor explainers is Bessemer's 2012 ceiling for top performers, not a typical figure.

Explainers we read rarely say whether a figure is monthly or annual, customers or revenue.

Multiplying a monthly rate by 12 also overstates the annual one.

## What churn rate measures: three numbers with one name

"Churn" covers at least three calculations that can disagree widely in the same month. Two use MRR, monthly recurring revenue; ARR, annual recurring revenue, is the yearly version.

- **Customer churn** (logo churn): the share of accounts that cancelled.
- **Gross revenue churn**: MRR lost to cancellations and downgrades, the revenue base eroded before any upsell.
- **Net revenue churn**: the same lost MRR minus expansion MRR from existing customers, negative when expansion outweighs losses. Our [net revenue retention](/startup/net-revenue-retention) guide covers that side.

GRR is the annual mirror of gross revenue churn: GRR = 1 - annual gross revenue churn.

Churn also splits by cause. Voluntary churn is a customer deciding to cancel; involuntary churn is a subscription lapsing because a payment failed.

## How to calculate churn rate

**Customer churn = customers lost in the period ÷ customers at the start of the period**

**Gross revenue churn = (MRR lost to cancellations + MRR lost to downgrades) ÷ MRR at the start of the period**

**Net revenue churn = (MRR lost - expansion MRR) ÷ MRR at the start of the period**

The denominator is the trap: only customers you had at the start of the period can churn in it. [ChartMogul's method](https://chartmogul.com/saas-metrics/customer-churn/) subtracts customers who joined and churned within the period and those who churned and reactivated within it, and leaves free trials and freemium users out.

### A worked month

Take an illustrative company starting a month with 400 customers and $80,000 of MRR. Its billing system shows 12 cancellations, but 3 signed up this month and 1 came back before month end, so 8 starting customers left: seven paying $100 and one paying $1,200. Starting customers also downgraded $300 of MRR and expanded $1,000, and new customers added $3,000.

| Method | Calculation | Result |
| --- | --- | --- |
| Customer churn | (12 - 3 - 1) ÷ 400 = 8 ÷ 400 | 2.0% |
| Gross revenue churn | $2,200 ÷ $80,000 | 2.75% |
| Net revenue churn | ($2,200 - $1,000) ÷ $80,000 | 1.5% |
| Gross, if the $1,200 account had paid $100 | $1,100 ÷ $80,000 | 1.375% |
| Snapshot: (start MRR - end MRR) ÷ start MRR | ($80,000 - $81,800) ÷ $80,000 | -2.25% |
| Snapshot without the $3,000 of new MRR | ($80,000 - $78,800) ÷ $80,000 | 1.5% |

Note: made-up numbers. MRR lost is 7 × $100 + $1,200 + $300 = $2,200. Month-end MRR is $80,000 - $2,200 + $1,000 + $3,000 = $81,800.

Revenue churn runs above customer churn because one large account left: one of eight departures, but more than half of the lost MRR ($1,200 of $2,200).

Had it paid $100 like the others, gross revenue churn would be about 1.4%, below the 2% customer churn: the pattern you get when the smallest accounts leave fastest. A single customer churn figure hides which accounts left.

### The snapshot mistake

Compute churn as (start MRR - end MRR) ÷ start MRR and the worked month shows about -2.3%, growth posing as negative churn. Without the $3,000 of new MRR the snapshot gives 1.5%: net revenue churn, because $1,000 of upgrades offset $1,000 of losses.

So if your "end MRR" includes upgrades, gross churn is understated. Count the losses directly.

### Annual and multi-month plans

A customer on an annual contract gets its chance to leave at renewal. Blend annual and monthly customers into one monthly rate and the months between renewals dilute it. Two fixes, both our suggestion rather than a standard:

- Measure over a period that contains the renewals: 12 months, on a cohort, the way SaaS Capital calculates GRR.
- Split by contract length: monthly-plan churn monthly, and for annual plans the share of renewals due in the period that didn't renew.

## Monthly vs annual churn: don't multiply by 12

Monthly churn compounds, because each month's losses come out of a smaller base.

**Annual churn = 1 - (1 - monthly churn)^12**

**Monthly churn = 1 - (1 - annual churn)^(1/12)**

| Monthly churn | Annual, compounded | Monthly × 12 (wrong) |
| --- | --- | --- |
| 0.5% | 5.8% | 6% |
| 1% | 11.4% | 12% |
| 1.44% | 16.0% | 17.3% |
| 2% | 21.5% | 24% |
| 3% | 30.6% | 36% |
| 5% | 46.0% | 60% |

Note: every conversion on this page assumes a constant monthly rate.

So 5% monthly churn is 46% a year, not 60%. The ×12 error grows with the rate: at 10% a month it says 120%, against about 72% compounded, and a result above 100% is the giveaway.

Going the other way, dividing an annual figure by 12 slightly understates the monthly rate. In February 2013 Lincoln Murphy of Sixteen Ventures [converted 5% to 7% annual churn](https://web.archive.org/web/20130206232859/http://sixteenventures.com/saas-churn-rate) into 0.42% to 0.58% a month this way. Compounding gives 0.43% to 0.60%.

The gap is small at that end. At 20% a year, dividing by 12 gives about 1.7% a month against 1.8% compounded. Real months vary too, so a 12-month cohort measured directly beats a rate converted from one month.

## Where "5 to 7% annual" comes from

The line also appeared in Google's AI Overview for average SaaS churn when we checked in November 2026. The earliest numeric version we found is Bessemer Venture Partners' 2012 [Top 10 Laws of Cloud Computing](https://web.archive.org/web/20231129081036/https://www.bvp.com/assets/uploads/2008/01/2012-10-laws-of-cloud.pdf): top-performing cloud companies could enjoy annual logo churn below 7% and revenue ("CMRR") churn below 5%, most of it from "death (bankruptcies) or marriage (acquisitions)."

A 2008 version of the laws exists, but the text we could retrieve has no churn number, so 2012 may not be the first.

Murphy's 2013 post attributed to Bessemer "an acceptable churn rate" of 5% to 7% annually, depending on whether you measure customers or revenue. He also cited a Pacific Crest survey whose links no longer resolve. The restatement dropped the "below" and merged logo and revenue churn into one band.

Bessemer's June 2019 [10 Laws of Cloud](https://www.bvp.com/atlas/10-laws-of-cloud) keeps the 7% logo ceiling for top enterprise companies only and puts SMB-focused companies often at about 20% gross. Its line for the best enterprise companies, less than 1% monthly gross churn, compounds to under about 11% a year, a different bar from the logo line. So 5 to 7% is a ceiling for the best, not the typical company, which lost 16% in Benchmarkit's 2026 data.

## What is a good churn rate? Benchmarks on one basis

The basis here is annual gross revenue churn (100% minus GRR) and its monthly equivalent.

| Source (data period) | Statistic | As published | Annual gross revenue churn | Monthly equivalent |
| --- | --- | --- | --- | --- |
| Benchmarkit 2026 (calendar 2025) | Median GRR | 84% | 16% | 1.44% |
| Same | 25th percentile GRR (the weaker quarter starts here) | 76% | 24% | 2.26% |
| Same | 75th percentile GRR | 91% | 9% | 0.78% |
| [SaaS Capital 2025 retention benchmarks](https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf) (Q1 2025 survey) | Median GRR | 91% | 9% | 0.78% |
| [SaaS Capital, bootstrapped benchmarks](https://www.saas-capital.com/blog-posts/benchmarking-metrics-for-bootstrapped-saas-companies/) (2026 survey) | Median GRR | 91% | 9% | 0.78% |
| Benchmarkit 2025 edition (calendar 2024), under $1M and $1M to $5M ARR | Median GRR, each band | 90% | 10% | 0.87% |

Note: Benchmarkit values are read from the report's charts; monthly equivalents are our conversion. Who was measured:

- **Benchmarkit 2026** (June 2026): self-reported B2B SaaS and AI-native companies, 226 of 342 reporting GRR. The report prints no GRR formula, so we assume the [2025 edition](https://www.benchmarkit.ai/2025benchmarks)'s definition: the share of existing customers' ARR kept without the benefit of expansion, typically year over year or over a trailing 12 months, best on a cohort basis.
- **SaaS Capital 2025** (September 2025): more than 1,000 private B2B SaaS companies; December-to-December cohort, excluding upsells, cross-sells and price increases.
- **SaaS Capital bootstrapped** (April 2026): bootstrapped, $3M to $20M ARR; subset n not published.
- **Benchmarkit 2025** (May 2025): B2B SaaS; chart N = 225.

**Benchmarkit's trend.** The 2026 report's median GRR went from 90% for 2022 to 89%, 88% and then 84% for 2025, which it calls "the most significant single-year deterioration in the four-year trend." It doesn't say whether earlier years are the same companies, so read the series as indicative.

**Early stage.** In the 2025 edition, both bands under $5M ARR had a median GRR of 90%, against 85% to 89% for the larger ARR bands. The publisher's reason: GRR at that size "may not reflect the actual customer ARR churn until after the first and/or second renewal periods."

The 2026 report has no GRR cut by ARR, so it gives no newer figure for companies this small. Treat that 90% as likely flattering, and wait for a young company's first full renewal cycle before comparing its churn with the benchmarks.

### By contract size, motion and contract type

Benchmarkit's 2026 report also cuts median GRR by ACV, the bucket its chart labels "average contract value" without defining it further.

| ACV | Median GRR | Annual gross revenue churn | Monthly equivalent |
| --- | --- | --- | --- |
| Under $5K | 80% | 20% | 1.84% |
| $5K to $10K | 83% | 17% | 1.54% |
| $10K to $25K | 79% | 21% | 1.95% |
| $25K to $50K | 85% | 15% | 1.35% |
| $50K to $100K | 91% | 9% | 0.78% |

Note: Benchmarkit 2026, calendar 2025 data. Neither source in this section gives per-segment counts in what we captured, and the 2026 chart has no bucket above $100K ACV. The sales-led median below is 89% on the chart and 88% in the report's text, hence "about."

By motion and contract type, as median GRR, annual churn and monthly churn:

- **Motion, Benchmarkit 2026:** product-led 79%, 21%, 1.95%; sales-led about 89%, 11%, 0.97%; hybrid 80%, 20%, 1.84%.
- **Contract type, SaaS Capital 2025:** multi-year 94%, 6%, 0.51%; annual 90%, 10%, 0.87%; month-to-month 89%, 11%, 0.97%.

The contract-type figures are correlations in one survey. They don't show that longer contracts would cut your churn by the difference.

### Customer churn is a different number

Those GRR sources measure revenue. The most detailed customer churn table we found is ChartMogul's monthly churn by segment, which states no population, number of companies or data period.

Median monthly customer churn, by the company's net revenue retention:

- under 60%: 7.3%
- 60% to 80%: 4.3%
- 80% to 100%: 2.3%
- 100% or more: 1.7%

That is about 19% to 60% a year. Even companies whose revenue from existing customers holds or grows lose a median 1.7% of customers a month.

By annual growth rate, ChartMogul's medians run from 3.1% to 5.3% a month. These datasets differ from the GRR table's, so the gap between them is not a measured ratio of customer churn to revenue churn.

Recurly's widely quoted 3.22% is labelled on [its benchmarks page](https://recurly.com/research/churn-rate-benchmarks/) as a median annual churn rate for SaaS (July 2026 data), beside 3.04% for software businesses. Earlier editions gave no period, and the page publishes no population, sample size or method, so we left it out of the tables.

## How to read your number

Start with the denominator. With 20 customers, one cancellation is 5% customer churn, so a single month at that size says little. Use a trailing quarter or 12 months, and say how many customers sit behind the rate.

### Failed payments

Involuntary churn is a billing problem with billing fixes: retries, card updates, reminders before a card expires. We found no current benchmark with a stated method for the share of SaaS churn that is involuntary, so we can't say whether yours is normal.

If most of your churn is failed payments, fix that first and report voluntary churn separately, since the two point to different problems.

### Churn and growth

SaaS Capital's July 2026 growth report, from its survey of more than 1,000 private B2B SaaS companies, found that companies with GRR below 90% reported below-average growth. That is an association; it doesn't show that churn caused the slower growth.

Churn also sets expected customer lifetime: under constant monthly churn, the average customer stays 1 ÷ churn months, so 2% a month is 50 months. Our [LTV to CAC ratio](/startup/ltv-to-cac-ratio) guide covers what that does to lifetime value, and our [CAC payback period](/startup/cac-payback-period) guide the churn level at which a cohort never repays its acquisition cost.

### Which number goes in the deck

Our reading: headline gross revenue churn (or GRR), because that is what the GRR benchmarks measure, with customer churn beside it so a large account leaving or a wave of small ones shows up.

Label each with type (customer or revenue), gross or net, period (monthly or annual, compounded) and method (cohort or blended). Then name the benchmark row you compared it with, including its edition and data year.

For the worked month: gross revenue churn 2.75% monthly, about 28% a year compounded if every month is like this one, and customer churn 2% monthly, about 21.5% a year. The 28% gross figure is worse than the 24% annual churn at Benchmarkit's 2026 25th percentile. Our [SaaS metrics guide](/startup/saas-metrics) covers the other numbers to track beside churn at each stage.

## What moves churn

We found no measured effect sizes for churn levers in the sources above, so these are diagnostics first.

**Segment before you act.** Cut churn by signup cohort, plan and contract size. Benchmarkit's ACV medians run from 79% to 91%, so a blended figure can hide a segment that is fine and one that isn't.

Price point matters too. ChartMogul's December 2025 analysis of 3,500 software companies found that products above $250 a month retain like classic B2B SaaS, while those under $50 a month retain "20+ points worse."

**Look at contract structure.** SaaS Capital's contract-type figures don't show whether annual plans prevent cancellations or only postpone them. If your base is mostly monthly plans, compare it with the month-to-month figure above rather than the overall median.

Pricing and packaging choices are in our guide to [SaaS pricing models](/marketing/saas-pricing-models).

**If every cohort churns, check fit.** Our view: when churn is high in every segment and cohort, tuning retention tactics is the wrong level of fix. Start with [product-market fit](/startup/product-market-fit).

## Run your numbers

Our [calculator](/calculator) asks for MRR, total customers, a "Monthly Revenue Churn" percentage, CAC, gross margin (prefilled at 80%) and an optional "New + Expansion MRR". The churn field's note, "% of MRR lost to cancellations and downgrades", describes gross revenue churn. With ARPA (average revenue per account) = MRR ÷ total customers, two of its formulas use the rate:

- LTV = ARPA × gross margin ÷ monthly churn.
- Net MRR growth = (new + expansion MRR - MRR × churn) ÷ MRR.

The second formula treats churn as a share of MRR, matching the input. Downgrades count as losses, and expansion, entered in its own field, counts as gains.

The worked month as a calculator run: $80,000 MRR, 400 customers, 2.75% churn, 80% margin, $4,000 of new and expansion MRR, and any CAC (required, but it doesn't change these two outputs). Net MRR growth is ($4,000 - $2,200) ÷ $80,000 = 2.25%, displayed as +2.3%.

ARPA is $200, so LTV is $200 × 0.80 ÷ 0.0275 = $5,818. Enter the 2% customer churn instead and LTV reads $8,000, because the accounts that left were not average-sized.

The churn messages are the site's own bands:

- above 2.3% a month, "Your revenue churn is high", roughly the weakest quarter of B2B SaaS;
- below 0.8%, "Excellent revenue churn!", roughly top quartile;
- from 0.8% to 2.3%, the "typical B2B SaaS range" message.

Both cut-offs round the monthly equivalents of the 75th and 25th percentile rows in the benchmark table. The worked month's 2.75% gets the "high" message, which fits its place below the 25th percentile.

## FAQ

### Is 20% churn too high?

As annual gross revenue churn, 20% is GRR of 80%, about 1.8% a month: worse than Benchmarkit's 2026 median GRR of 84%, but better than its weakest quarter, which lost 24% or more. As monthly churn, it compounds to losing about 93% of a starting cohort within a year.

### What is 5% monthly churn annually?

46%, not the 60% you get by multiplying by 12, because each month's churn comes out of a smaller base: 1 - (1 - 0.05)^12 = 1 - 0.540 = 0.460. In reverse, 16% annual churn is about 1.4% a month, not 1.3%.

### What is a normal churn rate for SaaS?

Benchmarkit's 2026 median GRR was 84% for 2025 (16% a year, about 1.4% a month), and SaaS Capital's 2025 median for private B2B companies 91% (9%, about 0.8%). Customer churn is separate: ChartMogul's monthly medians run from 1.7% to 7.3% by retention band.

### How do you calculate churn with annual plans?

An annual customer's chance to leave comes at renewal. Measure annually on a cohort, as SaaS Capital does, or split by contract length and report, for annual plans, the share of renewals due that didn't renew.

### What churn do investors expect?

Neither figure is a measured average; both are the publishers' guidance. SaaS Capital's 2025 retention report calls GRR a table-stakes benchmark that "must be at least 90%" for performance parity, and Benchmarkit's 2026 report calls 85% to 90% GRR the goal for strong B2B SaaS retention.
