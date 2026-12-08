/**
 * AversusB Price Check, December 2026: the data page behind the Dec 2026 press release.
 *
 * Every figure is reused from the Dec 8 2026 rewrites, where each was read on the
 * provider's own page (or a dated press report where the US page was geo-blocked):
 * - streaming: src/lib/data/best-streaming-2026-blog.ts (doc comment lists sources)
 * - food delivery: src/lib/data/best-food-delivery-apps-blog.ts
 * - savings: src/lib/data/marcus-hysa-blog.ts (Marcus, Ally, Capital One, Amex, FDIC)
 * Derived numbers (sums, ratios, $10,000 examples) are simple arithmetic on those
 * figures and are labelled as our calculation. No forecasts, no rankings.
 * Re-check before reuse: prices and APYs change without notice.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const PRICE_CHECK_DEC_2026_BLOG_SLUG = "consumer-price-check-december-2026";

const PUBLISHED_AT = "2026-12-08T12:00:00Z";

const NETFLIX_PRICES = "https://help.netflix.com/en/node/24926/us";
const DISNEY_PRICES = "https://help.disneyplus.com/article/disneyplus-price";
const DISNEY_INCREASE = "https://www.macrumors.com/2026/09/23/disney-plus-hulu-price-increase/";
const ESPN_PRICES = "https://support.espn.com/hc/en-us/articles/40375475974036";
const ESPN_EXPLAINER = "https://www.espn.com/espn/story?id=45989279";
const YOUTUBE_TV = "https://tv.youtube.com/welcome/";
const PRIME_VIDEO_ULTRA = "https://www.aboutamazon.com/news/entertainment/prime-video-ultra-ad-free-streaming-subscription";
const APPLE_TV = "https://www.apple.com/apple-tv-app/";
const HBO_MAX_PRICES = "https://www.macrumors.com/2025/10/21/hbo-max-gets-another-price-increase/";
const PEACOCK_PRICES = "https://techcrunch.com/2026/08/18/peacock-is-raising-prices-across-all-of-its-streaming-plans";
const PARAMOUNT_PRICES = "https://9to5mac.com/2025/11/11/paramount-announces-price-increases-for-every-streaming-plan/";
const DOORDASH_APP = "https://apps.apple.com/us/app/doordash-food-delivery/id719972451";
const UBER_ONE = "https://www.uber.com/us/en/u/uber-one/";
const GRUBHUB_APP = "https://apps.apple.com/us/app/-/id302920553";
const INSTACART_PLUS = "https://www.instacart.com/instacart-plus";
const AMAZON_GRUBHUB = "https://www.aboutamazon.com/news/retail/amazon-prime-grubhub";
const MARCUS_HYSA = "https://www.marcus.com/us/en/savings/high-yield-savings";
const ALLY_SAVINGS = "https://www.ally.com/bank/online-savings-account/";
const CAPONE_360 = "https://www.capitalone.com/bank/savings-accounts/online-performance-savings-account/";
const AMEX_HYSA = "https://www.americanexpress.com/en-us/banking/online-savings/account/";
const FDIC_RATES = "https://www.fdic.gov/national-rates-and-rate-caps";

export const PRICE_CHECK_DEC_2026_FAQS = [
  {
    question: "How much does it cost to subscribe to every major streaming service in December 2026?",
    answer:
      "About $80.93 a month on the cheapest US plans of Netflix, the Disney+ and Hulu bundle, HBO Max, Peacock, Paramount+, Amazon Prime and Apple TV, or about $124.43 a month on their ad-free plans. That is our sum of each service's listed price as of December 8, 2026, before taxes.",
  },
  {
    question: "What happened to ESPN+?",
    answer:
      "ESPN+ is now called ESPN Select and costs $13.99 a month or $139.99 a year. ESPN's full streaming service, ESPN Unlimited, costs $31.99 a month or $319.99 a year.",
  },
  {
    question: "Do DoorDash, Uber Eats, Grubhub and Instacart memberships cost the same?",
    answer:
      "Yes. DashPass, Uber One, Grubhub+ and Instacart+ all cost $9.99 a month as of December 8, 2026. The differences are in the perks, minimum order sizes and free-trial lengths.",
  },
  {
    question: "How do online savings rates compare with the national average?",
    answer:
      "On December 8, 2026, Marcus paid 3.50% APY and Ally, Capital One 360 Performance Savings and American Express each paid 3.20%. The FDIC's national average savings rate was 0.39% (November 16, 2026). On $10,000 kept for a year, that is roughly $320 to $350 in interest against about $39 at the national average.",
  },
  {
    question: "How did AversusB check these prices?",
    answer:
      "We read each price on the provider's own US page on December 8, 2026. Where an official US page could not be opened from our location (HBO Max, Peacock, Paramount+), we used dated press reports and say so in the sources.",
  },
];

const CONTENT = `**Updated Dec 2026.** As of December 8, 2026, the cheapest way to get the seven biggest US streaming services at once costs about **$80.93 a month**, and ad-free plans push that to about **$124.43 a month** (our sum of listed prices). ESPN+ no longer exists under that name: it is now **ESPN Select at $13.99 a month**. DoorDash, Uber Eats, Grubhub and Instacart all charge the **same $9.99 a month** for their memberships, and the best-known online savings accounts pay **3.20% to 3.50% APY**, about eight to nine times the FDIC's 0.39% national average.

AversusB re-checked the prices and rates in eight of our most-read consumer guides against official pages. Every one of the eight had at least one outdated price, rate or name. This page collects the current numbers in one place, with a source for each.

## Key findings

| Finding | Number (as of Dec 8, 2026) |
| --- | --- |
| Seven major streaming services, cheapest plans | About $80.93 a month |
| Same seven services, ad-free plans | About $124.43 a month |
| ESPN Select (formerly ESPN+) | $13.99 a month or $139.99 a year |
| YouTube TV base plan | $89.99 a month |
| DashPass, Uber One, Grubhub+, Instacart+ | $9.99 a month each |
| Online savings APYs checked | 3.20% to 3.50% |
| FDIC national average savings rate | 0.39% (Nov 16, 2026) |
| Our guides with at least one outdated fact | 8 of 8 |

*Table: key figures from the AversusB December 2026 price check. Sums and ratios are our calculations from listed prices.*

## How much do streaming services cost in December 2026?

| Service | Cheapest US plan | Ad-free plan |
| --- | --- | --- |
| Netflix | $8.99 (Standard with ads) | $19.99 Standard, $26.99 Premium |
| Disney+ and Hulu bundle | $12.99 (with ads) | $21.99 |
| Disney+ alone | $12.49 (with ads) | $21.49 |
| HBO Max | $10.99 (Basic with Ads) | $18.49 Standard, $22.99 Premium |
| Peacock | $8.99 (Select) | $19.99 (Premium Plus) |
| Paramount+ | $8.99 (Essential) | $13.99 (Premium) |
| Amazon Prime (includes Prime Video) | $14.99 | Prime Video Ultra add-on, $4.99 |
| Apple TV | $14.99 | Single plan |
| ESPN Select | $13.99 | No ad-free tier listed |
| ESPN Unlimited | $31.99 | No ad-free tier listed |
| YouTube TV | $89.99 | Not applicable (live TV) |

*Table: US monthly prices as of December 8, 2026, before taxes.*

**How we added it up.** The $80.93 total is Netflix with ads, the Disney+ and Hulu bundle with ads, HBO Max Basic with Ads, Peacock Select, Paramount+ Essential, Amazon Prime and Apple TV. The $124.43 total swaps in Netflix Standard, the ad-free Disney+ and Hulu bundle, HBO Max Standard, Peacock Premium Plus and Paramount+ Premium. Live TV and ESPN are left out of both totals.

**What changed in 2026:**

- **ESPN+ became ESPN Select** when ESPN launched its new streaming service, with **ESPN Unlimited** as the full-network tier.
- **Disney+ raised prices on September 23, 2026**, to $12.49 with ads and $21.49 without, according to MacRumors. Disney's help page still listed the older $11.99 and $18.99 prices when we checked, so confirm at checkout.
- **Peacock raised prices across all plans** in August 2026, according to TechCrunch, to $8.99, $12.99 and $19.99.

For the full streaming breakdown, including which service carries which sports, see our [best streaming services of 2026](/blog/best-streaming-services-of-2026-top-picks-for-movies-tv-sports) guide, the [Sling TV vs YouTube TV](/blog/sling-tv-vs-youtube-tv) comparison and [HBO Max vs Netflix](/compare/hbo-max-vs-netflix).

## Do food delivery memberships cost the same?

| Membership | Monthly price | Free trial |
| --- | --- | --- |
| DoorDash DashPass | $9.99 | 30 days |
| Uber One (Uber Eats) | $9.99 | 4 weeks (eligible first-time members) |
| Grubhub+ | $9.99 | 30 days |
| Instacart+ | $9.99 (or $99 a year) | 14 days |

*Table: delivery membership prices as of December 8, 2026.*

All four cost the same each month, so the perks decide it. Uber One adds 5% back on Uber rides as Uber One credits. Instacart+ includes Peacock. Grubhub now charges no delivery or service fees on restaurant orders over $50 for every customer, member or not. One perk is gone: **Grubhub+ is no longer included with Amazon Prime**, according to Amazon.

Compare the two biggest apps in [DoorDash vs Uber Eats](/compare/doordash-vs-uber-eats), or read the full [food delivery apps comparison](/blog/best-food-delivery-apps-2026-a-complete-comparison).

## What do high-yield savings accounts pay in December 2026?

| Account | APY (Dec 8, 2026) | Interest on $10,000 for one year (our estimate) |
| --- | --- | --- |
| Marcus by Goldman Sachs Online Savings | 3.50% | About $350 |
| Ally Bank Savings | 3.20% | About $320 |
| Capital One 360 Performance Savings | 3.20% | About $320 |
| American Express High Yield Savings | 3.20% | About $320 |
| FDIC national average savings rate | 0.39% (Nov 16, 2026) | About $39 |

*Table: savings APYs read from each bank's page on December 8, 2026. Estimates assume the rate does not change for a year; savings rates are variable.*

Rates on these accounts are variable and can change at any time. This is general information, not financial advice. Confirm the current rate on the bank's own site. For details on fees, limits and CDs, see our [Marcus high-yield savings guide](/blog/marcus-goldman-sachs-hysa-rate-2026) and [Ally Bank vs Marcus](/compare/ally-bank-vs-marcus-by-goldman-sachs).

## Why did AversusB run this price check?

Because our own guides were out of date. We re-checked eight of the most-read guides on AversusB against official pages on December 8, 2026, and **all eight** had at least one outdated price, rate or name. Examples we corrected:

- Our streaming guide listed YouTube TV from $72.99; the official price is $89.99.
- Our savings guide said Marcus paid about 4.10% APY; the rate on Marcus's site was 3.50%.
- Our streaming guide still used the name ESPN+.
- Our robot vacuum guide listed a Dyson stick vacuum as a robot vacuum.

Each guide now opens with a direct answer, shows when it was checked and lists its sources. Prices change constantly, so we will repeat this check.

## How we checked

- **Date:** every figure was read on December 8, 2026.
- **Official pages first:** prices come from each company's own US pages or app store listings.
- **Where we used press reports:** official US pages for HBO Max, Peacock and Paramount+ could not be opened from our checking location, so those prices come from dated reports by MacRumors, TechCrunch and 9to5Mac. The Disney+ increase is also from MacRumors.
- **Our calculations:** totals, ratios and the $10,000 interest examples are simple arithmetic on the listed figures, before taxes and fees.
- **No rankings:** this page reports prices. It does not rank or recommend providers.

## Frequently asked questions

${PRICE_CHECK_DEC_2026_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}

## Sources

- [Netflix: plans and pricing (US)](${NETFLIX_PRICES})
- [Disney+ Help: Disney+ price](${DISNEY_PRICES})
- [MacRumors: Disney+ price increase, September 2026](${DISNEY_INCREASE})
- [ESPN Support: ESPN plan prices](${ESPN_PRICES})
- [ESPN: what is the new ESPN streaming service](${ESPN_EXPLAINER})
- [YouTube TV: plans and pricing](${YOUTUBE_TV})
- [Amazon: Prime Video Ultra](${PRIME_VIDEO_ULTRA})
- [Apple TV app](${APPLE_TV})
- [MacRumors: HBO Max price increase](${HBO_MAX_PRICES})
- [TechCrunch: Peacock raises prices across all plans](${PEACOCK_PRICES})
- [9to5Mac: Paramount+ price increases](${PARAMOUNT_PRICES})
- [DoorDash app listing (DashPass terms)](${DOORDASH_APP})
- [Uber One](${UBER_ONE})
- [Grubhub app listing (Grubhub+ terms)](${GRUBHUB_APP})
- [Instacart+](${INSTACART_PLUS})
- [Amazon: Grubhub+ and Prime](${AMAZON_GRUBHUB})
- [Marcus by Goldman Sachs: Online Savings Account](${MARCUS_HYSA})
- [Ally Bank: Online Savings Account](${ALLY_SAVINGS})
- [Capital One: 360 Performance Savings](${CAPONE_360})
- [American Express: High Yield Savings](${AMEX_HYSA})
- [FDIC: national rates and rate caps](${FDIC_RATES})
`;

export const PRICE_CHECK_DEC_2026_ARTICLE: BlogArticle = {
  id: "blog-price-check-dec-2026",
  slug: PRICE_CHECK_DEC_2026_BLOG_SLUG,
  title: "AversusB Price Check: Streaming, Food Delivery and Savings Rates in December 2026",
  excerpt:
    "Seven major streaming services cost about $80.93 a month on their cheapest plans, ESPN+ is now ESPN Select ($13.99), delivery memberships all cost $9.99, and online savings pay 3.20% to 3.50% APY.",
  content: CONTENT,
  category: "business",
  tags: ["price check", "streaming prices", "ESPN Select", "food delivery", "high-yield savings", "December 2026"],
  metaTitle: "Price Check Dec 2026: Streaming & Savings",
  metaDescription:
    "Streaming totals $80.93/mo on the cheapest plans, ESPN+ is now ESPN Select, delivery memberships all cost $9.99 and savings pay up to 3.50%. See the data.",
  relatedComparisonSlugs: ["hbo-max-vs-netflix", "doordash-vs-uber-eats", "ally-bank-vs-marcus-by-goldman-sachs"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
  viewCount: 0,
};
