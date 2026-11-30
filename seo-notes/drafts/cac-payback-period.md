---
title: "CAC Payback Period: Formula, Benchmarks by Contract Size and What's Good"
slug: cac-payback-period
category: startup
meta_description: "CAC payback period formula with gross margin, a worked example, 2026 benchmarks by contract size with their sources, and a free calculator for your numbers."
primary_keyword: cac payback period
word_count: 3039
---

# CAC Payback Period: Formula, Benchmarks by Contract Size and What's Good

CAC payback period is how many months a new customer's gross profit takes to repay your customer acquisition cost (CAC). The median company took 16 months in 2025, according to Benchmarkit's 2026 report (June 2026).

What's good depends on contract size: the median was 11 months under $5,000 a year and 22, the longest, at $50,000 to $100,000.

The "under 12 months" target repeated across SaaS explainers is a guideline, not a measurement. David Skok, whose [SaaS metrics definitions](https://www.forentrepreneurs.com/saas-metrics-2-definitions-2/) carry it, says it was written in 2011.

Payback computed on revenue instead of gross profit also looks shorter than it is.

## What CAC payback period measures

Gross profit is the point. Subscription revenue first pays for hosting, support and onboarding (your cost of revenue), and only the rest can repay sales and marketing.

So Bessemer Venture Partners, whose primary sales and marketing efficiency metric is CAC payback, measures it against gross-margin-adjusted ARR. Skok, who calls the metric months to recover CAC, and Baremetrics also divide by gross margin.

Ben Murray of The SaaS CFO frames CAC as a debt that each month's gross profit pays down. Payback is the month it reaches zero.

## The CAC payback formula and its variants

**CAC payback (months) = CAC ÷ (monthly revenue per new customer × gross margin)**

- **CAC.** Fully loaded sales and marketing spend (salaries, commissions, ads, tools, agencies, events) divided by the new customers won in the same period. Bessemer also counts customer success tied to renewals and upsells, and Murray first splits spend between new and existing customers, so pick one convention and keep it.
- **Monthly revenue per new customer.** New MRR from the period's new customers, divided by their number. As Murray puts it, "It's not the ARPA of our entire customer base" ([The SaaS CFO](https://www.thesaascfo.com/cac-payback-period/)), where ARPA is average revenue per account.
- **Gross margin.** Subscription revenue minus its delivery cost, as a share of subscription revenue. Murray and Benchmarkit's 2025 report use new-customer revenue and this subscription line rather than total gross margin, so services revenue doesn't blur it.

The annual form, sales and marketing spend ÷ (ARR from new customers × gross margin) × 12, gives the same answer; the × 12 turns years into months. Benchmarkit's 2025 report and The SaaS CFO (cohort ARR × subscription gross margin) use it.

Revenue only (CAC ÷ monthly revenue per new customer) suits quick estimates, but no definition we reviewed uses it. It equals the standard figure × gross margin, so it always reads shorter.

[Airtree Ventures](https://www.airtree.vc/open-source-vc/startup-metrics-cac-payback-and-ltv-cac-ratio) uses a "fully loaded" version that divides by net new MRR (new plus expansion minus churned) × gross margin. That mixes retention into an acquisition metric: shorter with strong expansion, longer with heavy churn. If you report it, say so, because it won't match new-customer benchmarks.

## A worked example: how much gross margin moves the answer

An illustrative company spent $30,000 on fully loaded sales and marketing in March and won 20 new customers, a $1,500 CAC. It added $2,500 of new MRR ($125 each) at an 80% subscription gross margin, so payback is 15 months. Each row below changes one input:

| Basis | Calculation | Payback |
| --- | --- | --- |
| Revenue only | $1,500 ÷ $125 | 12.0 months |
| Gross margin 80% (standard) | $1,500 ÷ ($125 × 0.80) | 15.0 months |
| Gross margin 70% | $1,500 ÷ ($125 × 0.70) = $1,500 ÷ $87.50 | 17.1 months |
| All-customer average of $100, at 80% | $1,500 ÷ ($100 × 0.80) | 18.8 months |
| 2% monthly churn (74% left at month 15) | Cohort model (note) | 17.7 months |
| 5% monthly churn (46% left at month 15) | Cohort model (note) | 27.0 months |

Note: made-up numbers. The annual form agrees: new ARR is $2,500 × 12 = $30,000, and $30,000 ÷ ($30,000 × 0.80) × 12 = 15.0.

The churn rows use our cohort model: constant monthly churn, no expansion, and $100 of monthly gross profit per customer, billed at the start of each month (the 15.0 row is 0% churn). After n months a cohort earns $100 × (1 - (1 - churn)^n) ÷ churn per customer won, which must reach $1,500.

Revenue-only lands exactly on the 12-month line; the real figure is 15 months. The gap is a fixed proportion: revenue-only understates payback by 20% at 80% margin and by 30% at 70%.

The all-customer average moves the answer whenever new customers pay differently from the base. If older, cheaper plans pull it down to $100, the company computes about 19 months. If new customers pay less than the base, the error flips and payback looks shorter than it is.

## What is a good CAC payback period?

Compare by contract size rather than against one number, and check which statistic each source reports.

### By contract size

[Benchmarkit's 2026 report](https://www.benchmarkit.ai/2026-saas-ai-native-metrics) cuts its 2025 data by annual contract value (ACV), what a customer pays per year. Figures are months, and lower is faster, so the 25th percentile is the fast end.

| Annual contract value | 25th percentile | Median | 75th percentile |
| --- | --- | --- | --- |
| All companies | 10 | 16 | 24 |
| Under $5K | 10 | 11 | 17 |
| $5K to $10K | 8 | 12 | 20 |
| $10K to $25K | 10 | 18 | 34 |
| $25K to $50K | 13 | 17 | 24 |
| $50K to $100K | 15 | 22 | 27 |

Note: a self-reported survey of 342 B2B SaaS and AI-native companies, 198 of which reported payback. ACV values are read from the report's chart, which gives no company count per bucket, so treat the extremes with care. We found no payback formula in the report, so we can't confirm it uses the 2025 edition's gross-margin basis or the worked example's.

Above $100K ACV the report publishes no row; the older [2025 edition](https://www.benchmarkit.ai/2025benchmarks), with a different sample and buckets, gave 2024 medians of 24 months at $100K to $250K and 18 above $250K.

The median doubles from 11 to 22, but not in a straight line: $10K to $25K, at 18, sits above $25K to $50K, at 17. The $10K to $25K bucket also has the widest spread, 10 to 34 months.

At $125 a month, or $1,500 a year, the worked example falls in the under $5K bucket, where its revenue-only 12 months is just above the 11-month median. The real 15 is about 1.4 times that median but inside the middle half, and only the 70% case, about 17, lands just past the 75th percentile.

Against one 12-month rule, revenue-only looks borderline and the real figure misses. Against its price point, the real figure is clearly behind the median but still in the normal range.

### By ARR band

[High Alpha and Visible's 2026 Startup Benchmarks Report](https://www.highalpha.com/saas-benchmarks) (PDF dated November 2026) cuts payback by ARR instead. It is a different survey, so read the two tables side by side without blending them.

| ARR band | Median (25th to 75th percentile) |
| --- | --- |
| Under $1M | 2 (2 to 8)\* |
| $1M to $5M | 10 (8 to 14) |
| $5M to $20M | 14 (8 to 17) |
| $20M to $50M | 11 (8 to 21) |
| Over $50M | 20 (17 to 22) |

\* High Alpha warns that sub-$1M payback may be understated by unallocated founder time and costs.

Note: 500+ survey respondents, per the report's landing page, with no sample size per metric and no measurement period for payback. The top two bands are small shares of respondents (8% at $20M to $50M, 3% over $50M), so treat them as indicative.

High Alpha defines payback as "Months of software gross margin to recover the fully-loaded cost of acquiring a customer", without saying whether revenue is from new or all customers. Its report labels the slow end, the 75th percentile, its "upper quartile".

Under $1M, High Alpha adds: "Treat the sub-$1M figures cautiously, since unallocated founder time and costs may understate early CAC." So don't use 2 months as a target. Before comparing, load founder selling time into CAC and keep support and onboarding in cost of revenue.

By ARR band the example looks worse: 15 months is above the 75th percentile both under $1M (8) and at $1M to $5M (14).

### Why the numbers disagree

Benchmarkit's other cuts, then ICONIQ and Bessemer:

| Source and date | Population | Statistic | Months |
| --- | --- | --- | --- |
| Benchmarkit 2026 report, earlier years | Same survey | Median (25th to 75th percentile) | 2024: 18 (12 to 24); 2023: 14 (10 to 20); 2022: 16 (11 to 23) |
| Benchmarkit 2026 report, by 2025 growth rate | Same survey, 2025 data | Median | Under 10%: 14; 11 to 20%: 18; 21 to 30%: 22; 31 to 50%: 14; over 50%: 10 |
| Benchmarkit 2026 report, by solution type | Same survey, 2025 data | Median | Horizontal B2B SaaS: 14; vertical SaaS: 18 |
| [ICONIQ State of Software 2025](https://www.iconiq.com/growth/reports/2025-state-of-software) (data through Q2 2025) | Public SaaS plus ICONIQ portfolio, under $10M ARR excluded; 21 companies in 2025 | Top-quartile threshold | 15.9 |
| [Bessemer, Scaling to $100 Million](https://www.bvp.com/atlas/scaling-to-100-million) (Sept 2021; data 2010 to 1H21) | Bessemer cloud portfolio, $1M to $10M ARR | Average | 15 |

Note: the earlier years match Benchmarkit's 2025 edition, which drew on 148 companies, and the report doesn't say whether they were recomputed. Read the series as indicative, not as the same companies over time. The growth cut is a one-year correlation, not evidence that faster payback causes growth or the reverse.

We could not find ICONIQ's exact formula. Its newer [2026 State of Scaling](https://www.iconiq.com/growth/reports/2026-state-of-scaling) (September 2026) has no CAC payback figure we found, so 2025 is ICONIQ's latest.

**The statistic.** Benchmarkit's 16 months is the middle company. ICONIQ's top-quartile line is also about 16, but marks what its fastest quarter beat.

Bessemer's 15 is an average, and its tiers (below) are goals. Treat a top-quartile line or a target as the norm and an ordinary result looks like a failure.

**The population.** ICONIQ excludes companies under $10M ARR, and Bessemer notes its portfolio is not a random sample of the private market.

**The method.** Benchmarkit's 2025 report printed a public-company median of 34 months on net new implied ARR, which nets churn, downsell and expansion, and warned it is not an apples-to-apples comparison. The 2026 report prints no public comparison, so keep the 2025 figure out of yours.

**The year.** Benchmarkit's median went from 16 months in 2022 to 14, then 18, and back to 16 in 2025, down 11% in the latest year. Benchmarkit, ICONIQ and High Alpha publish yearly, so check for a newer edition before a board deck.

### Where "under 12" and "5 to 7 months" come from

Some explainers call five to seven months best in class without a source. It likely comes from Skok's [SaaS Metrics 2.0](https://www.forentrepreneurs.com/saas-metrics-2/), where he wrote that many of the best SaaS businesses recover CAC in five to seven months and called his guidelines early guesses that held up. That is one investor's view from early-2010s portfolio experience, older than every measured source here.

In the definitions that carry "under 12", Skok also wrote: "In practice, it is very rare to find Months to recover CAC as less than 12." Yet about a quarter of Benchmarkit's 2026 sample reported 10 months or less. Five to seven months beats the 25th percentile of every contract-size row (the fastest is 8, at $5K to $10K), so it is an exceptional result, not a target.

Bessemer sets targets instead: under 12 months for SMB, under 18 for mid-market and under 24 for enterprise (Scaling to $100 Million, 2021). Its [State of the Cloud 2023](https://www.bvp.com/atlas/state-of-the-cloud-2023) calls 12 to 18 months good, 6 to 12 better and 0 to 6 best.

### How to use the benchmarks

Find your ACV row and compare with its median and 75th percentile. If you know your ARR band, check High Alpha's too, adjusting CAC first if you are under $1M. Our [SaaS metrics guide](/startup/saas-metrics) sets the 2026 surveys side by side by ARR band.

Above $10M ARR, ICONIQ's line marks the fastest quarter of its public and portfolio companies, not every company that size. In High Alpha's survey, the 25th percentile is 8 months from $5M to $50M and 17 above $50M. Use Bessemer's tiers to set a goal.

## How to read your CAC payback number

### Against churn

The formula assumes a customer stays until CAC is repaid. Murray notes it ignores churn and the time value of money, and churn is the one that can break it.

Under the example's churn model, a cohort never repays once monthly churn is at or above 1 ÷ payback months (1 ÷ 15 = 6.7%), when about 35% or fewer customers remain at month 15. At a nominal 15 months, 2% and 5% churn look identical, yet one repays in under a year and a half and the other takes more than two years.

Expansion works the other way: when surviving customers pay more (what lifts [net revenue retention](/startup/net-revenue-retention), or NRR), a cohort repays faster. Our reading: strong NRR makes a longer payback more tolerable, and weak retention makes a short one less reassuring. Skok similarly allows about 20 months in enterprise land-and-expand models.

### Over a trailing period, not one month

Airtree notes that spend can lead conversion by months in freemium funnels and long sales cycles, so March's spend may close in June. With small numbers one deal also moves the result, and the example rests on 20 customers.

Our suggestion: compute payback over a trailing quarter or 12 months, summing spend, new customers and new MRR, with the same window every time.

### When payback is too short

A very fast payback is not automatically a trophy. Airtree warns that "too low" a payback can mean under-investing in sales and marketing. At an early company, it can also mean costs left out of CAC.

If yours is far below your ACV row's 25th percentile and growth is slow, test more spend.

### Next to magic number and burn multiple

The [SaaS magic number](/startup/saas-magic-number) converts roughly: payback in months is 12 ÷ (magic number × gross margin), so at 80% margin a magic number of 1.0 is 15 months and 0.75 is 20. The match is only rough, because the magic number nets churn and counts expansion.

The [burn multiple](/startup/burn-multiple) counts all spend: total cash burned per dollar of net new ARR. So a healthy payback can sit beside a poor burn multiple when R&D or overhead is heavy.

## How to shorten CAC payback

Every lever moves one term of the formula. They follow from the arithmetic; we have no measured effect sizes.

**Raise revenue per new customer (denominator).** Pricing, packaging and plan minimums set what new customers pay from month one; see our guide to [SaaS pricing models](/marketing/saas-pricing-models). In the example, $150 a month instead of $125 cuts payback from 15 to 12.5 months, and the change shows in new-customer revenue first and the all-customer average only slowly.

**Raise gross margin (denominator).** Lower hosting, support and onboarding cost per customer. Reclassifying those costs into sales and marketing doesn't count: margin rises, but so does CAC.

**Lower CAC through channel mix (numerator).** Compute payback by channel and move spend toward the channels whose customers repay fastest. Our guide to [SaaS marketing strategies](/marketing/saas-marketing-strategies) covers choosing them.

**Choose the motion deliberately (numerator and timing).** Product-led and sales-led motions put different costs into CAC and different lags between spend and revenue. Our reading: if onboarding and free-tier costs sit outside sales and marketing, product-led payback reads shorter than the economics are; see [PLG vs sales-led SaaS](/startup/plg-saas).

Check [product-market fit](/startup/product-market-fit) before pulling any lever hard. Our view: tuning payback on a product customers don't yet pull from you optimizes the wrong thing.

## Run your numbers

Our [calculator](/calculator) asks for MRR, total customers, Monthly Revenue Churn, CAC and gross margin (prefilled at 80%, and treated as 80% if empty), plus an optional New + Expansion MRR input for net MRR growth. It returns gross-margin-adjusted CAC payback next to LTV, LTV:CAC and net MRR growth.

It computes revenue per account as total MRR ÷ total customers, an all-customer average, so read the payback with that in mind if new customers pay differently. Results show whole months: $50,000 MRR, 500 customers, $1,000 CAC and 80% margin is 12.5 months, shown as 13.

Then find your contract-size row, and put the formula basis, the period, and that row with its year beside your number.

## FAQ

### How do you calculate CAC?

Divide fully loaded sales and marketing spend by the new customers won in the same period: $30,000 and 20 customers is a $1,500 CAC. Bessemer also counts customer success on renewals and upsells; whichever you choose, keep it consistent.

### Should CAC payback include gross margin?

Yes. Every definition we reviewed (Skok's, Bessemer's, High Alpha's and Benchmarkit's 2025 report) divides by gross profit, and at 80% margin a 12-month revenue-only figure is really 15 months.

### Does CAC payback account for churn?

No: it assumes a customer stays until CAC is repaid. Under a simple constant-churn model, a cohort never pays back once monthly churn is at or above 1 ÷ payback months (6.7% for a 15-month payback), so read it next to [churn](/startup/saas-churn-rate) and net revenue retention.

### CAC payback vs LTV:CAC: which matters more?

Payback measures speed, while LTV:CAC measures lifetime return and rests on a churn assumption: with $100 of monthly gross profit per customer, LTV is $5,000 at 2% monthly churn and $2,000 at 5%. Early on we would plan cash on payback and check it with LTV:CAC; our [LTV to CAC ratio guide](/startup/ltv-to-cac-ratio) covers its 3:1 origin and 2026 benchmarks.
