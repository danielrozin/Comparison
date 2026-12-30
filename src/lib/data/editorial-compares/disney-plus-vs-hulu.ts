import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Disney+ vs Hulu, refresh of the live page on 26 December 2026 (trending build 1, follow-up).
 * The repo copy replaces the DB row, which had no sources and old prices that contradicted each
 * other: Disney+ $7.99/$13.99, Hulu $7.99 to $19.99, bundle $14.99 to $16.99, Live TV $82.99.
 * Original publish date kept from the live page's metadata; only updatedAt moves.
 * Sources, read 26 December 2026 (US prices before tax):
 * - help.hulu.com "How much does Hulu cost": every Hulu and bundle price, extra member prices.
 *   In force for new subscribers from September 23, 2026.
 * - help.disneyplus.com price article: Disney+ $12.49 and $21.49, or $214.99 a year.
 * - help.disneyplus.com (en-US) concurrent streams: 4 devices on Disney+, Hulu titles on 2.
 * - help.hulu.com "How many streams": 2 screens on Hulu.
 * - help.disneyplus.com (en-US) downloads: Premium plans only.
 * - help.hulu.com "Is Hulu going away" (December 1, 2026): not shutting down.
 * - disneyplus.com "How to watch Hulu on Disney+": Hulu sign-in works in the Disney+ app.
 * - hulu.com bundle page: most new episodes the day after they air.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-03-27T15:07:25.837Z";
const UPDATED = "2026-12-26T00:00:00Z";

const DISNEY = "disney-plus";
const HULU = "hulu";

const HULU_PRICE = "https://help.hulu.com/article/hulu-how-much-does-hulu-cost";
const DISNEY_PRICE = "https://help.disneyplus.com/article/disneyplus-price";
const DISNEY_STREAMS = "https://help.disneyplus.com/en-US/article/disneyplus-concurrent-streams";
const HULU_STREAMS = "https://help.hulu.com/article/hulu-streams";
const DISNEY_DOWNLOADS = "https://help.disneyplus.com/en-US/article/disneyplus-downloads";
const HULU_FUTURE = "https://help.hulu.com/article/hulu-is-hulu-going-away";
const HULU_ON_DISNEY = "https://www.disneyplus.com/explore/articles/how-to-watch-hulu-on-disney-plus";
const HULU_BUNDLE = "https://www.hulu.com/disney-hulu-espn-select-bundle";

const SHORT_ANSWER =
  "Get both: Disney+ and Hulu cost $12.49 a month each with ads, but the bundle of the two is $12.99, only 50 cents more than either one. If you want just one, pick Disney+ for Disney, Pixar, Marvel and Star Wars and four screens at once, or Hulu for current TV shows the day after they air, FX series and grown-up originals. Without ads, each is $21.49 and the bundle is $21.99. U.S. prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- The bundle saves $11.99 a month against paying for both with ads, and $20.99 without ads.
- Both services cost the same alone, so price can't decide it. What you watch does.
- Disney+ plays on four devices at once. Hulu plays on two.
- Hulu isn't shutting down. Its shows are moving into the Disney+ app, and the Hulu app still works.

## What each one costs

| Plan | With ads | Without ads |
| --- | --- | --- |
| Disney+ alone | $12.49 | $21.49 |
| Hulu alone | $12.49 | $21.49 |
| Disney+ and Hulu | $12.99 | $21.99 |
| Disney+, Hulu and ESPN Select | $21.99 | $32.99 |
| Disney+, Hulu and HBO Max | $21.99 | $34.99 |
| Disney+, Hulu and ESPN Unlimited | $35.99 | $44.99 |

*Table: U.S. monthly prices before tax, December 2026. ESPN keeps its ads on every plan.*

Prices went up on September 23, 2026 for new customers, and on bills from October 21, 2026 for people who already subscribed. Paying by the year is cheaper on some plans: Hulu with ads is $124.99 a year and Disney+ Premium is $214.99 a year.

## What you can watch

- **Disney+:** Disney and Pixar films, Marvel, Star Wars and National Geographic. It suits homes with children.
- **Hulu:** current TV, FX shows such as Alien: Earth, and originals such as Paradise and Tell Me Lies. Most new episodes of current shows arrive the day after they air on TV.

Disney+ on its own includes a small, changing selection of Hulu titles. The full Hulu library needs a Hulu plan or a bundle.

## Is Hulu becoming part of Disney+?

Partly. Disney said on December 1, 2026 that Hulu is not shutting down and that Hulu subscriptions stay on sale. What changes is where you watch: Hulu subscribers can sign in to the Disney+ app and play Hulu shows there, at no extra cost. Some Hulu titles still play only in the Hulu app.

You don't need to do anything if you have Hulu today.

## Screens and downloads

| | Disney+ | Hulu |
| --- | --- | --- |
| Devices at once | 4 | 2 |
| Downloads | Premium plans only | Premium plans only |
| Add someone outside your home | Extra member fee | Extra member fee |

*Table: features of the standard plans, December 2026.*

On either service alone, an extra member costs $6.99 a month with ads or $9.99 without. On the Disney+ and Hulu bundle it's $7.99 or $10.99.

## Who should pick which

- **Pick the bundle if** you'd watch even one Hulu show a month. It costs 50 cents more than one service.
- **Pick Disney+ alone if** you want a children's service and nothing else, or a yearly Premium plan.
- **Pick Hulu alone if** you want the $124.99 yearly plan, which works out at about $10.42 a month.

Want live channels and sports too? See [YouTube TV vs Hulu + Live TV](/compare/youtube-tv-vs-hulu-live) and [what live sports Hulu has](/blog/does-hulu-have-live-sports).`;

const BUILT = buildEditorialComparison({
  slug: "disney-plus-vs-hulu",
  title: "Disney+ vs Hulu",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "For most homes the bundle is the answer, because Disney+ and Hulu together cost 50 cents more a month than either one alone. If you want only one, Disney+ fits families and film fans, and Hulu fits people who follow current TV.\n\nU.S. prices as of December 2026.",
  category: "entertainment",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: DISNEY,
      slug: DISNEY,
      name: "Disney+",
      shortDesc: "Disney, Pixar, Marvel, Star Wars and National Geographic, from $12.49 a month.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "Disney, Pixar, Marvel and Star Wars in one place",
        "Four devices at once",
        "Only 50 cents more with Hulu added",
      ],
      cons: [
        "Little current network TV on its own",
        "Downloads need a Premium plan",
        "$21.49 a month without ads",
      ],
      bestFor: "Families and Marvel or Star Wars fans",
    },
    {
      id: HULU,
      slug: HULU,
      name: "Hulu",
      shortDesc: "Current TV shows, FX series and Hulu originals, from $12.49 a month.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "Most new episodes the day after they air",
        "FX series and Hulu originals",
        "Yearly plan with ads for $124.99",
      ],
      cons: [
        "Two devices at once",
        "Downloads need a Premium plan",
        "Live channels cost much more",
      ],
      bestFor: "People who follow current TV shows",
    },
  ],
  keyDifferences: [
    { label: "Price with ads", entityAValue: "$12.49 a month", entityBValue: "$12.49 a month", winner: "tie" },
    { label: "Price without ads", entityAValue: "$21.49 a month", entityBValue: "$21.49 a month", winner: "tie" },
    { label: "Best known for", entityAValue: "Disney, Pixar, Marvel, Star Wars", entityBValue: "Current TV, FX, Hulu originals", winner: "tie" },
    { label: "Devices at once", entityAValue: "4", entityBValue: "2", winner: "tie" },
    { label: "Yearly plan", entityAValue: "$214.99, Premium", entityBValue: "$124.99, with ads", winner: "tie" },
  ],
  attributes: [
    textAttr("price-ads", "With ads", "Price", DISNEY, HULU, "$12.49 a month", "$12.49 a month"),
    textAttr("price-premium", "Without ads", "Price", DISNEY, HULU, "$21.49 a month", "$21.49 a month"),
    textAttr("yearly", "Yearly plan", "Price", DISNEY, HULU, "$214.99, Premium", "$124.99, with ads"),
    textAttr("bundle", "Both together, with ads", "Price", DISNEY, HULU, "$12.99 a month", "$12.99 a month"),
    textAttr("extra", "Extra member", "Price", DISNEY, HULU, "$6.99 with ads, $9.99 without", "$6.99 with ads, $9.99 without"),
    textAttr("library", "Best known for", "Content", DISNEY, HULU, "Disney, Pixar, Marvel, Star Wars, National Geographic", "Current TV, FX, Hulu originals"),
    textAttr("nextday", "New TV episodes", "Content", DISNEY, HULU, "With a Hulu plan or bundle", "Most the day after they air"),
    textAttr("live", "Live channels", "Content", DISNEY, HULU, "With Hulu + Live TV, $99.99 a month", "With Hulu + Live TV, $99.99 a month"),
    textAttr("screens", "Devices at once", "Features", DISNEY, HULU, "4", "2"),
    textAttr("downloads", "Downloads", "Features", DISNEY, HULU, "Premium plans", "Premium plans"),
  ],
  faqs: [
    {
      question: "Is it cheaper to bundle Disney+ and Hulu?",
      answer:
        "Yes. The Disney+ and Hulu bundle is $12.99 a month with ads, against $24.98 for the two bought separately. Without ads it's $21.99, against $42.98.",
    },
    {
      question: "How much are Disney+ and Hulu in December 2026?",
      answer:
        "Each costs $12.49 a month with ads and $21.49 without ads in the U.S. Those prices started on September 23, 2026 for new customers.",
    },
    {
      question: "Is Hulu shutting down?",
      answer:
        "No. Disney said on December 1, 2026 that Hulu is not shutting down and that Hulu subscriptions will stay available. Hulu shows are also moving into the Disney+ app.",
    },
    {
      question: "Can I watch Hulu in the Disney+ app?",
      answer:
        "Yes, if you have a Hulu plan or a bundle. Sign in to Disney+ with the same MyDisney login. Some Hulu titles still play only in the Hulu app.",
    },
    {
      question: "How many people can watch at once?",
      answer:
        "Disney+ allows four devices at a time. Hulu allows two, and that includes Hulu titles played inside Disney+ on some bundles.",
    },
    {
      question: "Which is better for kids, Disney+ or Hulu?",
      answer:
        "Disney+ is the better fit for kids, with Disney and Pixar films in one place. Hulu leans toward current TV and shows for adults.",
    },
  ],
  relatedComparisons: [
    { slug: "hulu-vs-peacock", title: "Peacock vs Hulu", category: "entertainment" },
    { slug: "youtube-tv-vs-hulu-live", title: "YouTube TV vs Hulu + Live TV", category: "entertainment" },
    { slug: "apple-tv-plus-vs-disney-plus", title: "Apple TV vs Disney+", category: "entertainment" },
    { slug: "hbo-max-vs-hulu", title: "Hulu vs HBO Max", category: "entertainment" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Together they cost $12.99 a month with ads, 50 cents more than one. Alone, Disney+ for families and films, Hulu for current TV.",
    keyFact: "Disney+ or Hulu alone: $12.49 a month with ads. Both together: $12.99.",
  },
  citationStats: {
    sourceCount: 8,
    dataPointCount: 30,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-26",
    sources: [
      { name: "Hulu Help Center: what Hulu costs", url: HULU_PRICE },
      { name: "Disney+ Help Center: prices and bundles", url: DISNEY_PRICE },
      { name: "Disney+ Help Center: devices at once", url: DISNEY_STREAMS },
      { name: "Hulu Help Center: devices at once", url: HULU_STREAMS },
      { name: "Disney+ Help Center: downloads", url: DISNEY_DOWNLOADS },
      { name: "Hulu Help Center: is Hulu going away?", url: HULU_FUTURE },
      { name: "Disney+: how to watch Hulu on Disney+", url: HULU_ON_DISNEY },
      { name: "Hulu: Disney+, Hulu and ESPN bundles", url: HULU_BUNDLE },
    ],
  },
  resources: [
    { type: "external", label: "Hulu Help Center: what Hulu costs", url: HULU_PRICE, description: "Hulu alone, every Disney bundle, extra members and Live TV, prices from September 23, 2026." },
    { type: "external", label: "Disney+ Help Center: prices and bundles", url: DISNEY_PRICE, description: "Disney+ at $12.49 with ads and $21.49 or $214.99 a year for Premium." },
    { type: "external", label: "Disney+ Help Center: devices at once", url: DISNEY_STREAMS, description: "Four devices on Disney+ in the U.S." },
    { type: "external", label: "Hulu Help Center: devices at once", url: HULU_STREAMS, description: "Two screens on a standard Hulu plan." },
    { type: "external", label: "Disney+ Help Center: downloads", url: DISNEY_DOWNLOADS, description: "Which plans can download Disney+ and Hulu titles." },
    { type: "external", label: "Hulu Help Center: is Hulu going away?", url: HULU_FUTURE, description: "Disney's answer of December 1, 2026." },
    { type: "external", label: "Disney+: how to watch Hulu on Disney+", url: HULU_ON_DISNEY, description: "What each kind of subscriber can play in the Disney+ app." },
    { type: "external", label: "Hulu: Disney+, Hulu and ESPN bundles", url: HULU_BUNDLE, description: "New episodes the day after they air, and what ESPN Select includes." },
  ],
  metaTitle: "Disney+ vs Hulu: Price, Plans and the Bundle",
});

BUILT.metadata.metaDescription =
  "Disney+ and Hulu cost $12.49 a month each with ads, or $12.99 for both. Compare shows, screens and downloads, and see what happens to the Hulu app.";

export const DISNEY_PLUS_VS_HULU: EditorialComparison = BUILT;
