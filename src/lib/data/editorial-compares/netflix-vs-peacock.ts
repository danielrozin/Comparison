import { P, streamingCompare } from "./streaming-shared";

/**
 * Netflix vs Peacock, refresh on 26 December 2026. The DB row's table and FAQs were corrected in
 * November, but its analysis still gave $7.99 to $22.99 for Netflix and $7.99 for Peacock Premium,
 * cited reports with no link, and had stock-price rows. The slug is the live address and stays.
 * Publish date kept from the live page's metadata.
 */
export const NETFLIX_VS_PEACOCK = streamingCompare({
  slug: "netflix-vs-peacock-comparison-2026",
  title: "Netflix vs Peacock",
  metaTitle: "Netflix vs Peacock: Price, Shows and Sports",
  metaDescription:
    "Netflix and Peacock both start at $8.99 a month, but Peacock's sports need the $12.99 plan. Compare shows, NFL and NBA games, 4K and screens.",
  publishedAt: "2026-03-23T06:43:31.560Z",
  shortAnswer: `Pick Netflix for shows and films: it has the bigger library and costs ${P.netflixAds} a month with ads. Pick Peacock for live sports: Premium is ${P.peacockPremium} a month with ads and has Sunday night NFL games, about 100 NBA games and Premier League soccer. Without most ads they cost the same, ${P.netflixStandard}. Peacock's ${P.peacockSelect} Select plan has no sports. U.S. prices as of December 2026.`,
  verdict:
    "Netflix is the better main service for shows and films. Peacock Premium is the better buy for sports fans, and at $12.99 it can sit next to Netflix during a season. Both together, with ads, cost $21.98 a month.",
  winnerReason: "Netflix for the bigger library; Peacock Premium for the NFL, NBA and Premier League.",
  keyFact: "Netflix: $8.99 a month with ads. Peacock Premium: $12.99 with ads, live sports included.",
  a: {
    slug: "netflix",
    name: "Netflix",
    shortDesc: "The widest mix of original series, films and live events, from $8.99 a month.",
    pros: ["Much bigger library", "$8.99 a month with ads", "Downloads on every plan"],
    cons: ["Few live sports", "$26.99 a month for 4K", "Extra member costs $7.99 or more"],
    bestFor: "Shows and films for the whole home",
  },
  b: {
    slug: "peacock",
    name: "Peacock",
    shortDesc: "NBC and Bravo shows, originals and live sports, from $8.99 a month.",
    pros: ["NFL, NBA and Premier League from $12.99", "New NBC shows the next day", "Three devices at once"],
    cons: ["No sports, movies or originals on Select", "Smaller library", "Downloads need Premium Plus"],
    bestFor: "Live sports without a live TV plan",
  },
  differences: [
    ["Cheapest plan", "$8.99 a month, with ads", "$8.99 a month, Select"],
    ["Without most ads", "$19.99 a month", "$19.99 a month"],
    ["Best known for", "Originals in every genre", "NBC, Bravo, live sports"],
    ["Live sports", "Five NFL games, WWE Raw", "Every NBC NFL game, about 100 NBA games"],
    ["Devices at once", "2, or 4 on Premium", "3"],
  ],
  rows: [
    ["cheapest", "Cheapest plan", "Price", "$8.99 a month, with ads", "$8.99 a month, Select"],
    ["price-sports", "Plan with live sports", "Price", "$8.99, for a few events", "$12.99 a month, Premium"],
    ["price-premium", "Without most ads", "Price", "$19.99 a month", "$19.99 a month"],
    ["top", "4K plan", "Price", "$26.99 a month", "None"],
    ["yearly", "Yearly plan", "Price", "Not listed", "$129.99, Premium with ads"],
    ["library", "Best known for", "Content", "Stranger Things, Squid Game, Bridgerton", "The Office, The Traitors, NBC and Bravo"],
    ["sports", "Live sports", "Content", "Five NFL games, WWE Raw, MLB events", "NFL, NBA, Premier League, Big Ten"],
    ["screens", "Devices at once", "Features", "2, or 4 on Premium", "3"],
    ["downloads", "Downloads", "Features", "Every plan", "Premium Plus"],
  ],
  analysis: `
Key takeaways

- Both start at $8.99, but the plans aren't equal. Peacock's leaves out sports, movies and originals.
- Peacock Premium, the plan with sports, is $4 a month more than Netflix with ads.
- Netflix has a 4K plan at $26.99. Peacock's top plan is $19.99.
- Both together, with ads and sports, come to $21.98 a month.

## What each one costs

| | Netflix | Peacock |
| --- | --- | --- |
| Cheapest plan | $8.99, with ads | $8.99, Select |
| Main plan with ads | $8.99 | $12.99, Premium |
| Without most ads | $19.99, Standard | $19.99, Premium Plus |
| 4K, four devices | $26.99, Premium | n/a |
| Yearly, with ads | n/a | $129.99 |

*Table: U.S. prices before tax, monthly unless marked yearly, December 2026.*

Neither has a free plan in its price list.

## What you can watch

- **Netflix:** originals such as Stranger Things, Squid Game and Bridgerton, plus licensed films and shows from many countries.
- **Peacock:** NBC and Bravo shows, The Office, Universal films, and originals such as The Paper and The Traitors. New NBC series stream the day after they air.

## Live sports

| | Netflix | Peacock Premium |
| --- | --- | --- |
| NFL | Five games in the 2026 season | Every NBC game, plus one only on Peacock |
| NBA | No | About 100 games |
| Soccer | No | Premier League |
| Baseball | Three events a year | One game a day in season |
| Wrestling | WWE Raw, Mondays | No regular weekly show |

*Table: 2026-27 season line-ups.*

Netflix's next NFL game is on January 9, 2027. Peacock's exclusive game is on January 2.

## Who should pick which

- **Pick Netflix if** you mostly watch shows and films.
- **Pick Peacock Premium if** you want football, basketball or soccer without a live TV plan.
- **Pick both during a season,** then drop Peacock when it ends.

See also [Hulu vs Peacock](/compare/hulu-vs-peacock) and [HBO Max vs Netflix](/compare/hbo-max-vs-netflix).`,
  faqs: [
    {
      question: "Is Peacock or Netflix cheaper?",
      answer:
        "Both start at $8.99 a month and both cost $19.99 without most ads. For live sports you need Peacock Premium at $12.99. Netflix also has a $26.99 plan with 4K.",
    },
    {
      question: "Which is better for live sports, Netflix or Peacock?",
      answer:
        "Peacock. Premium has every NBC game of the NFL season, about 100 NBA games and Premier League soccer. Netflix has five NFL games, WWE Raw and three baseball events a year.",
    },
    {
      question: "Does Netflix or Peacock have a free plan?",
      answer:
        "Neither lists one for new customers. The lowest price on both is $8.99 a month.",
    },
    {
      question: "Is Netflix better than Peacock for movies and shows?",
      answer:
        "Yes for most people, because the library is much bigger. Peacock is the better pick for NBC and Bravo shows and for Universal films.",
    },
    {
      question: "Which is better for kids?",
      answer:
        "Netflix has more for children, with a separate Kids profile. If children's films are the main reason, also look at Disney+, from $12.49 a month.",
    },
    {
      question: "How many people can watch at once?",
      answer:
        "Peacock allows three devices at once. Netflix allows two, or four on the $26.99 Premium plan.",
    },
  ],
  related: [
    { slug: "hulu-vs-peacock", title: "Hulu vs Peacock" },
    { slug: "hbo-max-vs-netflix", title: "HBO Max vs Netflix" },
    { slug: "disney-vs-netflix", title: "Disney+ vs Netflix" },
    { slug: "paramount-vs-peacock", title: "Paramount+ vs Peacock" },
  ],
  sources: ["netflixPlans", "netflixLive", "netflixNfl", "netflixMlb", "peacockPrice", "peacockPlans", "peacockStreams", "peacockSports", "peacockNba", "peacockShows", "disneyPrice"],
  dataPoints: 34,
});
