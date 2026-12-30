import { P, streamingCompare } from "./streaming-shared";

/**
 * Disney+ vs Peacock, refresh on 26 December 2026. Replaces the DB row, which had prices from
 * $7.99 to $18.99 for Disney+ and $7.99 to $16.99 for Peacock, and a bundle at $24.99.
 * Publish date kept from the live page's metadata.
 */
export const DISNEY_PLUS_VS_PEACOCK = streamingCompare({
  slug: "disney-plus-vs-peacock",
  title: "Disney+ vs Peacock",
  metaTitle: "Disney+ vs Peacock: Price, Shows and Sports",
  metaDescription:
    "Disney+ is $12.49 a month with Marvel, Star Wars and Pixar. Peacock Premium is $12.99 with the NFL and NBA. Compare plans, sports, kids' shows and screens.",
  publishedAt: "2026-07-19T14:42:17.053Z",
  shortAnswer: `Pick Disney+ for children, Marvel and Star Wars: it's ${P.disneyAds} a month with ads. Pick Peacock for live sports and NBC shows: Premium is ${P.peacockPremium} a month with ads and includes Sunday night NFL games, the NBA and Premier League soccer. Without ads, Disney+ is ${P.disneyPremium} and Peacock Premium Plus is ${P.peacockPlus}. U.S. prices as of December 2026.`,
  verdict:
    "Disney+ is the better fit for families and franchise fans, and Hulu adds only 50 cents to it. Peacock Premium is the better fit for sports fans. The main plans with ads are 50 cents apart, so choose by what you watch.",
  winnerReason: "Disney+ for families, Marvel and Star Wars; Peacock Premium for live sports and NBC shows.",
  keyFact: "Disney+ with ads: $12.49 a month. Peacock Premium with ads: $12.99, with NFL and NBA games.",
  a: {
    slug: "disney-plus",
    name: "Disney+",
    shortDesc: "Disney, Pixar, Marvel, Star Wars and National Geographic, from $12.49 a month.",
    pros: ["Disney, Pixar, Marvel and Star Wars", "Four devices at once", "Hulu added for 50 cents more"],
    cons: ["Little live sport without an ESPN bundle", "Downloads need a Premium plan", "$21.49 a month without ads"],
    bestFor: "Families and Marvel or Star Wars fans",
  },
  b: {
    slug: "peacock",
    name: "Peacock",
    shortDesc: "NBC and Bravo shows, originals and live sports, from $8.99 a month.",
    pros: ["NFL, NBA and Premier League from $12.99", "NBC and Bravo shows", "Select plan at $8.99"],
    cons: ["No sports, movies or originals on Select", "Fewer films for young children", "Downloads need Premium Plus"],
    bestFor: "Live sports without a live TV plan",
  },
  differences: [
    ["Main plan with ads", "$12.49 a month", "$12.99 a month"],
    ["Without most ads", "$21.49 a month", "$19.99 a month"],
    ["Best known for", "Disney, Pixar, Marvel, Star Wars", "NBC, Bravo, live sports"],
    ["Live sports", "Mainly with an ESPN bundle", "NFL, NBA, Premier League"],
    ["Devices at once", "4", "3"],
  ],
  rows: [
    ["cheapest", "Cheapest plan", "Price", "$12.49 a month, with ads", "$8.99 a month, Select"],
    ["price-ads", "Main plan with ads", "Price", "$12.49 a month", "$12.99 a month"],
    ["price-premium", "Without most ads", "Price", "$21.49 a month", "$19.99 a month"],
    ["yearly", "Yearly plan", "Price", "$214.99, Premium", "$129.99, Premium with ads"],
    ["bundle", "Best bundle", "Price", "$12.99 a month with Hulu", "$17.99 a month with Apple TV"],
    ["library", "Best known for", "Content", "Disney, Pixar, Marvel, Star Wars", "NBC, Bravo, The Office, originals"],
    ["sports", "Live sports", "Content", "ESPN with a bundle; Super Bowl in February 2027", "NFL, NBA, Premier League, Big Ten"],
    ["screens", "Devices at once", "Features", "4", "3"],
    ["downloads", "Downloads", "Features", "Premium plans", "Premium Plus"],
  ],
  analysis: `
Key takeaways

- With ads, the two main plans are 50 cents apart.
- Peacock's $8.99 Select plan leaves out sports, movies and Peacock originals.
- Disney+ with Hulu costs the same as Peacock Premium: $12.99 a month.
- The February 14, 2027 Super Bowl streams on Disney+ for every subscriber.

## What each one costs

| | Disney+ | Peacock |
| --- | --- | --- |
| Cheapest plan | $12.49, with ads | $8.99, Select |
| Main plan with ads | $12.49 | $12.99, Premium |
| Without most ads | $21.49, Premium | $19.99, Premium Plus |
| Yearly | $214.99, Premium | $129.99 with ads, $199.99 Premium Plus |

*Table: U.S. prices before tax, monthly unless marked yearly, December 2026.*

Both, each on the main plan with ads, come to $25.48 a month. Peacock has no free plan for new customers in its price list.

## What you can watch

- **Disney+:** Disney and Pixar films, Marvel, Star Wars and National Geographic. Hulu's shows need the bundle.
- **Peacock:** NBC and Bravo shows, The Office, Universal films, and originals such as The Paper and The Traitors.

For young children, Disney+ has far more to choose from.

## Live sports

Peacock Premium has every NBC game of the NFL season, about 100 NBA games and Premier League soccer. One NFL game is only on Peacock: Saturday, January 2, 2027.

Disney+ is mainly for shows and films. To get ESPN's live channels, you need the Disney+, Hulu and ESPN Unlimited bundle at $35.99 a month. The exception this season is the Super Bowl, which Disney says all its subscribers can stream.

## Who should pick which

- **Pick Disney+ if** you have children at home. Take the $12.99 bundle with Hulu.
- **Pick Peacock Premium if** you want football, basketball or soccer.
- **Pick Peacock Select if** you only want NBC and Bravo shows for $8.99.

See also [Disney+ vs Hulu](/compare/disney-plus-vs-hulu) and [Hulu vs Peacock](/compare/hulu-vs-peacock).`,
  faqs: [
    {
      question: "Is Disney+ or Peacock cheaper?",
      answer:
        "Peacock has the cheapest plan, Select at $8.99 a month, but it leaves out sports and movies. On the main plans with ads, Disney+ is $12.49 and Peacock Premium is $12.99.",
    },
    {
      question: "Is Disney+ or Peacock better for kids?",
      answer:
        "Disney+. It has the Disney and Pixar films, plus Marvel and Star Wars for older children, and it plays on four devices at once.",
    },
    {
      question: "Does Peacock have NFL games?",
      answer:
        "Yes, on Premium and Premium Plus. You get every NBC game, including Sunday nights, and one game only on Peacock on January 2, 2027. The Select plan has no sports.",
    },
    {
      question: "Can I watch The Office on Disney+ or Peacock?",
      answer: "On Peacock. The Office is an NBC show and isn't part of the Disney+ library.",
    },
    {
      question: "Can I bundle Disney+ and Peacock?",
      answer:
        "Not together. Disney+ is sold with Hulu, ESPN and HBO Max, and Peacock is sold with Apple TV. Paying for both separately comes to $25.48 a month with ads.",
    },
    {
      question: "Can I watch the Super Bowl on Disney+ or Peacock?",
      answer:
        "On Disney+. Super Bowl LXI is on February 14, 2027 on ABC and ESPN, and Disney says all Disney+ subscribers can stream it.",
    },
  ],
  related: [
    { slug: "disney-plus-vs-hulu", title: "Disney+ vs Hulu" },
    { slug: "hulu-vs-peacock", title: "Hulu vs Peacock" },
    { slug: "disney-vs-netflix", title: "Disney+ vs Netflix" },
    { slug: "paramount-vs-peacock", title: "Paramount+ vs Peacock" },
  ],
  sources: ["disneyPrice", "disneyStreams", "disneyDownloads", "disneySuperBowl", "peacockPrice", "peacockPlans", "peacockStreams", "peacockSports", "peacockNba", "appleTv"],
  dataPoints: 32,
});
