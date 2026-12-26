import { P, streamingCompare } from "./streaming-shared";

/**
 * HBO Max vs Netflix, refresh on 26 December 2026. Replaces the DB row, which had HBO Max at
 * $5.99 to $19.99 and Netflix at $6.99 to $22.99. Publish date kept from the live page's metadata.
 */
export const HBO_MAX_VS_NETFLIX = streamingCompare({
  slug: "hbo-max-vs-netflix",
  title: "HBO Max vs Netflix",
  metaTitle: "HBO Max vs Netflix: Price, Shows and Plans",
  metaDescription:
    "Netflix is $8.99 a month with ads and HBO Max is $10.99. Without ads it's $19.99 against $18.49. Compare shows, films, live events, 4K and screens.",
  publishedAt: "2026-03-31T22:51:14.131Z",
  shortAnswer: `Pick Netflix if you want one service for everyone at home: it has the wider mix of shows and costs ${P.netflixAds} a month with ads. Pick HBO Max if you care most about drama and films, at ${P.hboAds} with ads. Without ads the order flips: HBO Max is ${P.hboStandard} and Netflix is ${P.netflixStandard}. For 4K, HBO Max is ${P.hboPremium} and Netflix is ${P.netflixPremium}. U.S. prices as of December 2026.`,
  verdict:
    "Netflix is the better single service for a mixed household, and the cheaper one with ads. HBO Max is the better pick for drama and Warner Bros. films, and it costs less than Netflix without ads or in 4K.",
  winnerReason: "Netflix for variety and the lowest price with ads; HBO Max for drama, films and cheaper ad-free plans.",
  keyFact: "With ads: Netflix $8.99, HBO Max $10.99. Without ads: HBO Max $18.49, Netflix $19.99.",
  a: {
    slug: "hbo-max",
    name: "HBO Max",
    shortDesc: "HBO series and Warner Bros. films, from $10.99 a month.",
    pros: ["HBO dramas and Warner Bros. films", "Cheaper than Netflix without ads and in 4K", "Yearly plans save 16%"],
    cons: ["$2 more than Netflix with ads", "Live sports need the $18.49 plan", "Narrower mix of shows"],
    bestFor: "Drama and film fans",
  },
  b: {
    slug: "netflix",
    name: "Netflix",
    shortDesc: "The widest mix of original series, films and live events, from $8.99 a month.",
    pros: ["$8.99 a month with ads", "Wide mix of originals from many countries", "Live events on every plan"],
    cons: ["$26.99 a month for 4K", "No yearly plan listed", "Extra member costs $7.99 or more"],
    bestFor: "One service for a mixed household",
  },
  differences: [
    ["Price with ads", "$10.99 a month", "$8.99 a month"],
    ["Price without ads", "$18.49 a month", "$19.99 a month"],
    ["4K plan", "$22.99 a month", "$26.99 a month"],
    ["Best known for", "HBO dramas, Warner Bros. films", "Originals in every genre"],
    ["Live events", "NHL, MLB, March Madness from $18.49", "WWE Raw, five NFL games, on every plan"],
  ],
  rows: [
    ["price-ads", "With ads", "Price", "$10.99 a month", "$8.99 a month"],
    ["price-standard", "Without ads", "Price", "$18.49 a month", "$19.99 a month"],
    ["price-4k", "4K plan", "Price", "$22.99 a month", "$26.99 a month"],
    ["yearly", "Yearly plan with ads", "Price", "$109.99", "Not listed"],
    ["bundle", "Best bundle", "Price", "$21.99 a month with Disney+ and Hulu", "None listed"],
    ["library", "Best known for", "Content", "The White Lotus, The Last of Us, HBO classics", "Stranger Things, Squid Game, Bridgerton"],
    ["live", "Live events", "Content", "NHL, MLB, March Madness, on Standard and up", "WWE Raw, five NFL games, MLB events"],
    ["screens", "Devices at once", "Features", "2, or 4 on Premium", "2, or 4 on Premium"],
    ["downloads", "Downloads", "Features", "Standard and Premium", "Every plan"],
  ],
  analysis: `
Key takeaways

- With ads, Netflix is $2 a month less.
- Without ads, HBO Max is $1.50 less. In 4K, it's $4 less.
- HBO Max is part of a $21.99 bundle with Disney+ and Hulu. Bought separately, the three come to $35.97.
- Both allow two devices at once, or four on the top plan.

## What each one costs

| | HBO Max | Netflix |
| --- | --- | --- |
| With ads | $10.99 | $8.99 |
| Without ads | $18.49 | $19.99 |
| 4K, four devices | $22.99 | $26.99 |
| Yearly, with ads | $109.99 | n/a |

*Table: U.S. prices before tax, monthly unless marked yearly, December 2026.*

Both, each with ads, come to $19.98 a month, one cent less than Netflix alone without ads.

## What you can watch

- **HBO Max:** The White Lotus, The Last of Us, The Sopranos and other HBO series, plus Warner Bros. films.
- **Netflix:** originals such as Stranger Things, Squid Game and Bridgerton, with reality, comedy, anime, documentaries and shows from many countries.

HBO Max has fewer shows, and drama is its strength. Netflix is easier to share between people with different tastes.

## Live sports and events

Netflix includes live events on every plan. That means WWE Raw on Mondays, five NFL games in the 2026 season and three baseball events a year.

HBO Max has more regular sport, with NHL, MLB, NASCAR and March Madness games, but only on Standard and Premium.

## Who should pick which

- **Pick Netflix with ads if** you want the lowest price and something for everyone.
- **Pick HBO Max Standard if** you hate ads. It's cheaper than Netflix's plan without ads.
- **Pick the Disney+, Hulu and HBO Max bundle if** you'd use two of the three.

See also [Disney+ vs Netflix](/compare/disney-vs-netflix) and [Disney+ vs HBO Max](/compare/disney-vs-hbo-max).`,
  faqs: [
    {
      question: "Is HBO Max or Netflix cheaper?",
      answer:
        "With ads, Netflix is cheaper: $8.99 a month against $10.99. Without ads, HBO Max is cheaper: $18.49 against $19.99. HBO Max also costs less in 4K.",
    },
    {
      question: "Is HBO Max the same as Max?",
      answer:
        "Yes. The service was called Max from 2023 to July 2025, when it went back to the name HBO Max.",
    },
    {
      question: "Which is better for movies, Netflix or HBO Max?",
      answer:
        "HBO Max is stronger for films that were in theaters, because it carries Warner Bros. releases. Netflix has more films made for streaming.",
    },
    {
      question: "Which has better TV shows?",
      answer:
        "HBO Max for drama, with series such as The White Lotus and The Last of Us. Netflix for variety, with originals in almost every genre and language.",
    },
    {
      question: "Can I bundle HBO Max and Netflix?",
      answer:
        "Neither one lists a bundle with the other. HBO Max is sold with Disney+ and Hulu for $21.99 a month with ads, or $34.99 without.",
    },
    {
      question: "How many people can watch at once?",
      answer:
        "Two devices on most plans of both services. The top plans, $22.99 on HBO Max and $26.99 on Netflix, allow four.",
    },
  ],
  related: [
    { slug: "disney-vs-netflix", title: "Disney+ vs Netflix" },
    { slug: "disney-vs-hbo-max", title: "Disney+ vs HBO Max" },
    { slug: "hbo-max-vs-hulu", title: "Hulu vs HBO Max" },
    { slug: "hbo-max-vs-peacock", title: "HBO Max vs Peacock" },
  ],
  sources: ["hboPlans", "hboInfo", "hboName", "disneyHboBundle", "disneyPrice", "huluPrice", "netflixPlans", "netflixLive", "netflixNfl", "netflixMlb"],
  dataPoints: 32,
});
