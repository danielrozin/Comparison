import { P, streamingCompare } from "./streaming-shared";

/**
 * HBO Max vs Paramount+, new page, 31 December 2026 (daily build).
 * Why now: Skydance completed its merger of Paramount and Warner Bros. Discovery on October 6,
 * 2026, and its November 9 shareholder letter plans a bundle of both services in early 2027.
 * No price or date for the bundle yet (Paramount+'s own update, November 19, 2026).
 * Demand: not measured (no Semrush units left in December 2026).
 * Sources, read 30-31 December 2026:
 * - help.hbomax.com plans page and hbomax.com/information: Basic with Ads $10.99 or $109.99 a year,
 *   Standard $18.49 or $184.99, Premium $22.99 or $229.99; 2 devices at once, 4 on Premium (2 for
 *   sports); 30 downloads on Standard, 100 on Premium; 4K on Premium; live sports on Standard and
 *   Premium, 1,700+ live games and matches.
 * - hbomax.com/student: Basic with Ads $5.49 a month for verified U.S. college students, up to 12 months.
 * - help.hbomax.com free trials: most providers don't offer one.
 * - paramountplus.com and its November 2026 update: Essential $8.99, Premium $13.99; merger date;
 *   bundle not priced or dated. Student discount 50%.
 * - paramountplus.com CBS guide: live CBS station on Premium only; NFL on CBS on both plans.
 * - Skydance Q3 2026 shareholder letter, November 9, 2026: bundle planned for early 2027.
 * - Paramount+ yearly prices ($89.99 and $139.99) are from TechRadar: Paramount+'s own plan list
 *   gives monthly prices only.
 * winnerName null. No affiliate links.
 */
export const HBO_MAX_VS_PARAMOUNT_PLUS = streamingCompare({
  slug: "hbo-max-vs-paramount-plus",
  title: "HBO Max vs Paramount+",
  metaTitle: "HBO Max vs Paramount+: Price, Shows, Bundle",
  metaDescription:
    "Paramount+ starts at $8.99 a month with NFL on CBS; HBO Max starts at $10.99 with HBO series and live sports. A bundle of both is planned for early 2027.",
  publishedAt: "2026-12-31T00:00:00Z",
  updatedAt: "2026-12-31T00:00:00Z",
  shortAnswer: `Keep HBO Max if you watch HBO series and Warner Bros. films, or want 4K: plans run ${P.hboAds} to ${P.hboPremium} a month. Keep Paramount+ if price and NFL on CBS matter more: Essential is ${P.paramountEssential} a month. The same company now owns both and plans a bundle of the two in early 2027, with no price announced yet. U.S. prices as of December 2026.`,
  verdict:
    "Paramount+ is the cheaper service, by $2 a month with ads and $4.50 without, and every plan streams the NFL games on CBS in your area. HBO Max costs more but has HBO's series, Warner Bros. films, 4K on Premium and live sports on its Standard and Premium plans. If you want both, waiting for the bundle promised for early 2027 may cost less than $19.98 a month for two plans with ads.",
  winnerReason: "Paramount+ for the lower price and NFL on CBS; HBO Max for HBO series, Warner Bros. films and 4K.",
  keyFact: "HBO Max from $10.99 a month; Paramount+ from $8.99. A bundle of both is planned for early 2027, price not yet announced.",
  a: {
    slug: "hbo-max",
    name: "HBO Max",
    shortDesc: "HBO series, Warner Bros. films and live sports, from $10.99 a month.",
    pros: ["HBO series and Warner Bros. films", "4K with Dolby Vision on Premium", "Live sports on Standard and Premium", "Student plan at $5.49 a month"],
    cons: ["Costs more on every plan", "Two devices at once below Premium", "Most providers don't offer a free trial"],
    bestFor: "People who watch HBO series or want 4K",
  },
  b: {
    slug: "paramount-plus",
    name: "Paramount+",
    shortDesc: "CBS shows, Paramount films, Showtime and live sports, from $8.99 a month.",
    pros: ["Starts at $8.99 a month", "NFL on CBS on both plans", "Three devices at once", "Half price for students"],
    cons: ["All Showtime originals need Premium", "Your live CBS station needs Premium", "Fewer prestige series than HBO"],
    bestFor: "CBS viewers and NFL fans on a budget",
  },
  differences: [
    ["Price with ads", "$10.99 a month", "$8.99 a month"],
    ["Without ads", "$18.49 a month", "$13.99 a month"],
    ["Live sports", "Standard and Premium plans", "NFL on CBS, both plans"],
    ["Devices at once", "2, or 4 on Premium", "3"],
    ["4K", "Premium, $22.99", "Select titles"],
  ],
  rows: [
    ["price-ads", "With ads", "Price", "$10.99 a month, Basic with Ads", "$8.99 a month, Essential"],
    ["price-no-ads", "Without ads", "Price", "$18.49 a month, Standard", "$13.99 a month, Premium"],
    ["price-top", "Top plan", "Price", "$22.99 a month, Premium", "$13.99 a month, Premium"],
    ["yearly", "Yearly, cheapest plan", "Price", "$109.99", "$89.99"],
    ["students", "Student price", "Price", "$5.49 a month, Basic with Ads", "50% off"],
    ["originals", "Best known for", "Content", "HBO series, Warner Bros. films, DC", "Star Trek, Showtime, CBS shows"],
    ["sports", "Live sports", "Content", "1,700+ games and matches on Standard and Premium", "NFL on CBS on both plans"],
    ["screens", "Devices at once", "Features", "2, or 4 on Premium", "3"],
    ["downloads", "Downloads", "Features", "30 on Standard, 100 on Premium", "Premium plan"],
  ],
  analysis: `
Key takeaways

- Paramount+ is $2 a month less with ads and $4.50 less without.
- HBO Max's live sports come with Standard and Premium; Paramount+ streams NFL on CBS on both plans.
- HBO Max Premium has 4K and four devices at once for $22.99.
- Skydance, which now owns both, plans to sell them as a bundle in early 2027. No price or date yet.

## What each one costs

| | HBO Max | Paramount+ |
| --- | --- | --- |
| With ads | $10.99, Basic with Ads | $8.99, Essential |
| Without ads | $18.49, Standard | $13.99, Premium |
| 4K plan | $22.99, Premium | Premium, select titles |
| Yearly, with ads | $109.99 | $89.99 |
| Yearly, no ads | $184.99 | $139.99 |
| Students | $5.49 a month with ads | 50% off |

*Table: U.S. prices before tax, monthly unless marked yearly, December 2026. Paramount+ yearly prices as reported by TechRadar; its own plan list gives monthly prices.*

Both with ads come to $19.98 a month today. Both without ads come to $32.48.

## The bundle coming in 2027

Skydance completed its merger of Paramount and Warner Bros. Discovery on October 6, 2026. In its November 9 letter to shareholders it said it plans to offer HBO Max and Paramount+ in a single bundle in early 2027, at "an even greater value" than buying each. Paramount+'s own update on November 19 says the launch date, price and details haven't been announced. If you'd pay for both, it may be worth waiting to see the bundle price before you start a yearly plan.

## What you can watch

- **HBO Max:** HBO series such as The White Lotus and House of the Dragon, Warner Bros. films, DC and Discovery shows, and the new Harry Potter series.
- **Paramount+:** CBS shows the next day, Star Trek, Paramount films and Showtime originals. Essential has only some Showtime series, and Premium has them all.

## Live sports

HBO Max includes live sports on its Standard and Premium plans, more than 1,700 games and matches a year including NHL, MLB and NASCAR, with some blackouts. Premium allows only two devices at once for sports.

Paramount+ streams the NFL on CBS games in your local market on both plans. Premium adds your live local CBS station.

## Who should pick which

- **Pick Paramount+ Essential if** you want football on CBS for the lowest price.
- **Pick HBO Max Standard if** you watch HBO series and want live sports without ads.
- **Pick HBO Max Premium if** you have a 4K TV or need four screens.
- **Thinking of both?** Start monthly, not yearly, until the bundle price is out.

See also [HBO Max vs Peacock](/compare/hbo-max-vs-peacock) and [Hulu vs Paramount+](/compare/hulu-vs-paramount-plus), and what we know about [the HBO Max and Paramount+ bundle](/blog/hbo-max-paramount-plus-bundle).`,
  faqs: [
    {
      question: "Is HBO Max or Paramount+ cheaper?",
      answer:
        "Paramount+. It's $8.99 a month with ads against $10.99 for HBO Max, and $13.99 without ads against $18.49.",
    },
    {
      question: "Will HBO Max and Paramount+ be bundled?",
      answer:
        "Yes. Skydance, which owns both since October 6, 2026, plans a bundle of the two in early 2027. It hasn't announced a price or date.",
    },
    {
      question: "Are HBO Max and Paramount+ merging?",
      answer:
        "Their owners have merged. The first step Skydance has named is a bundle of both services in early 2027, and it plans to share more about its streaming roadmap in the coming months.",
    },
    {
      question: "Which has live sports?",
      answer:
        "Both. HBO Max includes live sports on Standard and Premium. Paramount+ streams the NFL on CBS games in your area on both plans, and Premium adds your live CBS station.",
    },
    {
      question: "Which has 4K?",
      answer:
        "HBO Max Premium, at $22.99 a month, has 4K with Dolby Vision and Dolby Atmos on select titles. Paramount+ offers 4K on select titles on Premium.",
    },
    {
      question: "Do HBO Max or Paramount+ have student discounts?",
      answer:
        "Yes. HBO Max Basic with Ads is $5.49 a month for verified U.S. college students for up to 12 months. Paramount+ offers students 50% off.",
    },
  ],
  related: [
    { slug: "hbo-max-vs-peacock", title: "HBO Max vs Peacock" },
    { slug: "hulu-vs-paramount-plus", title: "Hulu vs Paramount+" },
    { slug: "hbo-max-vs-netflix", title: "HBO Max vs Netflix" },
  ],
  sources: ["hboPlans", "hboInfo", "hboStudent", "hboTrial", "paramountHome", "paramountCbs", "paramountMerger", "skydanceLetter", "paramountYearly"],
  dataPoints: 34,
});
