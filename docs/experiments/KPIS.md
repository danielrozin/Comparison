# AversusB business KPIs (set 2026-12-10)

Dashboard: [Business KPIs (real visitors)](https://us.posthog.com/project/505329/dashboard/2485318) in PostHog (pinned). Its scorecard tile compares the last 30 days with the previous 30.
Every number counts **real visitors only** (definition below). Baselines cover 2026-11-10 to 2026-12-10.

## Real visitor (the filter behind every KPI)

About 45% of raw "visitors" are automated:
- PostHog flags ~3.2k a month as bots (`$virt_traffic_type` = Bot or Automation).
- A further ~3.3k a month are direct visits from CN, SG or HK. They stay 1.1 seconds on average, 95% leave in under 2 seconds and 1% scroll. PostHog still labels them "Regular".

**Real visitor** = `$virt_traffic_type = 'Regular'` and NOT (`$referring_domain = '$direct'` and country in CN, SG, HK).

Tests read their flags only after the first scroll or 8 seconds (`useEngagedExperimentVariant`), so the bot traffic never enters an experiment.

## North star: monetizable actions per month

= email signups + shop/official-site clicks + Pro checkouts started, from real visitors.

Each one is a step toward money:
- an email is an audience we own;
- a shop click can earn affiliate commission;
- a checkout start is a Pro sale in progress.

| | Baseline (30 days) | Target Jan 31, 2027 | Target Mar 31, 2027 |
|---|---|---|---|
| **Monetizable actions** | **7** (1 email + 4 shop + 2 checkouts); previous 30 days: 15 | 30 | 100 |

## Input KPIs (what moves the north star)

| Area | KPI | Baseline (30 days) | Tests that move it |
|---|---|---|---|
| Reach | Real visitors | ~4.7k | SEO/AEO content work |
| Reach | Visitors from Google | 722 | SEO |
| Reach | Visitors from AI assistants (`ai_referral_landing`) | 50 | AEO/GEO |
| Engagement | Pages per real visitor | 1.05 | E6 focused page |
| Engagement | Next-comparison click rate (clickers / compare readers) | 1.4% (29 / 2,075) | E6 |
| Capture | Email signups per 1,000 real visitors | 0.2 (1 signup) | E1 exit popup |
| Monetization | Shop-button click-through (clickers / viewers) | 1.0% (4 / 417) | E3 blog block, E4 verdict pick |
| Monetization | Pricing page visitors | 50 | S2 tells us why they don't buy |
| Monetization | Pro checkouts started / paid | 2 / 0 | later, after S2 |
| Revenue | Affiliate revenue, Pro MRR | $0 / $0 | Impact + Stripe (outside PostHog) |

## Guardrails (must not get worse while tests run)

- JS errors (`$exception`): 19 people in 30 days.
- Dead clicks (`$dead_click`): 12 people.
- Core Web Vitals (`$web_vitals`): LCP and CLS on compare pages.

## Learning instruments (not A/B)

| | What we learn | Where |
|---|---|---|
| S1 survey | Why people come (buy, work, debate, school) | 10% of compare + blog readers |
| S2 survey | What stops Pro signups | 100% of /pricing visitors |
| Session replay | Where readers get stuck | PostHog Replay |

Review cadence:
- **Weekly (Mondays):** KPIs plus a test health check (balanced exposures, no errors).
- **Monthly:** north star against target, and the next wave of tests.
