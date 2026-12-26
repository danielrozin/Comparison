import { P, streamingCompare } from "./streaming-shared";

/**
 * Disney+ vs HBO Max, refresh on 26 December 2026. The DB row's table and FAQs were corrected in
 * November, but its analysis still gave "pricing as of 2025" ($7.99/$13.99 and $9.99/$15.99), and
 * rows such as a UK price and an operating margin had no source.
 * Publish date kept from the live page's metadata.
 */
export const DISNEY_VS_HBO_MAX = streamingCompare({
  slug: "disney-vs-hbo-max",
  title: "Disney+ vs HBO Max",
  metaTitle: "Disney+ vs HBO Max: Price, Shows and Bundle",
  metaDescription:
    "HBO Max starts at $10.99 a month and Disney+ at $12.49. A bundle with Hulu gets you both for $21.99. Compare shows, kids' picks, sports and screens.",
  publishedAt: "2026-04-25T10:26:38.965Z",
  shortAnswer: `Pick Disney+ for children and for Marvel, Star Wars and Pixar, from ${P.disneyAds} a month with ads. Pick HBO Max for adult drama and Warner Bros. films, from ${P.hboAds}. If you want both, buy the bundle: Disney+, Hulu and HBO Max together cost ${P.trioHboAds} a month with ads, $1.49 less than Disney+ and HBO Max bought separately, and Hulu comes with it. U.S. prices as of December 2026.`,
  verdict:
    "Disney+ fits families, and HBO Max fits adults who watch drama and films. HBO Max costs less on every plan except its $22.99 4K plan. If your home would use both, the $21.99 bundle beats buying them separately.",
  winnerReason: "Disney+ for families and franchises; HBO Max for drama and films; the $21.99 bundle for both.",
  keyFact: "Disney+ from $12.49, HBO Max from $10.99, or both plus Hulu for $21.99 a month with ads.",
  a: {
    slug: "disney-plus",
    name: "Disney+",
    shortDesc: "Disney, Pixar, Marvel, Star Wars and National Geographic, from $12.49 a month.",
    pros: ["Disney, Pixar, Marvel and Star Wars", "Four devices at once", "Hulu added for 50 cents more"],
    cons: ["Little adult drama on its own", "Downloads need a Premium plan", "$21.49 a month without ads"],
    bestFor: "Families and Marvel or Star Wars fans",
  },
  b: {
    slug: "hbo-max",
    name: "HBO Max",
    shortDesc: "HBO series and Warner Bros. films, from $10.99 a month.",
    pros: ["HBO dramas and Warner Bros. films", "$18.49 a month without ads", "NHL, MLB and March Madness on Standard"],
    cons: ["Fewer shows for young children", "Two devices at once below Premium", "$22.99 a month for 4K"],
    bestFor: "Drama and film fans",
  },
  differences: [
    ["Price with ads", "$12.49 a month", "$10.99 a month"],
    ["Price without ads", "$21.49 a month", "$18.49 a month"],
    ["Best known for", "Disney, Pixar, Marvel, Star Wars", "HBO dramas, Warner Bros. films"],
    ["Live sports", "Mainly with an ESPN bundle", "NHL, MLB, March Madness from $18.49"],
    ["Devices at once", "4", "2, or 4 on Premium"],
  ],
  rows: [
    ["price-ads", "With ads", "Price", "$12.49 a month", "$10.99 a month"],
    ["price-premium", "Without ads", "Price", "$21.49 a month", "$18.49 a month"],
    ["top", "Top plan", "Price", "$21.49 a month", "$22.99 a month, 4K"],
    ["yearly", "Yearly plan", "Price", "$214.99, Premium", "$109.99 with ads, $184.99 Standard"],
    ["bundle", "Both, plus Hulu", "Price", "$21.99 a month with ads", "$21.99 a month with ads"],
    ["library", "Best known for", "Content", "Disney, Pixar, Marvel, Star Wars", "The White Lotus, The Last of Us, HBO classics"],
    ["sports", "Live sports", "Content", "ESPN with a bundle; Super Bowl in February 2027", "NHL, MLB, March Madness, on Standard and up"],
    ["screens", "Devices at once", "Features", "4", "2, or 4 on Premium"],
    ["downloads", "Downloads", "Features", "Premium plans", "Standard and Premium"],
  ],
  analysis: `
Key takeaways

- HBO Max is $1.50 a month less with ads, and $3 less without.
- The bundle of Disney+, Hulu and HBO Max is $21.99 a month with ads. Bought separately, the three come to $35.97.
- Disney+ is the better pick for children. HBO Max is the better pick for adults.

## What each one costs

| | Disney+ | HBO Max |
| --- | --- | --- |
| With ads | $12.49 | $10.99 |
| Without ads | $21.49 | $18.49 |
| 4K and four devices | $21.49 | $22.99 |
| Both plus Hulu, with ads | $21.99 | $21.99 |
| Both plus Hulu, without ads | $34.99 | $34.99 |

*Table: U.S. monthly prices before tax, December 2026.*

The bundle has no yearly price. Without ads, it's $4.99 a month less than Disney+ Premium and HBO Max Standard bought separately, which come to $39.98.

## What you can watch

- **Disney+:** Disney and Pixar films, Marvel, Star Wars and National Geographic.
- **HBO Max:** series such as The White Lotus, The Last of Us, Succession and The Sopranos, plus Warner Bros. films.

If you'd watch Hulu too, the bundle is an easy choice.

## Live sports

HBO Max has NHL, MLB, NASCAR and March Madness games on Standard and Premium, not on the plan with ads.

Disney+ needs an ESPN bundle for regular live sport. The Disney+, Hulu and ESPN Unlimited bundle is $35.99 a month. This season's exception is the Super Bowl on February 14, 2027, which Disney says all Disney+ subscribers can stream.

## Who should pick which

- **Pick Disney+ if** you have children at home.
- **Pick HBO Max if** you mostly watch drama and films after they're in bed, or have no kids.
- **Pick the bundle if** both sound right. It costs $9.50 more than Disney+ alone.

See also [HBO Max vs Netflix](/compare/hbo-max-vs-netflix) and [Disney+ vs Hulu](/compare/disney-plus-vs-hulu).`,
  faqs: [
    {
      question: "Is Disney+ or HBO Max cheaper?",
      answer:
        "HBO Max. It's $10.99 a month with ads against $12.49, and $18.49 without ads against $21.49. Its 4K plan costs more, at $22.99.",
    },
    {
      question: "Can you get Disney+ and HBO Max together?",
      answer:
        "Yes. Disney sells a bundle of Disney+, Hulu and HBO Max for $21.99 a month with ads or $34.99 without. There's no yearly price.",
    },
    {
      question: "Which is better for kids?",
      answer:
        "Disney+, with Disney and Pixar films, Marvel and Star Wars. HBO Max has some children's shows, but most of its library is for adults.",
    },
    {
      question: "Which is better for adults without kids?",
      answer:
        "HBO Max, for dramas such as The White Lotus and The Last of Us. Disney+ suits adults who mainly want Marvel and Star Wars.",
    },
    {
      question: "Which has live sports?",
      answer:
        "HBO Max has NHL, MLB and March Madness games from its $18.49 Standard plan. Disney+ needs an ESPN bundle, apart from the February 2027 Super Bowl.",
    },
    {
      question: "Is Max now HBO Max?",
      answer: "Yes. Max went back to the name HBO Max in July 2025. It's the same service.",
    },
  ],
  related: [
    { slug: "hbo-max-vs-netflix", title: "HBO Max vs Netflix" },
    { slug: "disney-vs-netflix", title: "Disney+ vs Netflix" },
    { slug: "disney-plus-vs-hulu", title: "Disney+ vs Hulu" },
    { slug: "hbo-max-vs-hulu", title: "Hulu vs HBO Max" },
  ],
  sources: ["disneyPrice", "disneyStreams", "disneyDownloads", "disneySuperBowl", "disneyHboBundle", "huluPrice", "hboPlans", "hboInfo", "hboName"],
  dataPoints: 34,
});
