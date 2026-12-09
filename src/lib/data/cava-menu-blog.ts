/**
 * Repo override for /blog/cava-menu (top queries: "cava prices", "cava menu").
 * Checked 9 December 2026. cava.com blocks automated requests (Cloudflare), so
 * the official menu and nutrition pages were read from Internet Archive copies
 * of cava.com itself: /menu captured 2026-09-23 (store-neutral default menu,
 * storeNumber 99999, the menu cava.com shows before a restaurant is picked),
 * /nutrition captured 2026-10-22, and product pages captured 2026-11-04 and
 * 2026-12-07, whose prices match the September menu ($10.65 Chicken + Rice,
 * $13.85 Steak + Harissa, $14.45 Spicy Chicken + Avocado, $2.55 Harissa BBQ
 * Pita Chips). Calories and protein come from Cava's Nutrition and Allergen
 * Guide PDF (linked from cava.com/nutrition, file dated 1 Sep 2026, fetched
 * directly today). Restaurant count from CAVA Group's Q3 2026 earnings release
 * (SEC 8-K exhibit, filed 4 Nov 2026).
 *
 * Corrected vs the old post: base price is $10.65, not $10.99; proteins are not
 * all included (steak, salmon, braised lamb, lamb meatballs and harissa honey
 * chicken cost extra); kids meal $6.85 (was $6.99); toppings capped at 14 (not
 * "unlimited") and avocado costs extra; side prices; every calorie figure (old
 * table had e.g. falafel 300, chicken 190, Crazy Feta 90); "350+ locations"
 * replaced by "more than 500 restaurants in 31 states and Washington, D.C.";
 * dressing list (no "Silan & Amba" or "Lemon Vinaigrette" on the menu).
 * Removed as unsupported: Chipotle/Sweetgreen price comparison table, "most
 * popular" base/dressing claims, "best bowl" build presented as fact, protein
 * cooking-method descriptions, chips-and-dip snack prices, founding story,
 * byline and its wrong date, and the "2027" tag.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const CAVA_MENU_BLOG_SLUG = "cava-menu";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-07-17T16:05:51.001Z";
const UPDATED_AT = "2026-12-09T00:00:00Z";

const CAVA_MENU = "https://cava.com/menu";
const CAVA_NUTRITION = "https://cava.com/nutrition";
const CAVA_GUIDE_PDF =
  "https://assets.ctfassets.net/kugm9fp9ib18/Ki4gri5pvT2rtPcjBQPjR/c78bed9be8448e2ab700f440f6faa83e/KT6_26_AN_ANGUIDE_RETAIL_T_MKTAN11724.pdf";
const CAVA_Q3_2026 =
  "https://www.sec.gov/Archives/edgar/data/1639438/000162828026070159/earningsrelease2026q3.htm";

export const CAVA_MENU_FAQS: { question: string; answer: string }[] = [
  {
    question: "How much does Cava cost?",
    answer:
      "On Cava's online menu, a build-your-own bowl or pita starts at $10.65 with grilled chicken, falafel or roasted vegetables. Chef-curated bowls and pitas run $10.65 to $17.05, and a kids meal is $6.85. Prices vary by restaurant, and delivery menu pricing is higher.",
  },
  {
    question: "What is the cheapest thing at Cava?",
    answer:
      "The cheapest meal is the kids meal at $6.85. For adults, any build-your-own bowl or pita with grilled chicken, falafel or roasted vegetables costs $10.65, the lowest entree price on the menu. The cheapest add-ons are a side pita ($2.15) and kids drinks ($2.25).",
  },
  {
    question: "Which Cava proteins cost extra?",
    answer:
      "Grilled chicken, falafel and roasted vegetables are included. Harissa honey chicken adds $1.35, spicy lamb meatballs $2.25, grilled steak $3.20, braised lamb $3.55 and glazed salmon $3.95. Avocado adds $2.45.",
  },
  {
    question: "How many calories are in a Cava bowl?",
    answer:
      "A build-your-own greens and grains bowl ranges from 310 to 1,190 calories depending on what you add, and a grains bowl from 435 to 1,330. Curated bowls range from 420 calories (Strawberry Steak Salad) to 1,040 (Pomegranate Glazed Salmon).",
  },
  {
    question: "Which Cava protein has the most protein?",
    answer:
      "Per Cava's nutrition guide, grilled chicken has the most at 28 grams (250 calories), followed by harissa honey chicken at 26 grams. Braised lamb and spicy lamb meatballs have 24 grams each, and grilled steak and glazed salmon 23 grams. Falafel has 6 grams.",
  },
  {
    question: "Does Cava charge more for delivery?",
    answer:
      "Yes. Cava's site says menu pricing for delivery is higher, and its own delivery orders add a $1.99 delivery fee and a $2.99 service fee, before tip. Third-party apps set their own fees.",
  },
];

const FAQ_SECTION = CAVA_MENU_FAQS.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** A Cava bowl or pita costs $10.65 when you build your own with grilled chicken, falafel or roasted vegetables, the default price on Cava's online menu. Chef-curated bowls and pitas cost $10.65 to $17.05, premium proteins add $1.35 to $3.95, and a kids meal is $6.85. The menu is Mediterranean: grain or salad bowls and pitas, plus dips, pita chips, desserts and house-made drinks.

*Prices are from cava.com's default online menu before you choose a restaurant (checked December 2026). Your restaurant's prices can differ, and delivery menu pricing is higher. Always confirm in the Cava app or at [cava.com](${CAVA_MENU}).*

| Item | Price | Calories |
| --- | --- | --- |
| Build-your-own Greens + Grains Bowl | $10.65 | 310 to 1,190 |
| Build-your-own Grains Bowl | $10.65 | 435 to 1,330 |
| Build-your-own Salad Bowl | $10.65 | 185 to 1,055 |
| Build-your-own Pita | $10.65 | 485 to 1,340 |
| Curated bowls and pitas | $10.65 to $17.05 | 420 to 1,040 |
| Kids Meal | $6.85 | 335 to 1,130 |
| Sides (pita, chips, dips) | $2.15 to $3.85 | 100 to 320 |
| Desserts | $2.65 to $3.25 | 140 to 240 |
| Drinks | $2.25 to $2.85 | 0 to 260 |

*Table: Cava menu prices and calories by category, from cava.com's online menu and Cava's Nutrition and Allergen Guide, December 2026.*

## How much does Cava cost?

With one protein, a build-your-own bowl or pita costs $10.65 to $14.60 before tax. The price depends on the protein you pick:

| Protein | Added cost | Calories | Protein (g) |
| --- | --- | --- | --- |
| Grilled Chicken | Included | 250 | 28 |
| Falafel | Included | 350 | 6 |
| Roasted Vegetables | Included | 100 | 3 |
| Harissa Honey Chicken | +$1.35 | 260 | 26 |
| Spicy Lamb Meatballs | +$2.25 | 300 | 24 |
| Grilled Steak | +$3.20 | 170 | 23 |
| Braised Lamb | +$3.55 | 210 | 24 |
| Glazed Salmon | +$3.95 | 320 | 23 |

*Table: Cava protein upcharges on a build-your-own bowl or pita, with calories and protein per full portion.*

A few other add-ons change the total. Avocado is $2.45. An extra scoop of a dip costs $0.95 to $1.10, and an extra portion of rice or lentils is $1.35 to $1.45. A free quarter pita can be added as a side. As an example, a grilled chicken bowl ($10.65) with a bag of pita chips ($2.55) and a house drink ($2.85) comes to $16.05 before tax on the default menu.

## What's on the Cava menu?

Cava's menu has six sections: bowls, pitas, sides, a kids meal, drinks and desserts. You can build your own bowl or pita, or order a chef-curated one.

**Build your own.** Every bowl or pita follows the same steps:

1. **Base:** greens (arugula, baby spinach, romaine, Super Greens or Power Greens), grains (saffron basmati rice, brown rice or black lentils), or half greens and half grains. Pitas use a whole pita instead.
2. **Dips + spreads (up to three):** tzatziki, traditional hummus, Crazy Feta®, harissa, red pepper hummus and roasted eggplant dip.
3. **Main:** one full portion or two half portions of a protein from the table above.
4. **Toppings (up to 14):** fiery broccoli, fire-roasted corn, avocado (extra), pickled onions, salt-brined pickles, tomato + onion, tomato + cucumber, sumac cabbage slaw, Kalamata olives, Persian cucumber, shredded romaine, crumbled feta and pita crisps.
5. **Dressings (up to two):** strawberry sesame, balsamic date vinaigrette, yogurt dill, lemon herb tahini, Greek vinaigrette, garlic dressing, skhug and hot harissa vinaigrette.

## What are Cava's curated bowls and pitas?

These are Cava's set recipes. The lineup changes with the seasons, so your restaurant may show different ones.

| Curated item | Price | Calories |
| --- | --- | --- |
| Chicken + Rice (bowl) | $10.65 | 700 |
| Greek Salad (bowl) | $10.65 | 580 |
| Falafel Crunch (bowl) | $10.65 | 860 |
| Strawberry Steak Salad (bowl) | $13.85 | 420 |
| Steak + Harissa (bowl) | $13.85 | 620 |
| Harissa Avocado (bowl) | $14.45 | 830 |
| Salmon + Strawberry Sesame (bowl) | $14.60 | 700 |
| Salmon + Yogurt Dill (bowl) | $14.60 | 710 |
| Spicy Lamb + Avocado (bowl) | $15.35 | 800 |
| Pomegranate Glazed Salmon (bowl) | $17.05 | 1,040 |
| Greek Chicken (pita) | $10.65 | 720 |
| Steak + Feta (pita) | $13.85 | 820 |
| Spicy Chicken + Avocado (pita) | $14.45 | 930 |

*Table: Cava curated bowl and pita prices and calories on cava.com's online menu, fall 2026.*

The Chicken + Rice bowl, for example, combines grilled chicken, hummus, tzatziki, pickled onions, tomato + onion, cucumber, feta, arugula and brown rice with Greek vinaigrette. If you like a burrito-bowl format, see how it lines up with the [Chipotle menu and prices](/blog/chipotle-menu), or compare two other build-your-own chains in [Chipotle vs Qdoba](/compare/chipotle-vs-qdoba).

## How much are Cava sides, drinks and desserts?

| Item | Price | Calories |
| --- | --- | --- |
| Side Pita | $2.15 | 320 |
| Classic Pita Chips | $2.55 | 280 |
| Harissa BBQ Pita Chips | $2.55 | 280 |
| Side Hummus, Harissa, Tzatziki or Red Pepper Hummus | $3.15 | 100 to 220 |
| Side Roasted Eggplant | $3.35 | 150 |
| Side Crazy Feta® | $3.85 | 210 |
| Greyston Blondie or Brownie | $2.65 | 140 to 150 |
| Salted Chocolate Oat Cookie | $3.25 | 240 |
| House drinks (Strawberry Ginger, Blueberry Lavender, Cucumber Mint Lime, Classic Lemonade, teas, fountain soda) | $2.85 | 0 to 260 |
| Spindrift and Open Water | $2.45 | 0 to 5 |
| Kids apple juice, milk or chocolate milk | $2.25 | 35 to 150 |

*Table: Cava sides, desserts and drinks on cava.com's online menu, fall 2026. Drink calories are for the size listed on the menu.*

## What is in the Cava kids meal?

The kids meal costs $6.85 and ranges from 335 to 1,130 calories. Kids pick one grain, one dip served on the side, one kids-size main and up to two toppings. Steak, braised lamb, lamb meatballs and harissa honey chicken carry the same upcharges as on adult bowls.

## Is Cava cheaper for pickup or delivery?

Pickup or dine-in is cheaper. Cava's website says menu pricing for delivery is higher, and Cava's own delivery orders add a $1.99 delivery fee and a $2.99 service fee before tip. If you order through a third-party app, that app sets its own fees; our [food delivery apps comparison](/blog/best-food-delivery-apps-2026-a-complete-comparison) and [DoorDash vs Uber Eats](/compare/doordash-vs-uber-eats) explain how those fees work.

## What are the lowest-calorie options at Cava?

Start with a salad bowl, which begins at 185 calories on Cava's menu, and build up. The lightest proteins are roasted vegetables (100 calories) and grilled steak (170). Lower-calorie dips include tzatziki (30) and red pepper hummus (40); yogurt dill (30) is the lightest dressing. The heaviest common add-ons are garlic dressing (180), falafel (350) and a whole side pita (320). Many bowls are also high in sodium: the Falafel Crunch bowl lists 2,210 mg, per Cava's guide. To see how a bowl fits your day, use our [calorie calculator](/tools/calorie-calculator).

*General information, not medical or dietary advice. Cava says it cannot guarantee any item is free of allergens; check its Nutrition and Allergen Guide and talk to a doctor or dietitian about your needs.*

## How many Cava locations are there?

CAVA Group says it has more than 500 restaurants in 31 states and Washington, D.C., per its third-quarter 2026 results released November 4, 2026. It opened its 500th restaurant in that quarter.

## Frequently asked questions

${FAQ_SECTION}

## Sources

- [CAVA: Menu (cava.com)](${CAVA_MENU})
- [CAVA: Nutrition & Ingredients (cava.com)](${CAVA_NUTRITION})
- [CAVA: Nutrition and Allergen Guide (PDF, September 2026)](${CAVA_GUIDE_PDF})
- [CAVA Group: Third quarter 2026 results (SEC filing, November 4, 2026)](${CAVA_Q3_2026})
`;

export const CAVA_MENU_ARTICLE: BlogArticle = {
  id: "blog-cava-menu",
  slug: CAVA_MENU_BLOG_SLUG,
  title: "Cava Menu With Prices and Calories (December 2026)",
  excerpt:
    "A build-your-own Cava bowl or pita costs $10.65 with chicken, falafel or veggies on Cava's online menu. Curated bowls run $10.65 to $17.05; kids meal $6.85.",
  content: CONTENT,
  category: "food",
  tags: ["cava menu", "cava prices", "cava calories", "cava bowl", "cava kids meal", "cava nutrition"],
  metaTitle: "Cava Menu Prices and Calories (Dec 2026)",
  metaDescription:
    "See every Cava menu price and calorie count: bowls and pitas from $10.65, protein upcharges, sides, drinks and kids meal. Check before you order.",
  relatedComparisonSlugs: ["chipotle-vs-qdoba", "doordash-vs-uber-eats"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
