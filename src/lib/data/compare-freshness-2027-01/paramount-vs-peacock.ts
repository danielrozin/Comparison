// Paramount+ vs Peacock (checked Dec 24, 2026). Layered onto the Nov 2026 round,
// which fixed the table and FAQs but not the stored analysis: it still gave
// 2024-25 prices ($7.99 Essential, $7.99/$13.99 Peacock), a "Paramount+ with
// Showtime" plan that is now called Premium, Peacock's closed free tier and
// WWE. Also corrects Paramount+'s year-over-year growth (79.1M a year earlier,
// not 77.9M) and drops leftover rows with 2024 figures that contradict the
// current ones (60M vs 36M subscribers, $11.99 ad-free, "Thursday Night" NFL,
// 0 vs 70+ live channels).

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const CHECKED = "2026-12-24";

export const PARAMOUNT_VS_PEACOCK: Record<string, CompareContentOverride> = {
  "paramount-vs-peacock": {
    checkedOn: CHECKED,
    expertAnalysisReplacements: {
      "(including NFL games and March Madness on Premium tier)":
        "(NFL games on CBS on both plans; the live local CBS station on Premium only)",
      "Paramount+ Essential ($7.99/month with ads) and Paramount+ with Showtime ($13.99/month, ad-free on Paramount content plus full Showtime access)":
        "Paramount+ Essential ($8.99/month with ads) and Paramount+ Premium ($13.99/month, ad-free except live TV, with Showtime included; it was formerly called Paramount+ with Showtime)",
      "The with-Showtime bundle is notable": "Premium is notable",
      "for $6 more per month": "for $5 more per month",
      "has three tiers in 2026: Free (limited catalog), Premium ($7.99/month with ads), and Premium Plus ($13.99/month)":
        "has three plans since August 2026: Select ($8.99/month, no live sports), Premium ($12.99/month with ads) and Premium Plus ($19.99/month, ad-free)",
      "(US rights through 2028), WWE, the Olympics": "(US rights through the 2027-28 season), the Olympics",
      "Paramount+ with Showtime wins for scripted TV depth": "Paramount+ Premium wins for scripted TV depth",
    },
    attributes: {
      "yoy-growth-rate": {
        "Paramount+": { valueText: "about 4% (79.1M to 82.2M)", valueNumber: 4 },
      },
    },
    faqAnswers: {
      "Which has more subscribers, Paramount Plus or Peacock?":
        "Paramount+ had 82.2 million subscribers at September 30, 2026, well ahead of Peacock's 48 million paid subscribers on the same date. Peacock grew faster, up 17% year over year versus about 4% for Paramount+.",
    },
    dropAttributeSlugs: [
      "global-subscriber-base",
      "ad-free-monthly-price-us-",
      "nfl-game-availability",
      "live-tv-channels",
      "live-tv-channels-included",
    ],
    sources: [
      {
        claim: "Paramount+ Essential $8.99, Premium $13.99 since January 2026",
        url: "https://www.techradar.com/streaming/paramount-plus/paramount-is-making-big-changes-in-2026-and-its-not-all-good-news-for-subscribers",
      },
      {
        claim: "Paramount+ with Showtime renamed Paramount+ Premium; Showtime included",
        url: "https://tomsguide.com/entertainment/streaming/paramount-plus-with-showtime-is-dead-meet-paramount-plus-premium",
      },
      {
        claim: "NFL on CBS on both Paramount+ plans; live local CBS station on Premium only",
        url: "https://www.paramountplus.com/sneak-peak/how-to-watch-cbs-shows-on-paramount-plus/",
      },
      {
        claim: "Peacock Select $8.99, Premium $12.99, Premium Plus $19.99 from Aug 18, 2026",
        url: "https://techcrunch.com/2026/08/18/peacock-is-raising-prices-across-all-of-its-streaming-plans/",
      },
      {
        claim: "Paramount+ 79.1M subscribers at Sept 30, 2025",
        url: "https://thedesk.net/2025/11/paramount-q3-2025-earnings-report/",
      },
      {
        claim: "Paramount+ 82.2M subscribers at Sept 30, 2026",
        url: "https://www.thewrap.com/industry-news/business/paramount-earnings-q3-2026/",
      },
      {
        claim: "NBC's Premier League rights run six seasons, through 2027-28",
        url: "https://www.nbcsports.com/pressbox/premier-league/press-releases/nbcuniversal-reaches-six-year-extension-to-serve-as-exclusive-u-s-home-of-premier-league",
      },
    ],
    retiredClaims: [
      "Essential ($7.99",
      "Premium ($7.99",
      "Premium Plus ($13.99",
      "Free (limited catalog)",
      "with-Showtime bundle",
      "77.9M",
      "about 6% for Paramount+",
      "13+ Thursday Night games",
    ],
  },
};
