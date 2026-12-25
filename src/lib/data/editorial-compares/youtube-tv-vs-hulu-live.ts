import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * YouTube TV vs Hulu + Live TV, refresh of the live page on 25 December 2026 (trending build 1).
 * The repo copy replaces the DB row, which gave three YouTube TV prices ($72.99 to $76.99) and
 * Hulu prices from $77.99 to $89.99, plus "50 hours" of Hulu DVR (it's unlimited).
 * Why now: YouTube TV's rise to $89.99 reaches existing members from January 6, 2027.
 * Demand: about 11,000 US searches a month across the two word orders (Semrush, December 2026).
 * Original publish date kept from the live page's metadata; only updatedAt moves.
 * Sources, read 25 December 2026:
 * - tv.youtube.com/learn/explore-plans: $89.99, new-user $74.99 for 4 months to Feb 28, 2027, 5-day
 *   trial, genre plan prices, full channel list (AMC, BBC, NBA TV, NFL Network, ESPN Unlimited in;
 *   A&E, HISTORY and Lifetime not in it).
 * - support.google.com/youtubetv/answer/9285852: price date for new and existing members.
 * - tv.youtube.com/welcome: 9-month DVR, 6 accounts, 3 streams, 4K Plus $9.99.
 * - tv.youtube.com/learn/hululivetv: multiview and NFL Sunday Ticket on YouTube TV only.
 * - disneyplus.com/welcome/hulu-live-tv: $99.99 and $109.99, 3-day trial, 100+ channels, 2 screens,
 *   unlimited DVR for nine months, 7 profiles, channel logos (A&E, HISTORY, Lifetime).
 * - hulu.com/live-tv: channel list (no AMC, no NBA TV), Unlimited Screens add-on.
 * - help.disneyplus.com price article: Disney+, Hulu and ESPN Select bundle with ads, $21.99;
 *   Live TV Only $98.99; Hulu + Live TV Español with Disney+ $29.99.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-03-27T15:04:53.801Z";
const UPDATED = "2026-12-25T00:00:00Z";

const YT = "youtube-tv";
const HULU = "hulu-live-tv";

const YT_PLANS = "https://tv.youtube.com/learn/explore-plans/";
const YT_PRICE = "https://support.google.com/youtubetv/answer/9285852";
const YT_WELCOME = "https://tv.youtube.com/welcome/";
const YT_VS = "https://tv.youtube.com/learn/hululivetv/";
const HULU_PLANS = "https://www.disneyplus.com/welcome/hulu-live-tv";
const HULU_LIVE = "https://www.hulu.com/live-tv";
const DISNEY_PRICE = "https://help.disneyplus.com/article/disneyplus-price";

const SHORT_ANSWER =
  "Pick YouTube TV if you mainly want live channels: it's $89.99 a month, $10 less than Hulu + Live TV, and three people can watch at once instead of two. Pick Hulu + Live TV at $99.99 if you'd pay for Disney+, Hulu and ESPN Select anyway, because all three are included. Bought separately, that bundle adds $21.99 a month to YouTube TV. Prices as of December 2026; YouTube TV's new price reaches existing members from January 6, 2027.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- YouTube TV went from $82.99 to $89.99 a month on December 3, 2026.
- Existing members pay the new price on bills dated January 6, 2027 or later.
- Hulu + Live TV costs $99.99 with ads, or $109.99 with ad-free Hulu and Disney+ libraries.
- Want Disney+, Hulu and ESPN Select too? YouTube TV plus that bundle comes to $111.98, so Hulu + Live TV saves $11.99 a month.
- YouTube TV has AMC and NBA TV. Hulu + Live TV has A&E, HISTORY and Lifetime.

## What each one costs

| | YouTube TV | Hulu + Live TV |
| --- | --- | --- |
| Main plan | $89.99 | $99.99 with ads |
| Fewer ads on shows and movies | n/a | $109.99 |
| New customer offer | $74.99 for 4 months, ends February 28, 2027 | None listed |
| Free trial | 5 days | 3 days |
| Without the streaming apps | n/a | $98.99, live TV only |
| Cheapest smaller plan | $54.99, Entertainment | $29.99, Español channels |
| With Disney+, Hulu and ESPN Select | $111.98 | $99.99 |

*Table: U.S. monthly prices before tax, December 2026. The last row adds Disney's $21.99 bundle with ads to YouTube TV.*

Over a year at full price, YouTube TV is $1,079.88 and Hulu + Live TV is $1,199.88. That's $120 apart, before you count the streaming apps.

## Already on YouTube TV? What changes in January

Your bill goes up by $7 a month if it's dated January 6, 2027 or later. If you're on a discount, you keep it until it ends. Members who pay through Verizon, Frontier or WOW! hear about dates from that company.

The smaller genre plans didn't go up. If you mostly watch one kind of TV, switching plans saves more than switching services:

| YouTube TV plan | Price | Channels |
| --- | --- | --- |
| Entertainment | $54.99 | 50+ |
| News + Entertainment | $62.99 | 70+ |
| Sports | $64.99 | 30+ |
| Sports + News | $71.99 | 50+ |

*Table: four of the smaller plans, all with local channels, December 2026.*

## Channels and sports

Both services list 100+ channels, with ABC, CBS, FOX, NBC, ESPN, CNN, FOX News, HGTV and the NFL Network. The gaps are what should decide it.

- **Only on YouTube TV:** AMC, BBC America, NBA TV, and the option to add NFL Sunday Ticket.
- **Only on Hulu + Live TV:** A&E, HISTORY and Lifetime.
- **ESPN:** YouTube TV includes ESPN Unlimited. Hulu + Live TV includes ESPN Select, with more ESPN Unlimited content in the ESPN app.

Local and regional sports channels depend on where you live, so enter your ZIP code on both sites before you pay.

## Recording and screens

| | YouTube TV | Hulu + Live TV |
| --- | --- | --- |
| Cloud DVR | Unlimited | Unlimited |
| Recordings kept | 9 months | Up to 9 months |
| Screens at once | 3 | 2 |
| More screens | 4K Plus, $9.99 a month: unlimited at home | Paid add-on: unlimited at home, 3 on the go |
| Accounts or profiles | 6 accounts | 7 profiles |
| Several games on one screen | Yes, up to 4 | No |

*Table: features of each main plan, December 2026.*

## Who should pick which

- **Pick YouTube TV if** you want the lower bill, watch basketball or football most weeks, or have three people watching at once.
- **Pick Hulu + Live TV if** you already pay for Disney+ or Hulu, or your household watches A&E, HISTORY or Lifetime.
- **Pick a YouTube TV genre plan if** you'd be paying for a lot of channels you never open.

See also [every live TV service compared](/blog/best-live-tv-streaming-services-plans-for-spring-2026-complete-buyers-guide), [Sling TV vs YouTube TV](/blog/sling-tv-vs-youtube-tv) and [which live sports Hulu has](/blog/does-hulu-have-live-sports).`;

const BUILT = buildEditorialComparison({
  slug: "youtube-tv-vs-hulu-live",
  title: "YouTube TV vs Hulu + Live TV",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "YouTube TV is the better fit if you only want live TV: $10 a month less, three screens and multiview. Hulu + Live TV is the better deal if you'd pay for Disney+, Hulu and ESPN Select anyway, since adding them to YouTube TV costs $11.99 a month more in total.\n\nPrices as of December 2026.",
  category: "entertainment",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: YT,
      slug: YT,
      name: "YouTube TV",
      shortDesc: "Google's live TV service: 100+ channels, unlimited DVR and three streams, $89.99 a month.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "$10 a month less than Hulu + Live TV",
        "Three screens at once and multiview",
        "Smaller genre plans from $54.99",
      ],
      cons: [
        "Up $7 a month since December 3, 2026",
        "No A&E, HISTORY or Lifetime",
        "Disney+ and Hulu cost extra",
      ],
      bestFor: "Live TV and sports at the lower price",
    },
    {
      id: HULU,
      slug: HULU,
      name: "Hulu + Live TV",
      shortDesc: "Disney's live TV plan: 100+ channels plus Disney+, Hulu and ESPN Select, $99.99 a month.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "Disney+, Hulu and ESPN Select included",
        "Has A&E, HISTORY and Lifetime",
        "Unlimited DVR at no extra cost",
      ],
      cons: [
        "$99.99 a month with ads",
        "Two screens at once without an add-on",
        "No AMC, NBA TV or NFL Sunday Ticket",
      ],
      bestFor: "Homes that want Disney+ and Hulu with their live TV",
    },
  ],
  keyDifferences: [
    { label: "Monthly price", entityAValue: "$89.99", entityBValue: "$99.99 with ads", winner: "tie" },
    { label: "Streaming apps included", entityAValue: "ESPN Unlimited", entityBValue: "Disney+, Hulu, ESPN Select", winner: "tie" },
    { label: "Screens at once", entityAValue: "3", entityBValue: "2", winner: "tie" },
    { label: "Channels the other lacks", entityAValue: "AMC, BBC America, NBA TV", entityBValue: "A&E, HISTORY, Lifetime", winner: "tie" },
    { label: "Smaller plans", entityAValue: "Genre plans from $54.99", entityBValue: "Español plan, $29.99", winner: "tie" },
  ],
  attributes: [
    textAttr("price", "Main plan", "Price", YT, HULU, "$89.99 a month", "$99.99 a month"),
    textAttr("offer", "New customer offer", "Price", YT, HULU, "$74.99 for 4 months, ends February 28, 2027", "None listed"),
    textAttr("trial", "Free trial", "Price", YT, HULU, "5 days", "3 days"),
    textAttr("channels", "Live channels", "Channels", YT, HULU, "100+", "100+"),
    textAttr("apps", "Streaming apps included", "Channels", YT, HULU, "ESPN Unlimited", "Disney+, Hulu, ESPN Select"),
    textAttr("ticket", "NFL Sunday Ticket", "Channels", YT, HULU, "Paid add-on", "Not offered"),
    textAttr("dvr", "Cloud DVR", "Features", YT, HULU, "Unlimited, kept 9 months", "Unlimited, kept up to 9 months"),
    textAttr("screens", "Screens at once", "Features", YT, HULU, "3", "2"),
    textAttr("people", "Accounts or profiles", "Features", YT, HULU, "6 accounts", "7 profiles"),
    textAttr("multiview", "Multiview", "Features", YT, HULU, "Up to 4 streams", "No"),
  ],
  faqs: [
    {
      question: "Is YouTube TV or Hulu + Live TV better?",
      answer:
        "YouTube TV is better if you only want live TV: it costs $10 a month less and allows three screens at once. Hulu + Live TV is the better deal if you also want Disney+, Hulu and ESPN Select, which are included in its $99.99 price.",
    },
    {
      question: "How much is YouTube TV in 2027?",
      answer:
        "The main plan is $89.99 a month. New members have paid that since December 3, 2026, and existing members pay it on bills dated January 6, 2027 or later. It was $82.99 before.",
    },
    {
      question: "Does Hulu + Live TV include Disney+?",
      answer:
        "Yes. The $99.99 plan includes Disney+, Hulu and ESPN Select with ads. The $109.99 plan removes ads from Hulu and Disney+ shows and movies, but live channels still have ads.",
    },
    {
      question: "Which channels does YouTube TV not have?",
      answer:
        "YouTube TV's December 2026 channel list leaves out A&E, HISTORY and Lifetime, which Hulu + Live TV has. Hulu + Live TV leaves out AMC and NBA TV, which YouTube TV has.",
    },
    {
      question: "Do both have unlimited DVR?",
      answer:
        "Yes. Both include unlimited cloud recording at no extra cost and keep recordings for up to nine months.",
    },
    {
      question: "Can I pay less for YouTube TV?",
      answer:
        "Yes, with a smaller plan. Entertainment is $54.99 a month, News + Entertainment is $62.99 and Sports is $64.99, all with local channels. Those prices didn't go up in December 2026.",
    },
  ],
  relatedComparisons: [
    { slug: "disney-plus-vs-hulu", title: "Disney+ vs Hulu", category: "entertainment" },
    { slug: "hulu-vs-peacock", title: "Hulu vs Peacock", category: "entertainment" },
    { slug: "apple-tv-plus-vs-disney-plus", title: "Apple TV vs Disney+", category: "entertainment" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "YouTube TV for live channels at $89.99 and three screens; Hulu + Live TV for Disney+, Hulu and ESPN Select in one $99.99 price.",
    keyFact: "YouTube TV: $89.99 a month, 3 screens. Hulu + Live TV: $99.99 a month, 2 screens, with Disney+, Hulu and ESPN Select.",
  },
  citationStats: {
    sourceCount: 7,
    dataPointCount: 36,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-25",
    sources: [
      { name: "YouTube TV: plans, prices and channels", url: YT_PLANS },
      { name: "YouTube TV Help: December 2026 price change", url: YT_PRICE },
      { name: "YouTube TV: what's included", url: YT_WELCOME },
      { name: "YouTube TV: compared with Hulu + Live TV", url: YT_VS },
      { name: "Disney+: Hulu + Live TV plans", url: HULU_PLANS },
      { name: "Hulu: Live TV channels and add-ons", url: HULU_LIVE },
      { name: "Disney+ Help Center: prices and bundles", url: DISNEY_PRICE },
    ],
  },
  resources: [
    { type: "external", label: "YouTube TV: plans, prices and channels", url: YT_PLANS, description: "$89.99 main plan, $74.99 new customer offer, genre plans and the full channel list, December 2026." },
    { type: "external", label: "YouTube TV Help: December 2026 price change", url: YT_PRICE, description: "New members from December 3, 2026; existing members from January 6, 2027." },
    { type: "external", label: "YouTube TV: what's included", url: YT_WELCOME, description: "Unlimited DVR kept 9 months, 6 accounts, 3 streams, 4K Plus at $9.99." },
    { type: "external", label: "YouTube TV: compared with Hulu + Live TV", url: YT_VS, description: "Google's own comparison: multiview and NFL Sunday Ticket." },
    { type: "external", label: "Disney+: Hulu + Live TV plans", url: HULU_PLANS, description: "$99.99 and $109.99 plans, 3-day trial, two screens, unlimited DVR, December 2026." },
    { type: "external", label: "Hulu: Live TV channels and add-ons", url: HULU_LIVE, description: "Channel list and the Unlimited Screens add-on." },
    { type: "external", label: "Disney+ Help Center: prices and bundles", url: DISNEY_PRICE, description: "Disney+, Hulu and ESPN Select bundle with ads, $21.99 a month; live TV only, $98.99." },
  ],
  metaTitle: "YouTube TV vs Hulu + Live TV: Price & Channels",
});

BUILT.metadata.metaDescription =
  "YouTube TV is $89.99 a month and Hulu + Live TV is $99.99 with Disney+, Hulu and ESPN Select. Compare channels, DVR, screens and the January 2027 price rise.";

export const YOUTUBE_TV_VS_HULU_LIVE: EditorialComparison = BUILT;
