---
title: "Burn Multiple: Formula, Benchmarks by ARR and What's Good"
slug: burn-multiple
category: startup
meta_description: "The burn multiple formula, the input rules a board will accept, Sacks' original 2020 tiers and dated benchmarks by ARR band to judge what's good at your stage."
primary_keyword: burn multiple
word_count: 2875
---

# Burn Multiple: Formula, Benchmarks by ARR and What's Good

The burn multiple is net burn divided by net new ARR over the same period. A 2x means you burned $2 for every $1 of net new ARR. Lower is better.

David Sacks' April 2020 rule of thumb for venture-stage startups calls under 1x "Amazing" and 1.5x to 2x "Good." For measured data, Benchmarkit's June 2026 report puts the 2025 median at 1.0x, both overall and under $5M ARR, and 0.5x at $50M to $100M.

In ICONIQ's September 2026 index of top-growth AI companies, the median is 1.8x at $10M to $25M ARR and 0.3x at $100M+. Same metric, very different bar.

## What the burn multiple measures, and where it came from

Sacks introduced it on April 23, 2020, in a [post that opens](https://sacks.substack.com/p/the-burn-multiple-51a7e43cb200) "As the economic crisis deepens." The formula is **Burn Multiple = Net Burn / Net New ARR**, and it asks "how much is the startup burning in order to generate each incremental dollar of ARR?"

He started from two existing ratios. One was the Hype Ratio (capital raised or burned over ARR), which his post links to Dave Kellogg's 2016 Hype Factor. The other was Bessemer's ratio of net new ARR to net burn, which Sacks flipped and called "an annualized version of the Hype Ratio."

Sacks calls it "a catch-all metric": "Any serious problem will eventually impact the Burn Multiple by either increasing burn, decreasing net new ARR, or (most tricky) increasing both but at disproportionate rates."

He also reads it as a [product-market fit](/startup/product-market-fit) signal. A low multiple suggests "the market is pulling product out of the startup"; a high one, that "the startup is pushing its product onto the market."

Unlike burn rate (dollars spent per month) or runway (cash divided by burn rate), it relates burn to growth.

On September 17, 2026, ICONIQ added it to its [Pacesetter Index](https://www.iconiq.com/growth/insights/the-iconiq-pacesetter-index) of top-growth AI companies, where compute costs make negative free cash flow common. ICONIQ's reason: "Neither cash flow nor growth captures that on its own, making burn multiple an important measure of capital efficiency."

## Sacks' original tiers (April 2020)

"For venture-stage startups, these are reasonably good rules of thumb," Sacks wrote above this table:

| Burn multiple | Sacks' label |
| --- | --- |
| Under 1x | Amazing |
| 1 to 1.5x | Great |
| 1.5 to 2x | Good |
| 2 to 3x | Suspect |
| Over 3x | Bad |

It is one investor's 2020 rule of thumb, not measured data. Check the original before it goes in a deck.

His example: at a Q1 board meeting, $2M burned for $1M of new ARR is 2x, "reasonable for an early-stage startup." $5M for the same $1M is 5x, and the company "should probably cut costs immediately."

He expected it to fall with stage: "a seed stage company might have a Burn Multiple of 3 because it just started selling. After the Series A, it might drop to 2." Eventually it "should also approach 0 over time."

His own table puts 3x on the line between Suspect and Bad, yet he treats it as acceptable at seed.

## How to calculate burn multiple for a board deck

Sacks' 2020 post doesn't spell out the inputs. These rules draw on Lighter Capital, a16z and AirTree:

1.  **Use operating net burn**, as a positive number when burning. [Lighter Capital](https://www.lightercapital.com/blog/how-to-calculate-your-burn-multiple) warns that "investor money, loans, and credit lines are not operating inflows, and counting them artificially lowers your burn."
2.  **Strip true one-offs and show both figures**, such as a legal settlement, an equipment purchase or a one-off contractor project.
3.  **Count net new ARR in full**: new plus expansion, minus churned and contracted ARR.
4.  **Match the periods.** a16z recommends evaluating it every quarter; Lighter calls quarterly standard, with longer windows for long sales cycles.
5.  **Report quarterly and trailing-12.** [AirTree](https://www.airtree.vc/open-source-vc/startup-metrics-burn-multiple) uses the quarter for recent changes and 12 months to smooth seasonal swings. Trailing-12 covers the last four quarters: total burn divided by total net new ARR.

Take an illustrative quarter with $1.2M of operating net burn. It adds $700K of new ARR and $150K of expansion, and loses $200K to churn and $50K to contraction, so net new ARR is $600K. Here is that quarter computed correctly, with four common mistakes and a trailing-12 view:

| Method | Calculation | Result |
| --- | --- | --- |
| Correct: operating net burn ÷ net new ARR | $1.2M ÷ $600K | 2.0x |
| New plus expansion, ignoring churn and contraction | $1.2M ÷ $850K | 1.41x |
| New logos only | $1.2M ÷ $700K | 1.71x |
| A $300K legal settlement left inside the $1.2M | $1.2M ÷ $600K vs $900K ÷ $600K | 2.0x reported vs 1.5x operating |
| One month of burn over a quarter of ARR | $400K ÷ $600K | 0.67x |
| Trailing-12 over four quarters | $4.9M ÷ $2.8M | 1.75x (averaging the four quarterly ratios: about 1.9x) |

Note: made-up numbers. The four quarters burn $1.5M, $1.2M, $1.2M and $1.0M against net new ARR of $500K, $600K, $900K and $800K, for quarterly multiples of 3.0x, 2.0x, 1.33x and 1.25x.

Three of the four mistakes flatter you. The settlement does the opposite, so show the operating 1.5x beside the reported 2.0x.

For trailing-12, divide the totals. Averaging the four ratios gives about 1.9x instead of 1.75x, because it weights the weak first quarter as heavily as the stronger ones.

State your basis. The benchmark datasets below don't all use cash burn; the datasets table shows each one's burn basis.

## When the number breaks: pre-revenue, tiny ARR and negative values

"Obviously if the startup is pre-revenue, net new ARR will be zero so the ratio will not even compute," Sacks wrote. Just above zero, the ratio explodes: a hypothetical $1.2M burn against $50K of net new ARR is 24x, which says more about timing than efficiency. In Scale's 2022 data, companies under $1M ARR had a pooled average of 3.4x.

Negative values mean opposite things. Negative burn with positive net new ARR is profitable growth.

Positive burn with negative net new ARR means burning while shrinking, yet the ratio comes out negative and looks better than any healthy multiple. Show each input with its sign.

Our suggestion for pre-revenue and sub-$1M companies: report absolute burn, runway and their trend, and add the multiple once one deal no longer swings it. Sacks says a "bad" multiple is acceptable "Mostly in the earliest years, when sales are incipient and the product is still being built."

## What is a good burn multiple? Benchmarks by ARR

It depends on your ARR band and on whose data you read. Benchmarkit's 2026 median, for 2025, is 1.0x, while a16z's 2022 analysis of private software companies put it at 1.6x under $10M ARR and 0.5x at $75M and above. Four datasets cut the number by ARR band, and each measured different companies:

| Source (published; data) | Who | Statistic | Burn basis |
| --- | --- | --- | --- |
| [a16z](https://a16z.com/a-framework-for-navigating-down-markets/) (May 2022; window not stated) | Private software companies | Percentiles; the 25th is the worse multiple | Cash burned |
| [Scale Venture Partners](https://www.scalevp.com/blog/benchmarking-saas-growth-and-burn) (July 2022; window not stated) | Scale Studio data points, private plus some public SaaS | Pooled average | GAAP operating income |
| [Benchmarkit](https://www.benchmarkit.ai/2026-saas-ai-native-metrics) (June 2026; calendar 2025) | B2B SaaS and AI-native companies, self-reported survey; 62 of 342 reported it | Median, 25th to 75th; the 25th is the better multiple; all companies 1.0x (0.4x to 2.0x) | Net cash burn ÷ net new ARR |
| ICONIQ Pacesetter Index (Sept 2026; 2024 to Q2 2026) | Top-quartile-growth AI-native or AI-driven companies | Median, top quartile | Free cash flow, per ICONIQ's companion report |

Note: Scale says GAAP operating income is "usually within 10% of reported cash burn numbers anyways." Benchmarkit does not state its measurement window, and its results include negative multiples. ICONIQ's basis comes from the burn multiple chart in its companion 2026 State of Scaling report (p.39) and is not restated beside the index.

Each source cuts its bands differently, so every cell names its band, smallest on the left. a16z lists its 25th percentile first, as the weaker (higher) multiple. Benchmarkit's ranges run from the 25th to the 75th percentile, so the low figure is the strong end, as is ICONIQ's top quartile.

| Source and statistic | Band 1 | Band 2 | Band 3 | Band 4 |
| --- | --- | --- | --- | --- |
| a16z 2022: median (25th, 75th percentile) | Under $10M: 1.6x (3.8x, 1.1x) | $10M to $25M: 1.4x (1.8x, 0.8x) | $25M to $75M: 0.7x (1.1x, 0.5x) | $75M+: 0.5x (0.9x, 0x) |
| Scale 2022, under $10M: pooled average | Under $1M: 3.4x | $1M to $2.5M: 2.4x | $2.5M to $5M: 2.0x | $5M to $10M: 1.6x |
| Scale 2022, $10M to $150M: pooled average | $10M to $25M: 1.6x | $25M to $50M: 0.9x | $50M to $100M: 0.7x | $100M to $150M: 0.4x |
| Benchmarkit 2026: median (25th to 75th percentile) | Under $5M: 1.0x (0.8x to 2.4x) | $5M to $20M: 1.3x (0.6x to 1.7x) | $20M to $50M: 1.0x (0.3x to 1.7x) | $50M to $100M: 0.5x (0.2x to 1.9x) |
| ICONIQ 2026: median (top quartile) | Under $10M: 1.3x (0.8x) | $10M to $25M: 1.8x (1.6x) | $25M to $100M: 0.9x (0.5x) | $100M+: 0.3x (0.1x) |

Note: all Benchmarkit values are read from the report's charts. The by-ARR chart carries the same N of 62 as the all-companies figure and no count per band, so a single band holds few, and it has no band above $100M.

[Lighter Capital's June 2026 benchmarks](https://www.lightercapital.com/blog/cash-efficiency-benchmarks-for-private-b2b-saas-startups) have no ARR bands but are recent. Of the 55 startups burning cash, 51% were above 1.0x and 24% below 0.33x, so three in four sat at one end or the other. Lighter calls it bimodal; a single median would hide that.

Note: Lighter's sample is 83 private B2B SaaS startups with about $250K to $22M ARR, 2024 to 2025 data, lender-screened.

Beside the data sit three rules of thumb: Sacks' tiers above, Bessemer's and Benchmarkit's. [Bessemer's State of the Cloud 2023](https://www.bvp.com/atlas/state-of-the-cloud-2023) calls "100% Revenue Growth and a 1.2X Burn multiple" the ideal growth profile, with targets aimed at "the typical Series B or C enterprise software company."

Benchmarkit's 2026 report sets its own "best-in-class" targets: below 1.0x for scaling companies and below 0.5x for efficient growers. Those are targets, not the measured medians in the tables.

### Why the sources disagree

At $10M to $25M ARR the central figure is 1.4x (a16z 2022), 1.6x (Scale 2022) and 1.8x (ICONIQ 2026). That is not a trend. Our reading is that four differences account for the spread: burn definition, statistic and population, all in the datasets table above, plus era.

The 2022 datasets (windows not stated) likely reflect 2021 boom spending, while Lighter, ICONIQ and Benchmarkit cover 2024 to 2026.

### How to use them

Find your ARR band in each dataset and name the dataset in the deck. In every banded dataset here the central figure is lower in the largest band than in the smallest. But ICONIQ and Benchmarkit both rise before they fall: ICONIQ's median goes from 1.3x to 1.8x between its first two bands, Benchmarkit's from 1.0x to 1.3x.

Growth is no excuse either. In Scale's 2022 data, the fastest-growing companies (top decile and quartile) had the lowest burn multiples within their ARR band.

## What investors read into it

These are named firms' views, not a consensus. a16z's growth team, May 2022: "We like burn multiples more than other efficiency metrics for recalibrating when market conditions change because they are all-encompassing." It added: "If you need to add $100M of ARR with $50M of burn, you should build a plan to make sure your burn multiple is less than 0.5x."

Lighter Capital, a lender, says investors "won't accept" a multiple "above 2.0x with no story, no trend toward improvement," and: "A single quarter's burn multiple is a data point. The trend tells you the truth."

Lenders read the same number before they write a loan; our guide to [venture debt](/startup/venture-debt) covers what they look for and what it really costs.

Bessemer wrote in 2023 that startups should still invest in growth, "but this growth should be at optimal costs, not growth-at-all-costs."

So show the quarterly and trailing-12 trend, state the basis, and footnote it, for example: "Burn multiple = operating net burn (excluding financing and a $300K one-off) ÷ net new ARR (new + expansion - churn - contraction), Q3 2026; trailing-12 1.75x."

## Burn multiple vs CAC payback, NRR and Rule of 40

The burn multiple divides net burn by net new ARR, so it covers all operating spend. It fits once net new ARR is meaningful.

[CAC payback](/startup/cac-payback-period) covers only sales and marketing (S&M). It sets S&M spend against gross-margin-adjusted new ARR, in months, and fits when you pay to acquire.

CAC payback is Bessemer's primary S&M efficiency metric. Bessemer's 2023 tiers were 12 to 18 months good, 6 to 12 better and 0 to 6 best.

Counting all spend matters because, as AirTree notes, R&D spend plays a big role in driving customer acquisition, particularly as more startups go [product-led](/startup/plg-saas). The [SaaS magic number](/startup/saas-magic-number) is the other common S&M efficiency ratio: annualized new revenue per dollar of last quarter's S&M spend.

[Net revenue retention](/startup/net-revenue-retention) (NRR) divides a cohort's revenue now by its revenue a year earlier, covers no spend, and fits once customers are a year old. It feeds the denominator: expansion adds to net new ARR, contraction and churn subtract. Weak NRR shows up in your burn multiple even when new sales look healthy.

The [Rule of 40](/startup/rule-of-40) adds growth rate and profit margin, so it covers all spend through profit. It appeared in a [2015 Brad Feld post](https://feld.com/archives/2015/02/rule-40-healthy-saas-company/) that passed on a late-stage investor's rule. For when it fits, Feld gives "at least $50 million in revenue."

Scale argued in March 2022 that the Rule of 40 "does not compute" for early-stage startups. Bessemer's growth-plus-free-cash-flow-margin score, which it also calls an efficiency score, is in this family and generally applies only after $25M+ ARR. It is not the reciprocal of the burn multiple.

## Levers that lower your burn multiple

**Plug the leak first.** Each churned dollar cancels a new one, and Sacks spells out the cost: "Churn will net against the denominator of the Burn Multiple, causing the multiple to increase. A leaky bucket makes it hard to grow efficiently."

**Build expansion into pricing.** AirTree points to seat growth, usage-linked pricing and tiered features.

**Lower CAC and fix the sales ramp.** AirTree includes getting under-ramped reps productive; a16z lists right-sizing functions, improving margins and lowering CAC. For channel choice, see our guide to [choosing SaaS marketing strategies](/marketing/saas-marketing-strategies).

**Raise gross margin if you run AI-heavy.** Under 70% gross margin, AirTree multiplies the burn multiple by 70% ÷ gross margin. For illustration, at 55%, the sub-$10M median gross margin in ICONIQ's 2026 cohort, a raw 1.5x becomes (0.70 ÷ 0.55) × 1.5 = about 1.9x.

To get there, AirTree suggests cutting COGS (cost of goods sold) and delivery costs, testing price increases and adding higher-margin revenue.

**Cut burn that produces no ARR.** "The Burn Multiple doesn't care about sunk costs and always gives founders the chance to improve," Sacks writes. He even suggests that giving up some unprofitable revenue may be worth it.

**Plan backwards from the next round.** AirTree back-solves the multiple needed to hit the raise's ARR milestone with about six months of cash in reserve.

This week, compute last quarter's multiple and your trailing-12, write the footnote, and find the benchmark for your ARR band. Our [SaaS metrics guide](/startup/saas-metrics) maps the other metrics to ARR bands.

## FAQ

### What is a burn multiple?

Net burn divided by net new ARR for the same period: dollars burned per dollar of ARR added, where lower is better. David Sacks introduced it in April 2020 and expected it to approach zero over time as a startup matures and burn falls.

### How do you calculate burn multiple?

Divide a quarter's operating net burn, excluding financing and true one-offs, by that quarter's net new ARR: new plus expansion, minus churn and contraction. For trailing-12, divide total burn by total net new ARR rather than averaging the four quarterly ratios.

### What is the difference between burn multiple, burn rate and runway?

Burn rate is the cash you spend per month, and runway is cash on hand divided by burn rate, so it counts the months you have left. Burn multiple compares burn with net new ARR over the same period, showing how efficiently that spending turns into growth.

### Can a burn multiple be negative?

Yes, with opposite meanings: negative burn with positive net new ARR is profitable growth, while positive burn with shrinking ARR gives a negative number that looks deceptively good. Report both inputs with their signs, not the ratio alone.
