# AversusB experimentation plan (started 2026-12-09)

Owner: growth (Claude) for Daniel Rozin. Platform: PostHog project 505329 (feature flags + Experiments + Surveys + Replay).

## 1. Where we are (the facts the plan is built on)

| Fact | Number | Source |
|---|---|---|
| Visitors | ~370/day, ~11k/month | PostHog, Nov 2026 |
| Google organic clicks | ~330/month, 80% to /compare | GSC, Nov 7 to Dec 5 2026 |
| Comparison viewers | ~6.1k per 30 days | PostHog `comparison_viewed` |
| Pricing CTA clicks | 3 per 30 days | PostHog |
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
| S1 | Intent survey: "What brought you here today?" (buy / compare for work / settle a debate / school / curious), 1 in 10 readers on compare + blog | PostHog survey | answer mix by page category | 5/5/5 | Needs PostHog survey |
| E1 | **Exit capture**: email offer when a reader is leaving a compare or article vs nothing | A/B `exp-exit-capture` | `newsletter_signup_submitted` per triggered visitor | 4/4/5 | **Built (code)** |
| E2 | **Sticky shop bar** on compare pages: current bar vs no bar | A/B `exp-sticky-affiliate-bar` | `related_comparison_click` per visitor (engagement); secondary `affiliate_link_clicked` | 3/3/5 | **Built (code)** |
| E3 | Blog affiliate block (ROO-359, already built) | A/B `avb-aff-block-blog` | `affiliate_link_clicked` | 3/3/5 | Flag exists, inactive |
| E4 | "Our pick for most people" winner card with official-site button, top of compare pages, buyable compares only | A/B | outbound click rate | 4/3/3 | Next |
| E5 | Exit offer variant: Pro free trial vs email (3-arm, after E1 has a baseline) | A/B | trial starts, signups | 3/2/4 | After E1 |
| E6 | Related-compare "next step" grid after the verdict vs current related list | A/B | pages per session | 3/3/3 | Later |
| E7 | Pricing page: trial-first vs plans-first | A/B | checkout clicks | 2/2/4 | Too little traffic (3 views/mo); use replays |

**Rules:** at most one live test per surface. E1 and E2 can run together because they change different elements and randomize independently. Survey S1 runs alongside both.

## 5. Sample size notes

- **E1:** triggers should hit ~40% of compare and blog readers, about 3k people a month, so ~1.5k per arm. Typical exit capture converts 1 to 3% of viewers against ~0% for control. Detectable within 2 to 3 weeks.
- **E2:** the primary metric is a click that happens on a few % of visits. 4 weeks detects a ~25% relative change. The affiliate-click secondary is reported but not powered.
- **Guardrails** for every test: `$pageleave` time on page, scroll_depth_milestone 75, `$rageclick`.

## 6. Results log

| Test | Dates | Result | Decision |
|---|---|---|---|
| follow-cta-copy | 2026-08-28 to 10-15 | 1 signup, null | stopped |
