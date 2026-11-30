---
title: "LTV to CAC Ratio: Formula, 2026 Benchmarks and What's Good"
slug: ltv-to-cac-ratio
category: startup
meta_description: "LTV to CAC ratio formula on a gross margin basis, where the 3:1 rule of thumb comes from, 2026 benchmarks by growth rate and stage, and a free calculator."
primary_keyword: ltv to cac ratio
word_count: 2819
---

# LTV to CAC Ratio: Formula, 2026 Benchmarks and What's Good

The LTV to CAC ratio compares the gross profit a customer brings in over their lifetime with what it cost to win them. The median company reported 4.1x for 2025 in [Benchmarkit's 2026 survey](https://www.benchmarkit.ai/2026-saas-ai-native-metrics), published in June 2026, with the middle half of companies between 2.7x and 7.8x.

Every explainer we read calls 3:1 good. The earliest version we found is David Skok's 2009 post [Startup Killer](https://www.forentrepreneurs.com/startup-killer/), which called 3x "a rough minimum" for SaaS.

Bessemer Venture Partners recommends investing in acquisition at 3x or more on gross margin. So 3:1 is a floor, not a typical result, and only if LTV counts gross profit rather than revenue. None of those explainers ties the rule to that basis.

## What the LTV to CAC ratio measures

The ratio divides lifetime value (LTV), a customer's gross profit over the whole relationship, by customer acquisition cost (CAC). A result of 4 means $4 of lifetime gross profit for every $1 spent to win the customer.

Gross profit, not revenue, because revenue first pays for hosting, support and onboarding. Only what remains can repay acquisition spend.

The investor and benchmark definitions we traced agree. Skok's 2009 post bases LTV on the gross margin you expect from a customer, and Bessemer's 2021 guide [Scaling to $100 Million](https://www.bvp.com/atlas/scaling-to-100-million) calls lifetime value "the gross margin-affected value of a customer." Benchmarkit's 2025 glossary defines the ratio as average ARR (annual recurring revenue) per account × recurring revenue gross margin ÷ churn rate, divided by CAC per new customer.

Some popular explainers use revenue alone, which at 80% gross margin makes LTV, and the ratio, 25% higher (1 ÷ 0.80 = 1.25).

## The LTV:CAC formula and its variants

**LTV:CAC = (monthly revenue per customer × gross margin ÷ monthly churn) ÷ CAC**

-   **LTV = ARPA × gross margin ÷ churn.** ARPA is average revenue per account, and dividing by churn multiplies by the average lifetime, 1 ÷ churn (50 months at 2% monthly). Keep periods consistent: monthly with monthly, annual with annual.
-   **CAC = fully loaded sales and marketing spend ÷ new customers won in the same period.** Fully loaded means salaries, commissions, ads, tools and agencies. The trap is the denominator: Bill Gurley [warned in 2012](https://abovethecrowd.com/2012/09/04/the-dangerous-seduction-of-the-lifetime-value-ltv-formula/) that marketers "often divide spend by total customers" instead of the customers the spend bought.

Other formulas share the name:

-   **Revenue LTV** (ARPA ÷ churn), used by some popular glossaries and the guideline on Skok's definitions page, reads higher by 1 ÷ gross margin.
-   **Gross-margin LTV** (ARPA × gross margin ÷ churn) is the definition traced above, and the form on this page and in our calculator.
-   **Discounted LTV**, annual gross profit × retention rate ÷ (1 + discount rate - retention rate), from one finance-training explainer we read, is lower, much lower when churn is low. Gurley calls LTV "the net present value of the profit stream."
-   **Revenue churn**, 1 minus GRR (gross revenue retention, the share of revenue kept from existing customers), replaces customers lost ÷ customers at the start on Benchmarkit's 2024 benchmarks page, though its 2025 glossary just says "churn rate." The two differ when bigger and smaller customers leave at different rates.

None counts expansion revenue, for which Skok's definitions page gives a separate formula. If much of your growth comes from existing accounts, [net revenue retention](/startup/net-revenue-retention) says more than this ratio.

## A worked example: how churn moves the ratio

An illustrative company, with made-up numbers, has ARPA of $100 a month, 80% gross margin, a $1,000 CAC and 2% monthly churn. LTV is $100 × 0.80 ÷ 0.02 = $4,000, so the ratio is 4.0x and the implied lifetime 50 months. Now change only churn:

-   1% churn: LTV $8,000, 8.0x, 100 months
-   2% churn: LTV $4,000, 4.0x, 50 months
-   3% churn: LTV about $2,670, 2.7x, 33 months
-   5% churn: LTV $1,600, 1.6x, 20 months

One input moves the same company from 8.0x to 1.6x. Churn sits in the denominator, so halving it doubles the ratio, and a move that sounds small, 2% to 3% a month, cuts it from 4.0x to 2.7x. ARPA and margin move the ratio in direct proportion, and CAC inversely, as churn does.

**Basis.** On revenue, the 2% case is $100 ÷ 0.02 = $5,000 and 5.0x, a full point higher.

**Monthly vs annual churn.** Don't convert by dividing or multiplying by 12: 2% a month compounds to about 21.5% a year (1 - 0.98¹²), not 24%, and 5% to 46%, not 60%. Our [SaaS churn rate guide](/startup/saas-churn-rate) has the full conversion table.

**Discounting.** The simple formula values a dollar of gross profit in year 10 like one today, which matters most when churn is low. A separate case, our calculation on annual figures: $200 of annual gross profit per customer, 5% annual churn, a $425 CAC.

-   Undiscounted: LTV = $200 ÷ 0.05 = $4,000, ratio 9.4x, implied lifetime 20 years
-   Discounted at 10% a year: LTV = $200 × 0.95 ÷ (1 + 0.10 - 0.95), about $1,270, ratio about 3.0x

Discounting cuts LTV by 68% here. The lower the churn, the more of the simple LTV sits in distant years, and the bigger the gap.

## What is a good LTV to CAC ratio? 2026 benchmarks

Compare your ratio with a measured distribution, on a gross-margin basis, for companies like yours. The most current we found is Benchmarkit's 2026 SaaS and AI-native metrics report (June 2026), where CY-25 means calendar 2025.

| Data year (2026 report) | 25th percentile | Median | 75th percentile |
| --- | --- | --- | --- |
| CY-25 | 2.7x | 4.1x | 7.8x |
| CY-24 | 2.8x | 3.7x | 6.0x |
| CY-23 | 2.3x | 3.6x | 6.0x |
| CY-22 | 2.3x | 3.6x | 5.0x |

Note: a self-reported survey of 342 B2B SaaS and AI-native software companies, 146 of which reported LTV:CAC. Values in all four tables are read from its charts. The report doesn't say whether earlier years are the same companies, so read the series as indicative.

We found no LTV formula in the report. Benchmarkit's 2025 glossary and 2024 benchmarks page use gross margin, as does co-publisher Aleph's explainer on the 2026 figures (annual revenue per customer × gross margin ÷ annual churn), making it the best-supported reading. It isn't confirmed, and neither is whether churn means customers or revenue.

The median sat at 3.6x to 3.7x from CY-22 to CY-24, then rose about 11% to 4.1x, which the report calls an inflection point. The 75th percentile jumped 30%, from 6.0x to 7.8x, while the 25th slipped from 2.8x to 2.7x.

### By growth rate

| 2025 growth rate | 25th percentile | Median | 75th percentile |
| --- | --- | --- | --- |
| Under 10% | 2.0x | 3.2x | 4.1x |
| 11 to 20% | 3.1x | 4.6x | 7.7x |
| 21 to 30% | 3.5x | 3.9x | 7.0x |
| 31 to 50% | 2.8x | 4.0x | 6.8x |
| Over 50% | 3.8x | 7.2x | 10.8x |

Note: each CY-25 segment chart in this section is labelled N = 146, with no count per bucket, so treat the extremes with care. Companies supplied their own figures, so what they count in CAC and churn may differ from yours.

The fastest growers had the highest median (7.2x) and the slowest the lowest (3.2x). That is a correlation in one year's survey, not proof that a high ratio causes growth, but it doesn't fit the idea that a high ratio usually means a company is starving its growth.

### By ARR

| ARR | 25th percentile | Median | 75th percentile |
| --- | --- | --- | --- |
| Under $5M | 2.7x | 4.6x | 10.6x |
| $5M to $20M | 3.8x | 5.3x | 7.7x |
| $20M to $50M | 2.2x | 3.2x | 7.2x |
| $50M to $100M | 2.0x | 3.1x | 4.9x |
| Over $100M | 3.6x | 8.0x | 11.0x |

Note: the 2026 report doesn't split the under-$5M bucket. The under-$1M figure below is from Benchmarkit's [2025 edition](https://www.benchmarkit.ai/2025benchmarks), a different sample (101 companies reporting, CY-24 data) with different buckets.

That edition put the median under $1M ARR at 5.0x (25th percentile 3.0x, 75th 9.5x). Read it as a separate data point, not a trend.

### By motion and solution type

| Segment | 25th percentile | Median | 75th percentile |
| --- | --- | --- | --- |
| Motion: product-led | 2.8x | 4.6x | 7.7x |
| Motion: sales-led | 2.7x | 4.0x | 7.0x |
| Motion: hybrid (product plus sales) | 2.7x | 6.8x | 9.8x |
| Solution: B2B SaaS application (horizontal) | 2.7x | 4.1x | 7.7x |
| Solution: vertical SaaS application | 3.7x | 5.6x | 10.9x |

Note: CY-25, as above.

Find your growth-rate or ARR row and compare with its median and 75th percentile, not the overall figure.

## Where the 3:1 rule comes from

Skok's December 2009 post, the earliest version we found, says LTV "should be about 3 x CAC" for a viable SaaS or recurring revenue business, and calls 3x "a rough minimum." Public companies such as Salesforce.com ran "more like 5 x CAC." He called it a very rough rule of thumb.

In SaaS Metrics 2.0 (2013), he put the best SaaS businesses "higher than 3, sometimes as high as 7 or 8." He called his guidelines early guesses that had held up, and said breaking them sometimes makes sense.

His [definitions page](https://www.forentrepreneurs.com/saas-metrics-2-definitions-2/) says the "higher than 3" guideline assumes "the simpler LTV formula," with no gross margin adjustment, at 80% gross margin or higher. That contradicts the 2009 post, which defines LTV on gross margin. We can't tell which version he meant as the standard.

Gross-margin ratio = revenue ratio × gross margin. At 80%, 3.0 on revenue is 2.4 on gross margin, and 3.0 on gross margin is about 3.8 on revenue. So a company at 2.6x on gross margin (about 3.3 on revenue) fails Bessemer's 3x bar and passes Skok's definitions-page bar with the same customers.

Later sources kept 3x but pinned the basis. Bessemer's 2021 guide recommends investing in acquisition "when CLTV / CACs are 3x+," on gross-margin lifetime value. Andreessen Horowitz, [writing about consumer companies](https://a16z.com/why-do-investors-care-so-much-about-ltvcac/) in 2023, said investors often use 3x as a rough benchmark of financial health, with LTV reaching 3x CAC within 5 years, a stricter test than an uncapped lifetime.

Our verdict: 3:1 is guidance from investors' experience, not a measurement. It is a reasonable floor on a gross-margin basis, below the 4.1x median above.

## How to read your LTV to CAC ratio

### Below 1x

Lifetime gross profit doesn't repay the cost of winning the customer, let alone overhead such as R&D and rent. Bessemer's guide says customers are profitable only after 1x, so fix this before spending more on acquisition.

### Around 3x

This is Bessemer's threshold for investing in acquisition, on gross margin. In the 2026 data, 3.0x sits between the 25th percentile (2.7x) and the median (4.1x), a reasonable result and an ordinary one.

### Very high

A high ratio isn't automatically a problem. Skok's best businesses reached 7 or 8, and the 2026 75th percentile is 7.8x. Two explainers we read, and Google's AI Overview for this query, flag ratios above 5x as possible underinvestment, without citing a source for the threshold.

Our reading: with slow growth, a high ratio is a prompt to test more acquisition spend. If it comes mostly from very low churn, it may be an undiscounted 100-month lifetime talking, so check how much of your LTV falls in years you can't yet see.

### When customers come in for free

If CAC divides spend by every new customer, including word of mouth and organic search, a high ratio can be an accounting artifact. Gurley's point was that organic customers outperform purchased ones, so blending them flatters paid acquisition. Where you can, compute paid CAC separately.

### Against CAC payback

[CAC payback](/startup/cac-payback-period) is CAC ÷ (ARPA × gross margin), in months. With the same ARPA and margin in both, churn links them:

**LTV:CAC = 1 ÷ (payback months × monthly churn)**

The worked example's payback is $1,000 ÷ ($100 × 0.80) = 12.5 months, and 1 ÷ (12.5 × 0.02) = 4.0x, the same answer. A 15-month payback gives about 3.3x at 2% churn and about 1.3x at 5%. Reaching 3.0x on it needs monthly churn at or below 1 ÷ 45, about 2.2%.

Use it as a sanity check: if your payback and churn imply a ratio far from the one you report, one of the three numbers uses different inputs.

## How to improve your LTV to CAC ratio

Each lever moves one term of the formula. The figures apply it to the worked example, arithmetic with no measured effect behind it.

**Cut churn (denominator).** The widest swing: 2% to 1% doubles the example from 4.0x to 8.0x. Skok's SaaS Metrics 2.0 describes HubSpot improving its LTV:CAC mainly by cutting monthly churn of MRR (monthly recurring revenue) from 3.5% to 1.5%.

**Raise ARPA (numerator).** Pricing and packaging set what each account pays (see [SaaS pricing models](/marketing/saas-pricing-models)). At $120 a month instead of $100, LTV is $4,800 and the ratio 4.8x.

**Protect gross margin (numerator).** At 70% instead of 80%, LTV falls to $3,500 and the ratio to 3.5x. Moving support or onboarding costs into sales and marketing doesn't help: margin rises, but so does CAC.

**Lower CAC by channel (denominator).** Compute the ratio per channel and shift spend toward channels whose customers cost less and stay longer, as our guide to [SaaS marketing strategies](/marketing/saas-marketing-strategies) covers. Cutting CAC from $1,000 to $800 takes the example to 5.0x.

**Choose the motion deliberately.** In the 2026 Benchmarkit data, hybrid companies had the highest motion median, 6.8x, against 4.6x for product-led and 4.0x for sales-led. The motion has to fit the product, so switching won't necessarily move your ratio (see [PLG vs sales-led SaaS](/startup/plg-saas)).

## Run your numbers

Our [calculator](/calculator) asks for MRR, total customers, Monthly Revenue Churn (the share of MRR lost to cancellations and downgrades), CAC per customer and gross margin, prefilled at 80% and treated as 80% if left empty or set to 0. An optional New + Expansion MRR field feeds only net MRR growth, not LTV. It computes:

-   ARPA = MRR ÷ total customers, averaged across all customers, not only new ones
-   LTV = ARPA × gross margin ÷ monthly churn
-   LTV:CAC = LTV ÷ CAC, shown to one decimal

So the result is gross-margin based and undiscounted, with no lifetime cap and no expansion revenue. The labels it shows are our own bands, not a measured standard: 5.0 and above "Excellent," 3.0 to 4.99 "Good," 1.0 to 2.99 "Below target," and below 1 "Needs improvement." It doesn't flag very high ratios.

"Good" starts at Bessemer's 3.0 threshold, and "Excellent" at 5.0, between the 2026 median (4.1x) and 75th percentile (7.8x).

A worked run: $50,000 MRR, 500 customers, 5% churn, $500 CAC and 80% margin give ARPA of $100, LTV of $100 × 0.80 ÷ 0.05 = $1,600 and 3.2x, labelled "Good."

Then put your basis, churn type and benchmark row beside your number. For the other metrics to track at your stage, see our [SaaS metrics guide](/startup/saas-metrics).

## FAQ

### How do you calculate LTV for a SaaS company?

Multiply average monthly revenue per account by gross margin and divide by monthly churn: $100 a month at 80% margin and 2% churn gives $4,000. Keep periods consistent, and remember the simple formula ignores expansion and discounting, so it overstates LTV when churn is very low.

### Should LTV use revenue or gross margin?

Gross margin, which Skok's 2009 post, Bessemer and Benchmarkit's 2025 glossary all use, because revenue first pays for hosting, support and onboarding. At 80% margin a revenue-based 3.0x is 2.4x on gross margin, so state your basis next to the number.

### Can an LTV to CAC ratio be too high?

Not automatically: in Benchmarkit's 2026 report the 75th percentile was 7.8x for 2025, and companies growing over 50% had a median of 7.2x. Question it when growth is slow, or when very low churn stretches an undiscounted lifetime over many years.

### LTV:CAC vs CAC payback: which should I track?

Both, because each checks the other: payback shows how long cash is tied up in each new customer, and the ratio the total return if customers stay as long as churn implies. With the same ARPA and margin, a 12.5-month payback at 2% churn is 4.0x, so if your figures disagree, check the inputs.
