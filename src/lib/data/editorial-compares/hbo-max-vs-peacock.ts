import { P, streamingCompare } from "./streaming-shared";

/**
 * HBO Max vs Peacock, refresh on 26 December 2026. Replaces the DB row, which had HBO Max at
 * $9.99/$20.99 and Peacock at $5.99/$11.99.
 * Publish date: the day the page went public (December 8, 2026), not the day its draft was made.
 */
export const HBO_MAX_VS_PEACOCK = streamingCompare({
  slug: "hbo-max-vs-peacock",
  title: "HBO Max vs Peacock",
  metaTitle: "HBO Max vs Peacock: Price, Shows and Sports",
  metaDescription:
    "HBO Max starts at $10.99 a month and Peacock Premium is $12.99 with the NFL and NBA. Compare plans, originals, live sports, 4K, downloads and screens.",
  publishedAt: "2026-12-08T20:16:11.759Z",
  shortAnswer: `Pick HBO Max for drama and films: it starts at ${P.hboAds} a month with ads and has the HBO library. Pick Peacock for live sports and NBC shows: Premium is ${P.peacockPremium} a month with ads and includes Sunday night NFL games and the NBA. HBO Max has live sports too, but only from its ${P.hboStandard} Standard plan. U.S. prices as of December 2026.`,
  verdict:
    "HBO Max is the better fit for drama and film fans. Peacock Premium is the better fit for sports, because its $12.99 plan with ads includes them, while HBO Max keeps live sports for plans from $18.49.",
  winnerReason: "HBO Max for HBO dramas and Warner Bros. films; Peacock Premium for the NFL, NBA and NBC shows.",
  keyFact: "HBO Max: $10.99 with ads, sports from $18.49. Peacock Premium: $12.99 with ads, sports included.",
  a: {
    slug: "hbo-max",
    name: "HBO Max",
    shortDesc: "HBO series and Warner Bros. films, from $10.99 a month.",
    pros: ["HBO dramas and Warner Bros. films", "Starts at $10.99 a month", "4K on Premium"],
    cons: ["No live sports on the plan with ads", "Two devices at once below Premium", "$22.99 a month for 4K"],
    bestFor: "Drama and film fans",
  },
  b: {
    slug: "peacock",
    name: "Peacock",
    shortDesc: "NBC and Bravo shows, originals and live sports, from $8.99 a month.",
    pros: ["NFL, NBA and Premier League from $12.99", "Three devices at once", "Select plan at $8.99"],
    cons: ["No sports, movies or originals on Select", "Smaller drama library", "Downloads need Premium Plus"],
    bestFor: "Live sports without a live TV plan",
  },
  differences: [
    ["Main plan with ads", "$10.99 a month", "$12.99 a month"],
    ["Without most ads", "$18.49 a month", "$19.99 a month"],
    ["Live sports from", "$18.49 a month, Standard", "$12.99 a month, Premium"],
    ["Best known for", "HBO dramas, Warner Bros. films", "NBC, Bravo, live sports"],
    ["Devices at once", "2, or 4 on Premium", "3"],
  ],
  rows: [
    ["price-ads", "Main plan with ads", "Price", "$10.99 a month", "$12.99 a month"],
    ["price-premium", "Without most ads", "Price", "$18.49 a month", "$19.99 a month"],
    ["top", "Top plan", "Price", "$22.99 a month, 4K", "$19.99 a month"],
    ["yearly", "Yearly plan with ads", "Price", "$109.99", "$129.99"],
    ["bundle", "Best bundle", "Price", "$21.99 a month with Disney+ and Hulu", "$17.99 a month with Apple TV"],
    ["library", "Best known for", "Content", "The White Lotus, The Last of Us, HBO classics", "The Office, The Traitors, NBC and Bravo"],
    ["sports", "Live sports", "Content", "NHL, MLB, March Madness, on Standard and up", "NFL, NBA, Premier League, Big Ten"],
    ["screens", "Devices at once", "Features", "2, or 4 on Premium", "3"],
    ["downloads", "Downloads", "Features", "30 on Standard, 100 on Premium", "Premium Plus"],
  ],
  analysis: `
Key takeaways

- With ads, HBO Max is $2 a month less than Peacock Premium.
- For live sports, Peacock is $5.50 a month less.
- HBO Max is part of a bundle with Disney+ and Hulu at $21.99 a month.
- Neither has a free plan in its price list.

## What each one costs

| | HBO Max | Peacock |
| --- | --- | --- |
| Cheapest plan | $10.99, Basic with Ads | $8.99, Select |
| Main plan with ads | $10.99 | $12.99, Premium |
| Without most ads | $18.49, Standard | $19.99, Premium Plus |
| 4K plan | $22.99, Premium | n/a |
| Yearly, with ads | $109.99 | $129.99 |

*Table: U.S. prices before tax, monthly unless marked yearly, December 2026.*

Both, each with ads, come to $23.98 a month. Peacock's Select plan leaves out sports, movies and originals, so compare Premium.

## What you can watch

- **HBO Max:** HBO series such as The White Lotus, The Last of Us and The Sopranos, plus Warner Bros. films.
- **Peacock:** NBC and Bravo shows, The Office, Universal films, and originals such as The Paper and The Traitors.

## Live sports

| | HBO Max | Peacock Premium |
| --- | --- | --- |
| Plan you need | Standard, $18.49 | Premium, $12.99 |
| NFL | No | Every NBC game |
| NBA | No | About 100 games |
| Hockey and baseball | NHL and MLB | One MLB game a day |
| Soccer | U.S. Soccer | Premier League |
| College | March Madness, some football | Big Ten, Notre Dame |

*Table: 2026-27 season line-ups. Some games are blacked out in some areas.*

## Who should pick which

- **Pick HBO Max with ads if** you want HBO's series for the lowest price.
- **Pick Peacock Premium if** you want football or basketball.
- **Pick the Disney+, Hulu and HBO Max bundle if** you'd use two of the three. It's $21.99 a month with ads.

See also [HBO Max vs Netflix](/compare/hbo-max-vs-netflix) and [Hulu vs Peacock](/compare/hulu-vs-peacock).`,
  faqs: [
    {
      question: "Is HBO Max or Peacock cheaper?",
      answer:
        "HBO Max with ads is $10.99 a month, and Peacock Premium with ads is $12.99. Peacock's $8.99 Select plan costs less, but it has no sports, movies or originals.",
    },
    {
      question: "Which has better live sports, HBO Max or Peacock?",
      answer:
        "Peacock for most fans. Its $12.99 plan has NBC's NFL games, about 100 NBA games and the Premier League. HBO Max has NHL, MLB and March Madness, from $18.49 a month.",
    },
    {
      question: "Which has better original shows?",
      answer:
        "HBO Max has the deeper drama library, with series such as The White Lotus and The Last of Us. Peacock's best-known originals are The Traitors and The Paper.",
    },
    {
      question: "Is there a free plan?",
      answer:
        "Neither price list has one. The lowest prices are $8.99 a month for Peacock Select and $10.99 for HBO Max with ads.",
    },
    {
      question: "How many people can watch at once?",
      answer:
        "Peacock allows three devices at once. HBO Max allows two, or four on the $22.99 Premium plan.",
    },
  ],
  related: [
    { slug: "hbo-max-vs-netflix", title: "HBO Max vs Netflix" },
    { slug: "hulu-vs-peacock", title: "Hulu vs Peacock" },
    { slug: "hbo-max-vs-hulu", title: "Hulu vs HBO Max" },
    { slug: "paramount-vs-peacock", title: "Paramount+ vs Peacock" },
  ],
  sources: ["hboPlans", "hboInfo", "disneyHboBundle", "peacockPrice", "peacockPlans", "peacockStreams", "peacockSports", "peacockNba", "appleTv"],
  dataPoints: 34,
});
