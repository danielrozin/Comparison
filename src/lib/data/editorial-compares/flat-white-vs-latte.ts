import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Flat White vs Latte, rebuilt 27 December 2026 (daily build 8) and taken off the
 * thin-page noindex list. 18,100 US searches a month, KD 26 (Semrush, 26 Dec 2026).
 * Publish date kept from the live page.
 * Sources, read 26 December 2026:
 * - breville.com blog "How are flat whites, cappuccinos & lattes different?": flat white
 *   generally 5 to 6 oz; latte starts at 6 oz and can be 8 oz or more; about 1.5 oz
 *   (36-40 g) of espresso in each; around 0.2 inches of microfoam; the flat white comes from
 *   Oceania, with Australia and New Zealand both claiming it.
 * - about.starbucks.com "Starbucks espresso explained" (2 Jan 2025): Flat White, "ristretto
 *   shots of espresso rise to the top with steamed whole milk"; Caffe Latte, "espresso
 *   balanced with steamed milk and a light layer of foam".
 * - athome.starbucks.com/recipe/flat-white: Starbucks cafes add an extra ristretto shot
 *   (same coffee, less water); a flat white has a higher espresso-to-milk ratio, so it
 *   tastes stronger.
 * Caffeine in milligrams left out: the only Starbucks figures read were for Australia and
 *   Ireland, not the US.
 */

const PUBLISHED = "2026-08-30T13:53:26.426Z";
const UPDATED = "2026-12-27T00:00:00Z";

const BREVILLE = "https://www.breville.com/en-us/blog/coffee-and-espresso/how-are-flat-whites-cappuccinos-lattes-different";
const SBUX_ESPRESSO = "https://about.starbucks.com/espresso";
const SBUX_FLAT_WHITE = "https://athome.starbucks.com/recipe/flat-white";

const SHORT_ANSWER =
  "A flat white is the smaller, stronger-tasting drink: about the same espresso as a latte in a 5 to 6 oz cup, so there's less milk to soften it. A latte starts at 6 oz and often comes in 8 oz or more, so it's milkier and milder. Pick a flat white if you want to taste the coffee, and a latte if you want something creamy and longer to sip.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Both are espresso with steamed milk and a thin layer of microfoam.
- A flat white is usually 5 to 6 oz; a latte starts at 6 oz and is often 8 oz or more.
- Both use about 1.5 oz of espresso, so the flat white has more coffee for its size.
- At Starbucks, a Flat White is made with ristretto shots and whole milk, with one more shot than the recipe at home.
- The flat white comes from Australia and New Zealand; both countries claim it.

## How they're made

| | Flat white | Latte |
| --- | --- | --- |
| Cup | 5 to 6 oz | 6 oz and up, often 8 oz or more |
| Espresso | About 1.5 oz | About 1.5 oz |
| Milk | Steamed, thin microfoam | Steamed, thin microfoam |
| Taste | Coffee forward | Milky and mild |

*Table: Breville's guide to espresso drinks.*

## What changes the taste

The espresso is about the same in both. What differs is how much milk goes around it. With less milk, a flat white keeps more of the coffee's flavor, and Starbucks says its higher espresso-to-milk ratio makes it taste stronger. A latte's extra milk makes it softer and milkier.

## Ordering at Starbucks

Starbucks makes its Flat White with ristretto shots (the same coffee pulled with less water) and steamed whole milk, and its home recipe notes that cafes add an extra ristretto shot. Its Caffe Latte is espresso with steamed milk and a light layer of foam.

## Which to pick

- **Flat white** if you like the taste of coffee and want a smaller drink.
- **Latte** if you want it creamy and mild, or want a bigger cup.`;

const BUILT = buildEditorialComparison({
  slug: "flat-white-vs-latte",
  title: "Flat White vs Latte",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Order a flat white if you want the coffee to come through: the same espresso in a smaller cup with less milk. Order a latte if you want a bigger, creamier, milder drink. At Starbucks the Flat White also gets an extra ristretto shot.",
  category: "food_and_drink",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: "flat-white",
      slug: "flat-white",
      name: "Flat White",
      shortDesc: "Espresso with steamed milk and thin microfoam, usually in a 5 to 6 oz cup.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "Stronger coffee taste",
        "Smaller drink, less milk",
        "Extra ristretto shot at Starbucks",
      ],
      cons: [
        "Less to sip",
        "Smaller cup, 5 to 6 oz",
      ],
      bestFor: "People who want to taste the espresso",
    },
    {
      id: "latte",
      slug: "latte",
      name: "Latte",
      shortDesc: "Espresso with steamed milk and a light layer of foam, from 6 oz and often 8 oz or more.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "Creamy and mild",
        "Bigger cup, often 8 oz or more",
      ],
      cons: [
        "Coffee flavor is softer",
        "More milk for the same espresso",
      ],
      bestFor: "People who like milky coffee and a bigger drink",
    },
  ],
  keyDifferences: [
    { label: "Cup size", entityAValue: "5 to 6 oz", entityBValue: "6 oz and up", winner: "tie" },
    { label: "Espresso", entityAValue: "About 1.5 oz", entityBValue: "About 1.5 oz", winner: "tie" },
    { label: "Taste", entityAValue: "Coffee forward", entityBValue: "Milky and mild", winner: "tie" },
    { label: "At Starbucks", entityAValue: "Ristretto shots, whole milk, extra shot", entityBValue: "Espresso, steamed milk, light foam", winner: "tie" },
  ],
  attributes: [
    textAttr("cup", "Cup size", "Build", "flat-white", "latte", "5 to 6 oz", "6 oz and up, often 8 oz or more"),
    textAttr("espresso", "Espresso", "Build", "flat-white", "latte", "About 1.5 oz", "About 1.5 oz"),
    textAttr("foam", "Foam", "Build", "flat-white", "latte", "Thin microfoam", "Thin microfoam, light layer"),
    textAttr("taste", "Taste", "Taste", "flat-white", "latte", "Coffee forward", "Milky and mild"),
    textAttr("starbucks", "At Starbucks", "Ordering", "flat-white", "latte", "Ristretto shots, whole milk, extra shot", "Espresso, steamed milk, light foam"),
  ],
  faqs: [
    {
      question: "What is the difference between a flat white and a latte?",
      answer:
        "Size and how much milk. Both have about 1.5 oz of espresso and steamed milk with thin microfoam, but a flat white comes in a 5 to 6 oz cup and a latte starts at 6 oz and is often 8 oz or more. So the flat white tastes stronger.",
    },
    {
      question: "Is a flat white stronger than a latte?",
      answer:
        "It tastes stronger, because the same espresso sits in less milk. Starbucks also says its cafes add an extra ristretto shot to the Flat White.",
    },
    {
      question: "What is a Starbucks Flat White?",
      answer:
        "Starbucks makes it with ristretto shots, which use the same coffee with less water, and steamed whole milk. It adds an extra ristretto shot compared with a home recipe.",
    },
    {
      question: "Where does the flat white come from?",
      answer: "Oceania. Australian and New Zealand cafes both claim to have created it.",
    },
    {
      question: "Which has more milk?",
      answer: "The latte. It uses about the same espresso in a bigger cup, so the rest of the cup is milk.",
    },
  ],
  relatedComparisons: [
    { slug: "dunkin-vs-starbucks", title: "Starbucks vs Dunkin", category: "companies" },
    { slug: "dutch-bros-vs-starbucks", title: "Dutch Bros vs Starbucks", category: "brands" },
    { slug: "mcdonalds-vs-starbucks", title: "McDonald's vs Starbucks", category: "food_and_drink" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Flat white for a stronger coffee taste; latte for a bigger, milkier drink.",
    keyFact: "Both use about 1.5 oz of espresso; a flat white is 5 to 6 oz and a latte 6 oz and up.",
  },
  citationStats: {
    sourceCount: 3,
    dataPointCount: 14,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-26",
    sources: [
      { name: "Breville: How are flat whites, cappuccinos and lattes different?", url: BREVILLE },
      { name: "Starbucks: Starbucks espresso explained", url: SBUX_ESPRESSO },
      { name: "Starbucks at Home: Flat White", url: SBUX_FLAT_WHITE },
    ],
  },
  resources: [
    { type: "external", label: "Breville: How are flat whites, cappuccinos and lattes different?", url: BREVILLE, description: "Cup sizes, about 1.5 oz of espresso, 0.2 inches of microfoam, and where the flat white comes from." },
    { type: "external", label: "Starbucks: Starbucks espresso explained", url: SBUX_ESPRESSO, description: "Flat White: ristretto shots with steamed whole milk. Caffe Latte: espresso, steamed milk, a light layer of foam." },
    { type: "external", label: "Starbucks at Home: Flat White", url: SBUX_FLAT_WHITE, description: "Starbucks cafes add an extra ristretto shot; a higher espresso-to-milk ratio makes it taste stronger." },
  ],
  metaTitle: "Flat White vs Latte: What's the Difference?",
});

BUILT.metadata.metaDescription =
  "Flat white vs latte: the same espresso in a smaller cup makes a flat white taste stronger; a latte is bigger and milkier. Sizes, foam and Starbucks.";

export const FLAT_WHITE_VS_LATTE: EditorialComparison = BUILT;
