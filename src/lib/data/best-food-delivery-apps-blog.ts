/**
 * Repo override for /blog/best-food-delivery-apps-2026-a-complete-comparison.
 * The URL stays; the repo copy replaces the DB row.
 *
 * Checked on 8 December 2026 (US terms):
 * - DashPass: DoorDash's own App Store listing (price, 30-day trial, benefits).
 *   doordash.com help pages returned 403 to automated fetches.
 * - Uber One: uber.com/us/en/u/uber-one (official) and Uber Eats App Store listing.
 * - Grubhub+: Grubhub's App Store listing (price, trial, $50+ no-fee orders) and
 *   Wonder's 31 Jul 2026 release on the "Eat the Fees" benefit.
 * - Instacart+: instacart.com/instacart-plus (official).
 * - Amazon's Grubhub+ page (updated May 2025): Prime offer no longer available.
 * - Uber investor release (May 2024): Uber Eats powers Instacart restaurant delivery.
 * Corrected: "Uber Pass" is Uber One; Grubhub+ is no longer free with Amazon Prime;
 *   Instacart restaurant delivery is powered by Uber Eats; Grubhub now waives
 *   delivery and service fees on $50+ restaurant orders for everyone.
 * Removed as unsourced or unverifiable: market-share percentages (the press
 *   sources named no data provider), restaurant counts, "fast/very fast" speed
 *   ratings, the DashPass and Uber One $96 annual prices and the Grubhub+ $12
 *   minimum (not stated on any official page reached), generic fee ranges,
 *   "Lyft Food", Relay and Toast Takeout, Gopuff, Lyft Go, and the trends section.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const BEST_FOOD_DELIVERY_BLOG_SLUG = "best-food-delivery-apps-2026-a-complete-comparison";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-03-29T14:12:55.643Z";
const UPDATED_AT = "2026-12-08T00:00:00Z";

const DOORDASH_APP = "https://apps.apple.com/us/app/doordash-food-delivery/id719972451";
const UBER_ONE = "https://www.uber.com/us/en/u/uber-one/";
const UBER_EATS_APP = "https://apps.apple.com/us/app/uber-eats-food-delivery/id1058959277";
const GRUBHUB_APP = "https://apps.apple.com/us/app/-/id302920553";
const GRUBHUB_EAT_THE_FEES =
  "https://about.wonder.com/news/details/2026/The-Product-Dish-Building-the-Experience-Behind-Our-Eat-the-Fees-Benefit-2026-Q_4j4lTuB0/default.aspx";
const INSTACART_PLUS = "https://www.instacart.com/instacart-plus";
const AMAZON_GRUBHUB = "https://www.aboutamazon.com/news/retail/amazon-prime-grubhub";
const UBER_INSTACART =
  "https://investor.uber.com/news-events/news/press-release-details/2024/Uber-Eats-to-Power-Restaurant-Delivery-on-Instacart/default.aspx";

export const BEST_FOOD_DELIVERY_FAQS: { question: string; answer: string }[] = [
  {
    question: "What is the best food delivery app?",
    answer:
      "For restaurant meals, the best app is the one with the most restaurants you like near you, because DoorDash DashPass, Uber One and Grubhub+ all cost $9.99 a month. Uber One adds 5% back on Uber rides, and Grubhub charges no delivery or service fees on restaurant orders over $50. For groceries, Instacart+ has a $10 minimum for $0 delivery.",
  },
  {
    question: "How much do DashPass, Uber One, Grubhub+ and Instacart+ cost?",
    answer:
      "Each costs $9.99 a month in the US as of December 2026. Instacart+ also lists a $99 annual plan. DashPass and Grubhub+ offer a 30-day free trial, Uber One a 4-week trial for eligible first-time members, and Instacart+ a 14-day trial.",
  },
  {
    question: "What are the best alternatives to Uber Eats?",
    answer:
      "DoorDash and Grubhub are the main US alternatives for restaurant delivery. Instacart covers groceries, and its restaurant delivery is powered by Uber Eats.",
  },
  {
    question: "Is Grubhub+ still free with Amazon Prime?",
    answer:
      "No. Amazon says the Grubhub+ offer for Prime members is no longer available. Grubhub+ costs $9.99 a month after a 30-day free trial.",
  },
  {
    question: "Which delivery membership is best for groceries?",
    answer:
      "Instacart+ has the lowest published grocery minimum: $0 delivery fees on grocery and retail orders of $10 or more ($35 at Costco). Uber One gives 5% off grocery orders over $35 at participating stores, and DashPass covers eligible grocery orders too.",
  },
];

const FAQ_SECTION = BEST_FOOD_DELIVERY_FAQS.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** There is no single best food delivery app for everyone: DoorDash, Uber Eats and Grubhub memberships all cost $9.99 a month, so the best choice is the app with the most restaurants you want near you. The differences that matter are in the perks: Uber One adds 5% back on Uber rides, Grubhub waives delivery and service fees on restaurant orders over $50 even without a membership, and Instacart+ is built for groceries with $0 delivery from a $10 order.

| | DoorDash DashPass | Uber One (Uber Eats) | Grubhub+ | Instacart+ |
| --- | --- | --- | --- | --- |
| Monthly price | $9.99 | $9.99 | $9.99 | $9.99 (or $99/yr) |
| Free trial | 30 days | 4 weeks (eligible first-time members) | 30 days | 14 days |
| $0 delivery fee | Eligible orders from DashPass stores | Orders over the storefront minimum, within at least 3 miles | Eligible orders that meet the subtotal minimum | Grocery $10+, Costco $35+, restaurants $25+ |
| Discounts | Up to 10% off eligible orders | Up to 10% off non-grocery orders over $15; 5% off grocery orders over $35 | Lower service fees on eligible orders | Service fees still apply |
| Extras | 5% DoorDash credit back on eligible pickup orders | 5% back on Uber rides as Uber One credits | No delivery or service fees on $50+ restaurant orders (all customers) | Peacock included; share benefits with family |

*Table: US membership terms as stated by each company in its app listing or membership page, checked December 2026. Minimums and eligible stores vary by location; check the app before you order.*

## Which food delivery app is best for restaurant meals?

DoorDash and Uber Eats price their memberships the same, at $9.99 a month, and both advertise $0 delivery fees and up to 10% off eligible orders. That makes restaurant selection where you live the deciding factor. Open both apps at your address and compare the restaurants you actually order from. Our [DoorDash vs Uber Eats comparison](/compare/doordash-vs-uber-eats) goes through the two side by side.

Choose by the perk that fits you:

- **You also ride with Uber:** Uber One is the only one of the four that pays you back on rides (5% as Uber One credits). If you are deciding between ride apps too, see [Uber vs Lyft](/compare/lyft-vs-uber).
- **You place large group orders:** Grubhub says it charges no delivery or service fees on restaurant orders over $50, for members and non-members alike, and combined carts in group orders count toward the $50.
- **You often pick up:** DashPass gives 5% DoorDash credit back on eligible pickup orders.

## Which app is best for grocery delivery?

Instacart+ has the clearest grocery terms of the four: $0 delivery fees on grocery and retail orders of $10 or more, or $35 or more at Costco, for $9.99 a month or $99 a year. Instacart notes that service fees still apply. The membership also includes Peacock and lets you add family members to share benefits.

Uber One gives 5% off grocery orders over $35 at participating stores, and DashPass applies to eligible grocery orders. If you are weighing Instacart against Amazon's grocery service, read [Amazon Fresh vs Instacart](/compare/amazon-fresh-vs-instacart).

## Can you order restaurant food on Instacart?

Yes. Uber announced in May 2024 that restaurant delivery inside the Instacart app is powered by Uber Eats. Instacart+ members get $0 delivery fees on eligible restaurant orders of $25 or more; service fees apply.

## Is a delivery membership worth $9.99 a month?

Only if the delivery fees it removes add up to more than $9.99 in a month. Check the delivery fee your app shows on a typical order and multiply by how many times a month you order. Every membership in the table renews automatically, and all four offer a free trial (Uber One's is for eligible first-time members), so you can test one on your real orders before paying.

If you mostly cook but want help with planning, a meal kit is a different trade-off; see [HelloFresh vs Home Chef](/compare/hellofresh-vs-home-chef).

## Did Grubhub+ stop being free with Amazon Prime?

Yes. Amazon's page on the offer now says the Grubhub+ offer for Prime members is no longer available. Grubhub's app listing says Grubhub+ is $9.99 a month after a 30-day free trial.

All current figures in one place: see the [AversusB December 2026 price check](/blog/consumer-price-check-december-2026) for streaming, delivery and savings prices side by side.

## Frequently asked questions

${FAQ_SECTION}

## Sources

- [DoorDash: App Store listing (DashPass terms)](${DOORDASH_APP})
- [Uber: Uber One membership](${UBER_ONE})
- [Uber Eats: App Store listing (Uber One terms)](${UBER_EATS_APP})
- [Grubhub: App Store listing (Grubhub+ terms)](${GRUBHUB_APP})
- [Wonder: Building Grubhub's Eat the Fees benefit (July 2026)](${GRUBHUB_EAT_THE_FEES})
- [Instacart: Instacart+ membership](${INSTACART_PLUS})
- [Amazon: Grubhub+ for Prime members (offer ended)](${AMAZON_GRUBHUB})
- [Uber Investor Relations: Uber Eats to power restaurant delivery on Instacart (May 2024)](${UBER_INSTACART})
`;

export const BEST_FOOD_DELIVERY_ARTICLE: BlogArticle = {
  id: "blog-best-food-delivery-apps",
  slug: BEST_FOOD_DELIVERY_BLOG_SLUG,
  title: "Best Food Delivery Apps 2026: DoorDash, Uber Eats, Grubhub and Instacart Compared",
  excerpt:
    "DashPass, Uber One and Grubhub+ each cost $9.99 a month, so restaurant choice near you decides. Compare trials, $0 delivery rules and perks, checked December 2026.",
  content: CONTENT,
  category: "food",
  tags: ["food delivery", "food delivery apps", "DoorDash", "Uber Eats", "Grubhub", "Instacart", "DashPass", "Uber One"],
  metaTitle: "Best Food Delivery Apps 2026 Compared",
  metaDescription:
    "Compare DoorDash DashPass, Uber One, Grubhub+ and Instacart+ prices, free trials and $0 delivery rules for 2026. See which app fits how you order.",
  relatedComparisonSlugs: ["doordash-vs-uber-eats", "amazon-fresh-vs-instacart", "lyft-vs-uber"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
