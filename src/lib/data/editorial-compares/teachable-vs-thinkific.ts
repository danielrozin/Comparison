import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Teachable vs Thinkific, opened 20 December 2026 (course platforms category, daily build 1).
 * Official sources, read 20 December 2026:
 * - teachable.com/pricing: Starter $39 monthly / $29 a month billed annually, 7.5%
 *   transaction fee, 5 products, 1 admin; Builder $89 / $69, 0% fee, 10 products, 1 admin,
 *   email marketing and affiliate program; Growth $189 / $139, 0% fee, 50 products, 5 admins;
 *   Custom via sales. 7-day free trial, 30-day money-back guarantee, no free plan.
 *   Teachable Payments US card 2.9% + 30 cents, international card 3.9% + 30 cents.
 *   Quizzes on all plans; course
 *   certificates on the Growth plan card (read again 31 December 2026).
 * - thinkific.com/pricing and /pricing/comparison: Start $109 / $82, Grow $219 / $164,
 *   Expand $499 / $374; unlimited courses; admins 2 / 6 / 15; 10,000 current students;
 *   communities 1 / 3 / 10; 30-day free trial, no free plan; Start keeps Thinkific branding;
 *   bulk email to students from Grow; site builder, landing pages, quizzes, certificates and
 *   affiliate reporting on every plan.
 * - support.thinkific.com/hc/en-us/articles/1500012376321: Thinkific Payments US 2.9% + $0.30,
 *   +1.5% international cards, +1% currency conversion.
 * - support.thinkific.com/hc/en-us/articles/360030721393: third-party gateway fee 2.0% (Start),
 *   1.0% (Grow), 0.5% (Expand), none on Plus, first $1M a calendar year, waived on Thinkific Payments.
 * winnerName null; rows tie; the verdict says who should pick which. No affiliate links.
 */

const PUBLISHED = "2026-12-20T00:00:00Z";

const TEACHABLE_PRICING = "https://teachable.com/pricing";
const THINKIFIC_PRICING = "https://www.thinkific.com/pricing/";
const THINKIFIC_PAYMENTS = "https://support.thinkific.com/hc/en-us/articles/1500012376321";
const THINKIFIC_GATEWAY = "https://support.thinkific.com/hc/en-us/articles/360030721393";

const SHORT_ANSWER =
  "Pick Teachable if you sell up to 10 products and want the lowest price with no fee on sales: Builder is $69 a month billed annually with no transaction fee. Pick Thinkific if you need unlimited courses, more admins or a 30-day trial: Start is $82 a month billed annually with unlimited courses and 2 admins. Avoid Teachable Starter ($29 billed annually) once you sell more than about $533 a month, because its 7.5% fee then costs more than moving up to Builder. Prices as of December 2026.";

const PRICE_TABLE = [
  "| Plan level | Teachable | Thinkific |",
  "| --- | --- | --- |",
  "| Entry | Starter: $29 a month billed annually, $39 monthly, 7.5% transaction fee, 5 products | Start: $82 a month billed annually, $109 monthly, unlimited courses |",
  "| Middle | Builder: $69 annually, $89 monthly, 0% fee, 10 products | Grow: $164 annually, $219 monthly, unlimited courses |",
  "| Upper | Growth: $139 annually, $189 monthly, 0% fee, 50 products | Expand: $374 annually, $499 monthly, unlimited courses |",
  "| Top | Custom: priced by sales | Plus: priced by sales |",
  "| Free plan or trial | No free plan; 7-day trial | No free plan; 30-day trial |",
  "",
  "*Table: US list prices per month before tax, December 2026.*",
].join("\n");

const YEAR_TABLE = [
  "| Monthly course sales | Teachable Starter | Teachable Builder | Thinkific Start |",
  "| --- | --- | --- | --- |",
  "| $300 | $618 | $828 | $984 |",
  "| $1,000 | $1,248 | $828 | $984 |",
  "| $5,000 | $4,848 | $828 | $984 |",
  "",
  "*Table: our arithmetic on annual plan prices plus Teachable's 7.5% Starter fee, for 12 months. Card processing of about 2.9% + 30 cents applies on both platforms and is left out.*",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Teachable Builder ($69 a month billed annually) is the cheapest plan here with no platform fee on sales, but it caps you at 10 products and 1 admin.
- Thinkific gives unlimited courses on every plan, starting with Start at $82 a month billed annually, and 2 admins on that plan.
- Teachable Starter charges a 7.5% transaction fee on top of card processing; Teachable Builder and Growth charge 0%.
- Thinkific waives its third-party gateway fee when you use Thinkific Payments. With an outside processor such as Stripe it adds 2.0% on Start, 1.0% on Grow and 0.5% on Expand. PayPal is available from Grow.
- Thinkific's free trial runs 30 days; Teachable's runs 7 days and comes with a 30-day money-back guarantee.

## Prices side by side

${PRICE_TABLE}

## What a year costs at three sales levels

${YEAR_TABLE}

Teachable Starter is cheapest only while sales stay small. Builder costs $40 a month more on annual billing, and 7.5% of $533 is $40, so past roughly $533 a month in sales Builder is the cheaper Teachable plan. On monthly billing the gap is $50, which moves that point to about $667.

## Fees on each sale

Both platforms run their own checkout at 2.9% + 30 cents for a US card. Teachable charges 3.9% + 30 cents for an international card; Thinkific adds 1.5% for international cards and 1% for currency conversion. Both add 0.7% on recurring payments.

Thinkific charges an extra gateway fee only if you connect an outside processor such as Stripe instead of Thinkific Payments: 2.0% on Start, 1.0% on Grow, 0.5% on Expand, on your first $1M of sales in a calendar year. PayPal is available from Grow, not on Start. Teachable Starter's 7.5% comes on top of card processing, and US schools that connect their own Stripe account pay Teachable a 2% integration fee.

## Products, admins and students

Teachable counts products: 5 on Starter, 10 on Builder, 50 on Growth. Thinkific does not cap courses on any plan and allows up to 10,000 current students on Start, Grow and Expand. Admin seats run 1, 1 and 5 on Teachable against 2, 6 and 15 on Thinkific.

## Marketing and community

Teachable lists quizzes on every plan, adds built-in email marketing and an affiliate program from Builder, and names course certificates as a Growth feature. Thinkific includes a site builder, landing pages, email automation, quizzes, certificates and affiliate reporting on every plan, with one community on Start; bulk email to students starts on Grow, and Start keeps Thinkific branding on your school. Teachable's branding can be removed from Growth.

## Who should pick which

- **Pick Teachable Builder if** you sell a handful of courses or downloads, work alone and want the lowest yearly cost with no fee on sales.
- **Pick Thinkific Start if** you plan more than 10 courses, want a second admin, or want a full month to build before you pay.
- **Pick Teachable Starter if** you are testing an idea and expect under about $500 a month in sales.
- **Pick Thinkific Grow if** you need bulk email to students, white-label branding or up to 6 admins.

For the all-in-one option with email funnels and a website, see [Kajabi vs Teachable](/compare/kajabi-vs-teachable) and [Kajabi vs Thinkific](/compare/kajabi-vs-thinkific). For the full cost picture across all three, read [what Teachable, Thinkific and Kajabi cost at your sales level](/blog/teachable-vs-thinkific-vs-kajabi-cost).`;

const BUILT = buildEditorialComparison({
  slug: "teachable-vs-thinkific",
  title: "Teachable vs Thinkific",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Teachable Builder, at $69 a month billed annually with no transaction fee, is the lower-cost pick for a solo creator with up to 10 products. Thinkific Start, at $82 a month billed annually, is the pick for anyone who needs unlimited courses, 2 or more admins or a 30-day trial.\n\nSkip Teachable Starter once monthly sales pass about $533, where its 7.5% fee outweighs the step up to Builder. Prices as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: "2026-12-31T00:00:00Z",
  entities: [
    {
      id: "teachable",
      slug: "teachable",
      name: "Teachable",
      shortDesc: "Course and digital product platform with plans from $29 a month billed annually.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Builder at $69 a month billed annually with 0% transaction fee",
        "Quizzes on every plan, and built-in email marketing from Builder",
        "30-day money-back guarantee",
      ],
      cons: [
        "Starter adds a 7.5% transaction fee on sales",
        "Product caps: 5, 10 and 50 by plan",
        "1 admin on Starter and Builder; 7-day trial",
      ],
      bestFor: "Solo creators with a small catalog",
    },
    {
      id: "thinkific",
      slug: "thinkific",
      name: "Thinkific",
      shortDesc: "Course platform with unlimited courses on every plan, from $82 a month billed annually.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Unlimited courses on every plan",
        "2, 6 or 15 admins by plan",
        "30-day free trial",
      ],
      cons: [
        "Entry plan costs $82 a month billed annually",
        "Extra 2.0% gateway fee on Start with Stripe, and no PayPal until Grow",
        "Start keeps Thinkific branding; bulk email to students from Grow",
      ],
      bestFor: "Growing course businesses and small teams",
    },
  ],
  keyDifferences: [
    { label: "Entry plan, billed annually", entityAValue: "Starter $29 a month + 7.5% fee", entityBValue: "Start $82 a month", winner: "tie" },
    { label: "Lowest plan with no platform fee", entityAValue: "Builder $69 a month", entityBValue: "Start $82 a month on Thinkific Payments", winner: "tie" },
    { label: "Courses or products", entityAValue: "5 / 10 / 50 by plan", entityBValue: "Unlimited on every plan", winner: "tie" },
    { label: "Free trial", entityAValue: "7 days", entityBValue: "30 days", winner: "tie" },
  ],
  attributes: [
    textAttr("price-entry", "Entry plan", "Pricing", "teachable", "thinkific", "Starter: $29 a month billed annually, $39 billed monthly", "Start: $82 a month billed annually, $109 billed monthly"),
    textAttr("price-mid", "Middle plan", "Pricing", "teachable", "thinkific", "Builder: $69 a month billed annually, $89 billed monthly", "Grow: $164 a month billed annually, $219 billed monthly"),
    textAttr("price-upper", "Upper plan", "Pricing", "teachable", "thinkific", "Growth: $139 a month billed annually, $189 billed monthly", "Expand: $374 a month billed annually, $499 billed monthly"),
    textAttr("platform-fee", "Platform fee on sales", "Fees", "teachable", "thinkific", "7.5% on Starter, 0% on Builder and Growth with Teachable Payments", "None on Thinkific Payments; 2.0% / 1.0% / 0.5% with an outside processor"),
    textAttr("card-fee", "US card processing", "Fees", "teachable", "thinkific", "2.9% + 30 cents", "2.9% + $0.30"),
    textAttr("products", "Courses or products", "Limits", "teachable", "thinkific", "5 on Starter, 10 on Builder, 50 on Growth", "Unlimited"),
    textAttr("admins", "Admins", "Limits", "teachable", "thinkific", "1 on Starter and Builder, 5 on Growth", "2 on Start, 6 on Grow, 15 on Expand"),
    textAttr("trial", "Trial", "Pricing", "teachable", "thinkific", "7 days, 30-day money-back guarantee", "30 days"),
  ],
  faqs: [
    {
      question: "Is Teachable or Thinkific cheaper?",
      answer:
        "Teachable is cheaper at list price. Teachable Builder is $69 a month billed annually with no transaction fee, while Thinkific Start is $82 a month billed annually. Teachable Starter is $29 a month billed annually but adds a 7.5% fee on every sale, as of December 2026.",
    },
    {
      question: "Does Teachable charge transaction fees?",
      answer:
        "Only on Starter, which charges 7.5% per sale. Builder and Growth charge 0% when you use Teachable Payments. Card processing through it is 2.9% + 30 cents for a US card on every plan.",
    },
    {
      question: "Does Thinkific charge transaction fees?",
      answer:
        "Not when you use Thinkific Payments, which charges 2.9% + $0.30 for a US card. If you connect an outside processor such as Stripe instead, Thinkific adds a gateway fee of 2.0% on Start, 1.0% on Grow and 0.5% on Expand, on your first $1M of sales in a calendar year. PayPal is available from Grow.",
    },
    {
      question: "Do Teachable and Thinkific have free plans?",
      answer:
        "No. Neither lists a free plan. Teachable offers a 7-day free trial and a 30-day money-back guarantee; Thinkific offers a 30-day free trial.",
    },
    {
      question: "How many courses can I sell on Teachable and Thinkific?",
      answer:
        "Teachable allows 5 products on Starter, 10 on Builder and 50 on Growth. Thinkific allows unlimited courses on every plan, and up to 10,000 current students on Start, Grow and Expand.",
    },
    {
      question: "When should I move from Teachable Starter to Builder?",
      answer:
        "At about $533 a month in sales on annual billing. Builder costs $40 a month more than Starter, and Starter's 7.5% fee on $533 is about $40. On monthly billing the gap is $50, so the switch point is about $667 a month.",
    },
  ],
  relatedComparisons: [
    { slug: "kajabi-vs-teachable", title: "Kajabi vs Teachable", category: "software" },
    { slug: "kajabi-vs-thinkific", title: "Kajabi vs Thinkific", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Teachable Builder for the lowest fee-free price on a small catalog; Thinkific for unlimited courses, more admins and a 30-day trial.",
    keyFact: "Teachable Builder is $69 a month billed annually with 0% transaction fee; Thinkific Start is $82 with unlimited courses.",
  },
  citationStats: {
    sourceCount: 4,
    dataPointCount: 24,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-31",
    sources: [
      { name: "Teachable: Plans and pricing comparison", url: TEACHABLE_PRICING },
      { name: "Thinkific: Pricing", url: THINKIFIC_PRICING },
      { name: "Thinkific Help: Thinkific Payments countries and fees", url: THINKIFIC_PAYMENTS },
      { name: "Thinkific Help: How much does Thinkific cost?", url: THINKIFIC_GATEWAY },
    ],
  },
  resources: [
    { type: "external", label: "Teachable: Plans and pricing comparison", url: TEACHABLE_PRICING, description: "Starter $29 / $39 with 7.5% fee, Builder $69 / $89, Growth $139 / $189; product and admin limits; 7-day trial." },
    { type: "external", label: "Thinkific: Pricing", url: THINKIFIC_PRICING, description: "Start $82 / $109, Grow $164 / $219, Expand $374 / $499; unlimited courses; 30-day trial." },
    { type: "external", label: "Thinkific Help: Thinkific Payments countries and fees", url: THINKIFIC_PAYMENTS, description: "US cards 2.9% + $0.30, +1.5% international, +1% currency conversion." },
    { type: "external", label: "Thinkific Help: How much does Thinkific cost?", url: THINKIFIC_GATEWAY, description: "Third-party gateway fee 2.0% Start, 1.0% Grow, 0.5% Expand; waived on Thinkific Payments." },
  ],
  metaTitle: "Teachable vs Thinkific: Prices and Fees",
});

BUILT.metadata.metaDescription =
  "Teachable vs Thinkific in December 2026: plan prices from $29 and $82 a month, the 7.5% Starter fee, course limits, admins and trials compared.";

export const TEACHABLE_VS_THINKIFIC: EditorialComparison = BUILT;
