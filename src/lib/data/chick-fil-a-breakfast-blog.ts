/**
 * Repo override for /blog/chick-fil-a-breakfast-menu (Dec 2026 rewrite).
 *
 * Checked on 2026-12-09. chick-fil-a.com blocks automated fetches (Cloudflare
 * 403), so official pages were read through their most recent Wayback Machine
 * captures:
 * - Breakfast menu page (capture 2026-10-17): item list and calories.
 * - Nutrition & Allergens page (capture 2026-12-02): full breakfast nutrition
 *   table (calories, protein, serving sizes, count options).
 * - Item pages (captures Sep to Dec 2026): Chicken Biscuit, Spicy Chicken
 *   Biscuit, Chick-n-Minis, Egg White Grill, Hash Brown Scramble Burrito/Bowl,
 *   Hash Browns descriptions.
 * - Customer support FAQ "When does Chick-fil-A breakfast end?" (capture
 *   2026-11-18): breakfast until 10:30 a.m.; restaurants open 6:30 a.m.
 *   Monday through Saturday; hours vary by location and on holidays.
 * - Customer support FAQ "Why is Chick-fil-A closed on Sunday?" (capture
 *   2026-07-15).
 * - Coffee menu page (capture 2026-11-14).
 *
 * Corrected vs the old post: opening time is 6:30 a.m. (was 6:00); Chicken
 * Biscuit 460 cal (was 450); Chicken, Egg & Cheese Biscuit 550 (was 580);
 * Bacon, Egg & Cheese Biscuit 420 (was 470); Sausage, Egg & Cheese Biscuit 620
 * (was 590); Hash Brown Scramble Bowl 470 (was 590) and it does include
 * nuggets/sausage/filet/spicy/bacon options (not just three); Egg White Grill
 * protein 27 g (was 25) and it is served on a classic English muffin (was
 * "multigrain"); Fruit Cup 70 cal medium (was 60); "Greek Yogurt Parfait" is
 * the Berry Parfait (270 cal); Chick-n-Minis come in 4 and 10 count on the
 * nutrition page (6 count removed); added the three egg-and-cheese English
 * muffin sandwiches that the old post omitted.
 *
 * Removed because no official source supports them: every price (Chick-fil-A
 * pages say "Price and availability may vary by location" and publish no
 * prices), the "3,000 restaurants" figure, "10:30 sharp, no exceptions" and
 * sell-out claims, the Spicy Chicken, Egg & Cheese Biscuit, Egg & Cheese
 * Biscuit and Sausage Breakfast Burrito (not on the Dec 2026 nutrition list),
 * the 30-count tray, THRIVE Farmers coffee sourcing, "most popular" and
 * "best in fast food" rankings, and the fake "January 6, 2026" byline date.
 * The 2027 tag was dropped (future year).
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const CHICK_FIL_A_BREAKFAST_BLOG_SLUG = "chick-fil-a-breakfast-menu";

const PUBLISHED_AT = "2026-07-17T16:05:51.732Z";
const UPDATED_AT = "2026-12-09T00:00:00Z";

export const CHICK_FIL_A_BREAKFAST_FAQS: { question: string; answer: string }[] = [
  {
    question: "What time does Chick-fil-A stop serving breakfast?",
    answer:
      "Chick-fil-A serves breakfast until 10:30 a.m., according to its customer support page. Hours can vary by location and on holidays, so check your local restaurant in the app.",
  },
  {
    question: "What time does Chick-fil-A open for breakfast?",
    answer:
      "Chick-fil-A restaurants open at 6:30 a.m., Monday through Saturday, per the company. Some locations keep different hours, and all restaurants are closed on Sunday.",
  },
  {
    question: "Does Chick-fil-A serve breakfast on Sunday?",
    answer:
      "No. Chick-fil-A restaurants are closed on Sunday, a policy founder S. Truett Cathy started in 1946 so employees have a day to rest, be with family or worship if they choose.",
  },
  {
    question: "How many calories are in a Chick-fil-A Chicken Biscuit?",
    answer:
      "The Chick-fil-A Chicken Biscuit has 460 calories and 19 grams of protein. The Spicy Chicken Biscuit has 450 calories and 19 grams of protein.",
  },
  {
    question: "What is the healthiest breakfast at Chick-fil-A?",
    answer:
      "By the numbers, the Egg White Grill has 300 calories and 27 grams of protein, the most protein per calorie of the breakfast sandwiches. The Fruit Cup (70 calories) and Berry Parfait (270 calories) are lighter sides. Ask a doctor or dietitian about your own needs.",
  },
  {
    question: "How much does Chick-fil-A breakfast cost?",
    answer:
      "Chick-fil-A does not publish national prices. Its menu says price and availability may vary by location, so the Chick-fil-A app or your local restaurant's online menu shows the price where you are.",
  },
];

const faqMarkdown = CHICK_FIL_A_BREAKFAST_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** The Chick-fil-A breakfast menu includes the Chicken Biscuit, Spicy Chicken Biscuit, Chick-n-Minis, Egg White Grill, Hash Brown Scramble Burrito and Bowl, egg-and-cheese biscuits and English muffins, Hash Browns, a Fruit Cup and a Berry Parfait. Chick-fil-A serves breakfast until 10:30 a.m., and restaurants open at 6:30 a.m. Monday through Saturday; every restaurant is closed on Sunday. Prices vary by location, so check the Chick-fil-A app for your restaurant.

| Item | Calories | Protein |
| --- | --- | --- |
| Chick-fil-A Chicken Biscuit | 460 | 19 g |
| Spicy Chicken Biscuit | 450 | 19 g |
| Chick-n-Minis (4 count) | 360 | 20 g |
| Chick-n-Minis (10 count) | 910 | 49 g |
| Egg White Grill | 300 | 27 g |
| Chicken, Egg & Cheese Biscuit | 550 | 27 g |
| Bacon, Egg & Cheese Biscuit | 420 | 15 g |
| Sausage, Egg & Cheese Biscuit | 620 | 22 g |
| Chicken, Egg & Cheese Muffin | 410 | 27 g |
| Bacon, Egg & Cheese Muffin | 300 | 16 g |
| Sausage, Egg & Cheese Muffin | 490 | 23 g |
| Hash Brown Scramble Burrito (with nuggets) | 700 | 34 g |
| Hash Brown Scramble Bowl (with nuggets) | 470 | 29 g |
| Hash Browns (small / large) | 270 / 420 | 3 g / 4 g |
| Fruit Cup (small / medium / large) | 60 / 70 / 120 | 1 g |
| Berry Parfait | 270 | 13 g |

*Table: Chick-fil-A breakfast menu with calories and protein, from Chick-fil-A's Nutrition & Allergens page as of December 2026.*

## What's on the Chick-fil-A breakfast menu?

The current menu has five groups of items:

- **Chicken biscuits:** the Chick-fil-A Chicken Biscuit and the Spicy Chicken Biscuit. Each is a breakfast portion of boneless chicken breast, breaded and cooked in 100% refined peanut oil, served on a buttermilk biscuit that Chick-fil-A says is baked fresh at each restaurant.
- **Chick-n-Minis:** Chick-fil-A Nuggets in warm mini yeast rolls brushed with a honey butter spread. The nutrition page lists 4-count and 10-count sizes.
- **Egg sandwiches:** the Egg White Grill, plus chicken, bacon or sausage with egg and cheese on either a biscuit or an English muffin.
- **Hash Brown Scramble:** nuggets (or sausage, grilled filet, spicy chicken or bacon), Hash Browns, scrambled eggs and Monterey Jack and Cheddar cheese, rolled in a flour tortilla as a burrito or served as a bowl, with Jalapeño Salsa.
- **Sides:** Hash Browns (potato medallions cooked in canola oil), the Fruit Cup and the Berry Parfait.

Limited-time breakfast items come and go; check the Chick-fil-A app for what your restaurant is serving.

## What time does Chick-fil-A breakfast end?

Breakfast ends at **10:30 a.m.** Chick-fil-A's customer support page says it serves breakfast until 10:30 a.m. and that restaurants open at 6:30 a.m. Monday through Saturday. It also notes that hours may vary by location and differ on holidays, so the safest check is your local restaurant's page in the app.

| Day | Opens | Breakfast ends |
| --- | --- | --- |
| Monday to Saturday | 6:30 a.m. (most locations) | 10:30 a.m. |
| Sunday | Closed | Closed |

*Table: standard Chick-fil-A breakfast hours per the company's customer support FAQ; individual restaurants may differ.*

## Is Chick-fil-A open for breakfast on Sunday?

No. All Chick-fil-A restaurants are closed on Sunday. The company says founder S. Truett Cathy made that decision in 1946 when he opened his first restaurant in Hapeville, Georgia, so that he and his employees could rest, spend time with family or worship if they choose.

## How much does Chick-fil-A breakfast cost?

Chick-fil-A does not publish a national price list. Its menu pages state that "price and availability may vary by location," because individual restaurants set local prices. To see what a Chicken Biscuit or Chick-n-Minis costs near you, open the [Chick-fil-A menu](https://www.chick-fil-a.com/menu/breakfast) in the app or on the website and pick your restaurant. We removed the prices from the older version of this page because no official source confirms them.

## What is the healthiest Chick-fil-A breakfast?

Going by Chick-fil-A's published numbers:

- **Egg White Grill:** 300 calories and 27 grams of protein. It is grilled chicken with egg whites and American cheese on a toasted English muffin.
- **Bacon, Egg & Cheese Muffin:** also 300 calories, with 16 grams of protein.
- **Hash Brown Scramble Bowl with grilled filet:** 410 calories and 30 grams of protein, or 270 calories without hash browns.
- **Lowest-calorie sides:** Fruit Cup (60 to 120 calories by size) and Berry Parfait (270 calories).

Sodium is worth watching: the Chicken, Egg & Cheese Biscuit lists 1,870 mg and the Spicy Chicken Biscuit 1,570 mg. This is general information, not medical or dietary advice; ask your doctor or a registered dietitian what fits your needs.

## Chicken Biscuit vs Chick-n-Minis: which is bigger?

They are close. A Chicken Biscuit has 460 calories and 19 grams of protein; a 4-count of Chick-n-Minis has 360 calories and 20 grams of protein. The 10-count Chick-n-Minis jumps to 910 calories and 49 grams of protein, which is closer to a shared order than a single breakfast.

## What coffee does Chick-fil-A serve?

The coffee menu lists Hot Coffee, Iced Coffee, Cream Cold Brew and Frosted Coffee, plus seasonal limited-time flavors. Calories range from 0 for plain Hot Coffee to 520 for a Cream Cold Brew, per Chick-fil-A's coffee menu. If coffee is the main reason for your stop, our [Dunkin' vs Starbucks comparison](/compare/dunkin-vs-starbucks) covers the two biggest coffee chains.

## How does Chick-fil-A compare with other chicken chains?

Chick-fil-A is one of the few big chicken chains with a full breakfast menu. For lunch and dinner, see [Chick-fil-A vs Popeyes](/compare/chick-fil-a-vs-popeyes), the [Raising Cane's menu](/blog/raising-canes-menu) and the [Zaxby's menu](/blog/zaxbys-menu). For the wider picture, our roundup of [McDonald's vs Burger King vs Chick-fil-A](/blog/best-fast-food-chains-2026-mcdonalds-vs-burger-king-vs-chick-fil-a) compares the major chains, and [Burger King vs McDonald's](/compare/burger-king-vs-mcdonald-s) covers the two burger giants.

## Frequently asked questions

${faqMarkdown}

## Sources

- [Chick-fil-A: Breakfast menu](https://www.chick-fil-a.com/menu/breakfast)
- [Chick-fil-A: Nutrition & Allergens](https://www.chick-fil-a.com/nutrition-allergens)
- [Chick-fil-A: When does Chick-fil-A breakfast end?](https://www.chick-fil-a.com/customer-support/who-we-are/our-restaurants/what-time-does-chick-fil-a-stop-serving-breakfast)
- [Chick-fil-A: Why is Chick-fil-A closed on Sunday?](https://www.chick-fil-a.com/customer-support/who-we-are/our-culture-and-values/why-is-chick-fil-a-closed-on-sunday)
- [Chick-fil-A: Chicken Biscuit](https://www.chick-fil-a.com/menu/breakfast/chick-fil-a-chicken-biscuit)
- [Chick-fil-A: Spicy Chicken Biscuit](https://www.chick-fil-a.com/menu/breakfast/spicy-chicken-biscuit)
- [Chick-fil-A: Chick-n-Minis](https://www.chick-fil-a.com/menu/breakfast/chick-fil-a-chick-n-minis)
- [Chick-fil-A: Egg White Grill](https://www.chick-fil-a.com/menu/breakfast/egg-white-grill)
- [Chick-fil-A: Hash Brown Scramble Burrito](https://www.chick-fil-a.com/menu/breakfast/hash-brown-scramble-burrito)
- [Chick-fil-A: Coffee menu](https://www.chick-fil-a.com/menu/coffee)
`;

export const CHICK_FIL_A_BREAKFAST_ARTICLE: BlogArticle = {
  id: "blog-chick-fil-a-breakfast",
  slug: CHICK_FIL_A_BREAKFAST_BLOG_SLUG,
  title: "Chick-fil-A Breakfast Menu: Items, Calories and Hours (2026)",
  excerpt:
    "Chick-fil-A serves breakfast until 10:30 a.m., opening at 6:30 a.m. Monday to Saturday (closed Sunday). The menu: Chicken Biscuits, Chick-n-Minis, Egg White Grill, Hash Brown Scramble, egg sandwiches and sides.",
  content: CONTENT,
  category: "food",
  tags: [
    "chick-fil-a breakfast",
    "chick-fil-a breakfast menu",
    "chick-fil-a breakfast hours",
    "chicken biscuit",
    "chick-n-minis",
    "egg white grill",
  ],
  metaTitle: "Chick-fil-A Breakfast Menu & Hours (2026)",
  metaDescription:
    "See the full Chick-fil-A breakfast menu with calories, plus when breakfast ends (10:30 a.m.) and opening hours. Checked against Chick-fil-A, Dec 2026.",
  relatedComparisonSlugs: ["chick-fil-a-vs-popeyes", "dunkin-vs-starbucks", "burger-king-vs-mcdonald-s"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
