import { P, streamingCompare } from "./streaming-shared";

/**
 * Amazon Prime Video vs Hulu, refresh on 26 December 2026. Replaces the DB row, which had Hulu at
 * $7.99/$18.99, the bundle at $14.99 and ad-free Prime Video at $19.99 (it's Prime plus $4.99).
 * Publish date kept from the live page's metadata. Prime Video's price on its own is left out:
 * Amazon's current pages don't state it.
 */
export const AMAZON_VS_HULU = streamingCompare({
  slug: "amazon-vs-hulu",
  title: "Amazon Prime Video vs Hulu",
  metaTitle: "Prime Video vs Hulu: Price, Shows and Sports",
  metaDescription:
    "Prime Video comes with Prime at $14.99 a month and has Thursday night NFL. Hulu is $12.49 with next-day TV. Compare prices, ads, sports and screens.",
  publishedAt: "2026-10-17T07:12:04.016Z",
  shortAnswer: `If you already pay for Amazon Prime, use Prime Video first: it's included in the ${P.prime} a month, with Thursday night NFL games and the NBA. Pick Hulu at ${P.huluAds} a month with ads if you want current TV shows the day after they air and FX series. Both show ads on their base plan. Removing them costs ${P.primeUltra} a month more on Prime Video, and Hulu without ads is ${P.huluPremium}. U.S. prices as of December 2026.`,
  verdict:
    "Prime Video is the better value for people who already use Prime for shipping, and it's the one with live sports. Hulu is the better pick for keeping up with current TV, and adding Disney+ costs only 50 cents more.",
  winnerReason: "Prime Video if you have Prime or want live sports; Hulu for current TV shows and FX series.",
  keyFact: "Prime Video: included with Prime, $14.99 a month. Hulu: $12.49 a month with ads.",
  a: {
    slug: "amazon-prime-video",
    name: "Amazon Prime Video",
    shortDesc: "Amazon's video service, included with Prime at $14.99 a month or $139 a year.",
    pros: ["Included with Prime", "Thursday night NFL and 67 NBA games", "Four devices at once"],
    cons: ["Ads unless you add Ultra at $4.99", "4K needs Ultra", "No next-day network TV"],
    bestFor: "Prime members and sports fans",
  },
  b: {
    slug: "hulu",
    name: "Hulu",
    shortDesc: "Current TV, FX series and Hulu originals, from $12.49 a month.",
    pros: ["Most new episodes the day after they air", "FX series and Hulu originals", "Disney+ added for 50 cents more"],
    cons: ["No live sports on the standard plan", "Two devices at once", "$21.49 a month without ads"],
    bestFor: "People who follow current TV shows",
  },
  differences: [
    ["Price with ads", "$14.99 a month, with all of Prime", "$12.49 a month"],
    ["Price without ads", "$19.98 a month, Prime plus Ultra", "$21.49 a month"],
    ["Live sports", "Thursday night NFL, NBA", "Only with Hulu + Live TV"],
    ["Current TV", "Mostly originals and films", "Most episodes the next day"],
    ["Devices at once", "4, or 5 with Ultra", "2"],
  ],
  rows: [
    ["price-ads", "With ads", "Price", "$14.99 a month, with all of Prime", "$12.49 a month"],
    ["price-premium", "Without ads", "Price", "$4.99 a month on top of Prime", "$21.49 a month"],
    ["yearly", "Yearly plan", "Price", "$139, all of Prime", "$124.99, with ads"],
    ["bundle", "Best bundle", "Price", "Shipping and other Prime benefits", "$12.99 a month with Disney+"],
    ["library", "Best known for", "Content", "Amazon originals, films, sports", "Current TV, FX, Hulu originals"],
    ["sports", "Live sports", "Content", "NFL on Thursdays, NBA, WNBA, NWSL", "Only with Hulu + Live TV, $99.99 a month"],
    ["screens", "Devices at once", "Features", "4, or 5 with Ultra", "2"],
    ["downloads", "Downloads", "Features", "50 titles, or 100 with Ultra", "Premium plan"],
  ],
  analysis: `
Key takeaways

- Prime Video isn't free, but if you have Prime you're already paying for it.
- Hulu alone is $2.50 a month less than Prime. Paid yearly, Prime works out at about $11.58 a month.
- Prime Video has live NFL and NBA games. Hulu needs its $99.99 live TV plan for that.
- Hulu gets most new network and FX episodes the day after they air. Prime Video doesn't.

## What each one costs

| | Prime Video | Hulu |
| --- | --- | --- |
| With ads | $14.99, with all of Prime | $12.49 |
| Without ads | $19.98, Prime plus Ultra | $21.49 |
| Yearly, with ads | $139 | $124.99 |
| With Disney+ | n/a | $12.99 |

*Table: U.S. prices before tax, monthly unless marked yearly, December 2026.*

Prime Video Ultra is the add-on that removes ads. It's $4.99 a month, or $45.99 a year for people who pay for Prime yearly. It also adds 4K, a fifth device and more downloads.

You can also subscribe to Prime Video without the rest of Prime. Amazon gives that price at sign-up.

## What you can watch

- **Prime Video:** Amazon originals such as Reacher and The Boys, a large film library, and films to rent or buy that aren't part of the subscription.
- **Hulu:** current shows from ABC, FOX and FX, plus originals such as Paradise and Tell Me Lies.

Watch out for rentals on Prime Video. Titles that cost extra sit next to the included ones, so look for the "included with Prime" label.

## Live sports

Prime Video has 17 Thursday Night Football games in the 2026 season, 67 regular-season NBA games in 2026-27, and WNBA and NWSL games. All are included with Prime.

Standard Hulu has no live sports. See [which Hulu plans do](/blog/does-hulu-have-live-sports).

## Who should pick which

- **Pick Prime Video if** you already have Prime, or you want football on Thursdays.
- **Pick Hulu if** you follow shows week by week. Take the $12.99 bundle, since Disney+ adds only 50 cents.
- **Keep both if** you'd have Prime for shipping anyway. Hulu is then the only extra cost.

More on Hulu: [Hulu vs Peacock](/compare/hulu-vs-peacock) and [Disney+ vs Hulu](/compare/disney-plus-vs-hulu).`,
  faqs: [
    {
      question: "Is Prime Video or Hulu cheaper?",
      answer:
        "Hulu is cheaper on its own at $12.49 a month with ads. Prime Video costs nothing extra if you already pay $14.99 a month or $139 a year for Prime.",
    },
    {
      question: "Can I get Prime Video without Amazon Prime?",
      answer:
        "Yes. Amazon sells Prime Video on its own by the month, and gives the current price at sign-up. You don't get free shipping or other Prime benefits with it.",
    },
    {
      question: "Does Prime Video have ads?",
      answer:
        "Yes. Films and shows on the base plan have ads. Prime Video Ultra removes them for $4.99 a month on top of Prime, and adds 4K.",
    },
    {
      question: "Does Hulu have shows the day after they air?",
      answer:
        "Yes. Hulu says most new episodes of current shows arrive the day after they air. That covers many ABC, FOX and FX shows.",
    },
    {
      question: "Which has live sports, Prime Video or Hulu?",
      answer:
        "Prime Video includes Thursday night NFL games and 67 NBA games with Prime. Hulu has live sports only on Hulu + Live TV, which costs $99.99 a month.",
    },
    {
      question: "How many people can watch at once?",
      answer:
        "Prime Video allows four devices at once, or five with Ultra. Hulu allows two on its standard plans.",
    },
  ],
  related: [
    { slug: "disney-plus-vs-hulu", title: "Disney+ vs Hulu" },
    { slug: "hulu-vs-peacock", title: "Hulu vs Peacock" },
    { slug: "hbo-max-vs-hulu", title: "Hulu vs HBO Max" },
  ],
  sources: ["primeUltra", "primeSports", "primeNba", "huluPrice", "huluStreams", "huluBundle", "disneyDownloads"],
  dataPoints: 28,
});
