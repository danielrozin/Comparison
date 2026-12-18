# AversusB experimentation plan (started 2026-12-09)

Owner: growth (Claude) for Daniel Rozin. Platform: PostHog project 505329 (feature flags + Experiments + Surveys + Replay).

**KPIs:** [KPIS.md](KPIS.md) (north star: monetizable actions per month, real visitors only).

**Dashboard:** [Experiments & monetization](https://us.posthog.com/project/505329/dashboard/2480855) (pinned): live test results, survey answers, email signups, shop clicks, next-comparison clicks, pages per visitor.

## 1. Where we are (the facts the plan is built on)

| Fact | Number | Source |
|---|---|---|
| Visitors | ~370/day, ~11k/month | PostHog, Nov 2026 |
| Google organic clicks | ~330/month, 80% to /compare | GSC, Nov 7 to Dec 5 2026 |
| Comparison viewers | ~6.1k per 30 days | PostHog `comparison_viewed` |
| Pricing CTA clicks | 3 per 30 days | PostHog |
| Pages per visitor | 1.04 (11,695 pageviews / 11,221 visitors, 30 days) | PostHog, 2026-12-09 |
| Shop-button viewers vs clicks | 1,013 viewers, 4 clicks (30 days) | PostHog `affiliate_cta_viewed` / `affiliate_link_clicked` |
| Affiliate / shop clicks | 31 in 180 days (~5/month) | PostHog `affiliate_link_clicked` |
| Revenue | $0 affiliate, 0 Pro members | Impact, prod DB |
| Newsletter | ~24 real subscribers | prod DB |
| Past test | `follow-cta-copy`: 1 signup in 30 days, null result | config.ts |

## 2. Thesis (what a PM concludes from this)

1. **The site has readers, not buyers yet.** Most traffic is "settle a question" intent (NFL vs NBA, Chase vs Capital One). That is why button tweaks produced nothing.
2. **Classic A/B tests on revenue events can't be powered.** At ~5 affiliate clicks a month, even doubling the rate would take more than a year to detect. So:
   - test **big swings** (an element present or absent, a new offer, a new flow), not colours or copy shades;
   - measure **high-frequency leading metrics**: email captured, next-click, scroll, survey answers;
   - run **one test per surface at a time**, 50/50, for at least 2 full weeks, with no peeking-driven stops.
3. **The fastest learning is qualitative.** Asking 1 in 10 readers "what brought you here?" tells us which pages carry buying intent. Then we move monetization there.
4. **Monetization ladder:** owned audience (email) → intent-matched affiliate offers (programs where we are approved) → Pro. The email list is the first asset we can build at this traffic.

## 3. The workflow every test follows

1. **Hypothesis card** (below): change, why, primary metric, guardrail, minimum effect, stop date.
2. **Build behind a PostHog flag** with `useExperimentVariant` / `readExperimentVariant` (`src/lib/experiments/posthog-experiments.ts`). Control is the fallback. The flag is read only where the visitor meets the change.
3. **Create the experiment in PostHog** (draft) on the same flag key. Primary metric plus 1 or 2 guardrails.
4. **Launch, then don't touch** for the planned duration. A weekly check covers only health: exposures balanced, no errors.
5. **Decide:** ship the winner, kill the loser, or call it null. Write the result in the log below and remove the flag code.

## 4. Backlog (ICE: Impact, Confidence, Ease, each 1 to 5)

| # | Test | Type | Primary metric | ICE | Status |
|---|---|---|---|---|---|
| S1 | Intent survey: "What brought you here today?" (buy / compare for work / settle a debate / school / curious), 1 in 10 readers on compare + blog | PostHog survey | answer mix by page category | 5/5/5 | **Running** since 2026-12-09 15:26 UTC ([survey](https://us.posthog.com/project/505329/surveys/01a25aa1-63af-0000-c26e-6ccbb4ef90ab)); 12s delay, partial responses on |
| E1 | **Exit capture**: email offer when a reader is leaving a compare or article vs nothing | A/B `exp-exit-capture` | `newsletter_signup_submitted` per triggered visitor | 4/4/5 | **Running** since 2026-12-09 ([exp 705546](https://us.posthog.com/project/505329/experiments/705546)), review 2026-12-30 |
| E2 | **Sticky shop bar** on compare pages: current bar vs no bar | A/B `exp-sticky-affiliate-bar` | `related_comparison_click` per visitor (engagement); secondary `affiliate_link_clicked` | 3/3/5 | **Parked**: code live, flag not created. ~1k eligible visitors/mo and ~3 clicks/mo cannot power it |
| E3 | Blog affiliate block (ROO-359, already built) | A/B `avb-aff-block-blog` | `affiliate_link_clicked` | 3/3/5 | **Running**: flag was live unmeasured; experiment attached 2026-12-09 ([exp 705547](https://us.posthog.com/project/505329/experiments/705547)), directional only |
| S2 | Pricing objection survey: "What's stopping you from trying Pro today?", 100% of /pricing visitors after 10s | PostHog survey | answer mix | 4/4/5 | **Running** since 2026-12-10 ([survey](https://us.posthog.com/project/505329/surveys/01a25f90-9d0e-0000-8a09-632f611f6dbe)) |
| E4 | **Verdict pick**: "Our pick: {winner}" card with Check price / Official site button under the verdict, only when the crowned winner has a real link | A/B `exp-verdict-pick` | `affiliate_link_clicked` | 4/3/4 | **Ends when C2 merges**: 41 exposures in 30 days to Dec 18 (control 26, test 15), too few to read. Its button moves into the C2 verdict strip for every page with a named winner |
| E5 | Exit offer variant: Pro free trial vs email (3-arm, after E1 has a baseline) | A/B | trial starts, signups | 3/2/4 | After E1 |
| E6 | **Focused compare page**: remove the duplicate next-step blocks (compact row, poll, mid-page chips), keep one Compare-next card block | A/B `exp-focused-compare` | `related_comparison_click` | 4/3/5 | **Built** 2026-12-10 ([exp 710456](https://us.posthog.com/project/505329/experiments/710456)), launch after deploy |
| E7 | Pricing page: trial-first vs plans-first | A/B | checkout clicks | 2/2/4 | Too little traffic (3 views/mo); use replays |
| B1 | **Placement price**: Partnerships page shows real numbers and one-time prices ($150 link in an existing article, $250 sponsored article, both rel="sponsored"); email quotes for the link alternate $150 / $250 | Price test (page + quotes, not a flag) | quotes accepted per price; `partnership_inquiry_submitted` by `option` | 4/3/5 | **Built** 2026-12-11 (page PR), runs 8 weeks after deploy or until 10 quotes per price |
| C1 | **/custom-compare exit**: a missing matchup shows the closest published comparisons to what was asked, plus a free request form (email optional), instead of the most-viewed pages and a Pro-only form | Before/after change (329 people / 30 days is too few to split) | `related_comparison_click` with `source_page=/custom-compare` + `comparison_request_submitted` with `source=/custom-compare`, per `custom_compare_viewed` | 4/4/5 | **Built** 2026-12-18. Baseline 30 days to Dec 18: 355 views, 0 clicks, 0 requests. Read 4 weeks after deploy |
| C2 | **Verdict first**: under the title, a strip with the answer (winner and why, or "neither is the overall winner"), the score when there is a winner, "Which to choose" per side, and the winner's shop button. Removes the hero TL;DR that repeated the TL;DR box, and collapses Key takeaways | Before/after, sitewide (compare pages are built ahead of time, so a 50/50 split would flash the top of the page) | `affiliate_link_clicked` per `comparison_viewed` (all placements); secondary `related_comparison_click` per viewer, `affiliate_cta_viewed` placement `verdict_strip`; guardrail time on page, 75% scroll | 4/3/4 | **Built** 2026-12-18; merge after Google's December core update ends (~Dec 23). Baseline: 2 shop clicks in 30 days to Dec 18. Read 4 weeks after deploy |

**Rules:** at most one live test per element and primary metric. E1 (exit modal), E4 (verdict button) and E6 (next-step blocks) change different elements on the compare page and randomize independently; E4 measures shop clicks, E6 next-comparison clicks. Surveys S1 and S2 run alongside.

**Bot guard (wave 2+):** about 45% of raw traffic is automated (see [KPIS.md](KPIS.md)). New tests read their flag only after the first scroll or 8s (`useEngagedExperimentVariant`), so bots never enter.

## 5. Sample size notes

- **E1:** triggers should hit ~40% of compare and blog readers, about 3k people a month, so ~1.5k per arm. Typical exit capture converts 1 to 3% of viewers against ~0% for control. Detectable within 2 to 3 weeks.
- **E2:** the primary metric is a click that happens on a few % of visits. 4 weeks detects a ~25% relative change. The affiliate-click secondary is reported but not powered.
- **Guardrails** for every test: `$pageleave` time on page, scroll_depth_milestone 75, `$rageclick`.

## 6. Results log

| Test | Dates | Result | Decision |
|---|---|---|---|
| follow-cta-copy | 2026-08-28 to 10-15 | 1 signup, null | stopped |
