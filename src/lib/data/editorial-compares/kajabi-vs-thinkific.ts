import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Kajabi vs Thinkific, opened 20 December 2026 (course platforms category, daily build 1).
 * Official sources, read 20 December 2026:
 * - kajabi.com/pricing: Basic $179 / $143 billed annually ($1,716 a year), Growth $249 / $199,
 *   Pro $499 / $399. Products 5 / 50 / unlimited; contacts 2,500 / 25,000 / 100,000; admins
 *   2 / 11 / 26; websites 1 / 1 / 3. Kajabi Payments US card 2.9% / 2.8% / 2.7% + 30 cents;
 *   outside processor 2% / 1% / 0.5% (not PayPal or Kajabi Payments). Unlimited marketing
 *   emails, landing pages and funnels. 14-day trial; 30-day money-back guarantee.
 * - thinkific.com/pricing and /pricing/comparison: Start $109 / $82, Grow $219 / $164, Expand
 *   $499 / $374; unlimited courses; admins 2 / 6 / 15; 10,000 current students; communities
 *   1 / 3 / 10; 30-day trial; email automation, site builder and landing pages on every plan;
 *   bulk email to students from Grow; Start keeps Thinkific branding.
 * - support.thinkific.com/hc/en-us/articles/360030721393: gateway fee 2.0% / 1.0% / 0.5% with
 *   Stripe or PayPal, first $1M a calendar year, waived on Thinkific Payments.
 * - support.thinkific.com/hc/en-us/articles/1500012376321: Thinkific Payments US 2.9% + $0.30.
 * winnerName null; rows tie; the verdict says who should pick which. No affiliate links.
 */

const PUBLISHED = "2026-12-20T00:00:00Z";

const KAJABI_PRICING = "https://kajabi.com/pricing";
const THINKIFIC_PRICING = "https://www.thinkific.com/pricing/";
const THINKIFIC_GATEWAY = "https://support.thinkific.com/hc/en-us/articles/360030721393";
const THINKIFIC_PAYMENTS = "https://support.thinkific.com/hc/en-us/articles/1500012376321";

const SHORT_ANSWER =
  "Pick Thinkific if you sell many courses and want the lower bill: Start is $82 a month billed annually with unlimited courses and a 30-day trial. Pick Kajabi if your business runs on an email list and funnels: Basic is $143 a month billed annually with unlimited marketing emails, landing pages and funnels, but only 5 products and 2,500 contacts. The gap is $732 a year at list price, as of December 2026.";

const PRICE_TABLE = [
  "| Plan level | Kajabi | Thinkific |",
  "| --- | --- | --- |",
  "| Entry | Basic: $143 a month billed annually, $179 monthly | Start: $82 annually, $109 monthly |",
  "| Middle | Growth: $199 annually, $249 monthly | Grow: $164 annually, $219 monthly |",
  "| Upper | Pro: $399 annually, $499 monthly | Expand: $374 annually, $499 monthly |",
  "| Products or courses | 5 / 50 / unlimited | Unlimited on every plan |",
  "| Admins | 2 / 11 / 26 | 2 / 6 / 15 |",
  "| Trial | 14 days | 30 days |",
  "",
  "*Table: US list prices per month before tax, December 2026. Neither lists a free plan.*",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Thinkific Start costs $61 a month less than Kajabi Basic on annual billing ($82 against $143).
- Thinkific allows unlimited courses on every plan; Kajabi allows 5 products on Basic and 50 on Growth.
- Kajabi caps contacts at 2,500, 25,000 and 100,000 by plan; Thinkific allows up to 10,000 current students on Start, Grow and Expand.
- Both waive their extra processor fee on their own checkout, and both charge 2%, 1% or 0.5% by plan if you use an outside processor instead.
- At the top end the monthly prices meet: Kajabi Pro and Thinkific Expand are both $499 billed monthly.

## Prices and limits side by side

${PRICE_TABLE}

## Email and funnels

This is the real difference. Kajabi includes unlimited marketing emails, landing pages and funnels on every plan, with no per-email charge, so it can replace a separate email tool. Its price rises with your list: 2,500 contacts on Basic, 25,000 on Growth, 100,000 on Pro, or 25,000 more for $125 a month.

Thinkific includes a site builder, landing pages and email automation with ready-made sequences on every plan. Bulk email to students starts on Grow, and Start keeps Thinkific branding on your school. Kajabi Basic also shows its own mark in the footer.

## Fees on each sale

Kajabi Payments charges 2.9% + 30 cents for a US card on Basic, 2.8% on Growth and 2.7% on Pro. Thinkific Payments charges 2.9% + $0.30. Both add 1.5% for international cards, 1% for currency conversion and 0.7% for subscriptions and payment plans. Using an outside processor such as Stripe on Thinkific adds 2.0% on Start, 1.0% on Grow and 0.5% on Expand, on the first $1M of sales a year. PayPal is available from Grow. Kajabi adds the same 2%, 1% or 0.5% for an outside processor, except PayPal.

## Who should pick which

- **Pick Thinkific if** you plan a large catalog, need up to 6 admins at a lower price, or want a month to build before paying.
- **Pick Kajabi if** you sell through email sequences and funnels and want your email list, website and courses in one subscription.
- **Pick Kajabi Growth over Basic if** you need more than 5 products, an affiliate program or more than 2,500 contacts.

Compare the other pairings in [Teachable vs Thinkific](/compare/teachable-vs-thinkific) and [Kajabi vs Teachable](/compare/kajabi-vs-teachable), or see [what all three cost at your sales level](/blog/teachable-vs-thinkific-vs-kajabi-cost).`;

const BUILT = buildEditorialComparison({
  slug: "kajabi-vs-thinkific",
  title: "Kajabi vs Thinkific",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Thinkific Start, at $82 a month billed annually with unlimited courses, is the better value for course-first businesses. Kajabi Basic, at $143 a month billed annually, is worth the extra $732 a year only if you will use its unlimited marketing emails, funnels and website in place of other tools.\n\nPrices as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: "2026-12-31T00:00:00Z",
  entities: [
    {
      id: "kajabi",
      slug: "kajabi",
      name: "Kajabi",
      shortDesc: "All-in-one platform for courses, websites, funnels and email, from $143 a month billed annually.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Unlimited marketing emails, landing pages and funnels",
        "Card processing falls to 2.7% + 30 cents on Pro",
        "11 admins on Growth",
      ],
      cons: [
        "Basic allows 5 products and 2,500 contacts",
        "$61 a month more than Thinkific Start on annual billing",
        "14-day trial",
      ],
      bestFor: "Creators who sell through email funnels",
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
        "Start at $82 a month billed annually",
        "30-day free trial",
      ],
      cons: [
        "Bulk email to students starts on Grow",
        "Start keeps Thinkific branding",
        "2.0% gateway fee on Start with Stripe, and no PayPal until Grow",
      ],
      bestFor: "Course-first businesses with a growing catalog",
    },
  ],
  keyDifferences: [
    { label: "Entry plan, billed annually", entityAValue: "Basic $143 a month", entityBValue: "Start $82 a month", winner: "tie" },
    { label: "Courses or products", entityAValue: "5 / 50 / unlimited", entityBValue: "Unlimited on every plan", winner: "tie" },
    { label: "Marketing email", entityAValue: "Unlimited sends, priced by contacts", entityBValue: "Email automation; bulk email from Grow", winner: "tie" },
    { label: "Free trial", entityAValue: "14 days", entityBValue: "30 days", winner: "tie" },
  ],
  attributes: [
    textAttr("price-entry", "Entry plan", "Pricing", "kajabi", "thinkific", "Basic: $143 a month billed annually, $179 billed monthly", "Start: $82 a month billed annually, $109 billed monthly"),
    textAttr("price-mid", "Middle plan", "Pricing", "kajabi", "thinkific", "Growth: $199 a month billed annually, $249 billed monthly", "Grow: $164 a month billed annually, $219 billed monthly"),
    textAttr("price-upper", "Upper plan", "Pricing", "kajabi", "thinkific", "Pro: $399 a month billed annually, $499 billed monthly", "Expand: $374 a month billed annually, $499 billed monthly"),
    textAttr("outside-fee", "Fee with an outside processor", "Fees", "kajabi", "thinkific", "2% / 1% / 0.5% (not PayPal)", "2.0% / 1.0% / 0.5%; PayPal from Grow"),
    textAttr("card-fee", "US card processing on own checkout", "Fees", "kajabi", "thinkific", "2.9% / 2.8% / 2.7% + 30 cents", "2.9% + $0.30"),
    textAttr("products", "Courses or products", "Limits", "kajabi", "thinkific", "5 / 50 / unlimited", "Unlimited"),
    textAttr("audience", "Audience limit", "Limits", "kajabi", "thinkific", "2,500 contacts on Basic, 25,000 on Growth, 100,000 on Pro", "Up to 10,000 current students"),
    textAttr("admins", "Admins", "Limits", "kajabi", "thinkific", "2 on Basic, 11 on Growth, 26 on Pro", "2 on Start, 6 on Grow, 15 on Expand"),
  ],
  faqs: [
    {
      question: "Is Kajabi or Thinkific cheaper?",
      answer:
        "Thinkific. Thinkific Start is $82 a month billed annually and Kajabi Basic is $143, a difference of $732 a year, as of December 2026. On monthly billing, Kajabi Pro and Thinkific Expand both cost $499.",
    },
    {
      question: "Does Thinkific limit the number of courses?",
      answer:
        "No. Thinkific allows unlimited courses on Start, Grow and Expand, and up to 10,000 current students. Kajabi allows 5 products on Basic, 50 on Growth and unlimited on Pro.",
    },
    {
      question: "Which has better email marketing, Kajabi or Thinkific?",
      answer:
        "Kajabi includes unlimited marketing emails, landing pages and funnels on every plan, priced by contacts. Thinkific includes email automation with pre-built sequences on every plan, and bulk email to students from Grow.",
    },
    {
      question: "What fees do Kajabi and Thinkific charge on sales?",
      answer:
        "On their own checkouts, both charge 2.9% + 30 cents for a US card on the entry plan; Kajabi drops to 2.8% on Growth and 2.7% on Pro. With an outside processor, Kajabi adds 2%, 1% or 0.5% by plan (not PayPal) and Thinkific adds 2.0%, 1.0% or 0.5%. Thinkific offers PayPal from Grow.",
    },
    {
      question: "How long are the Kajabi and Thinkific free trials?",
      answer:
        "Kajabi's free trial is 14 days and Thinkific's is 30 days. Neither lists a free plan; Kajabi also offers a 30-day money-back guarantee.",
    },
  ],
  relatedComparisons: [
    { slug: "teachable-vs-thinkific", title: "Teachable vs Thinkific", category: "software" },
    { slug: "kajabi-vs-teachable", title: "Kajabi vs Teachable", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Thinkific for unlimited courses at a lower price; Kajabi for unlimited marketing email and funnels in one tool.",
    keyFact: "Thinkific Start is $82 a month billed annually with unlimited courses; Kajabi Basic is $143 with 5 products.",
  },
  citationStats: {
    sourceCount: 4,
    dataPointCount: 26,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-31",
    sources: [
      { name: "Kajabi: Pricing", url: KAJABI_PRICING },
      { name: "Thinkific: Pricing", url: THINKIFIC_PRICING },
      { name: "Thinkific Help: How much does Thinkific cost?", url: THINKIFIC_GATEWAY },
      { name: "Thinkific Help: Thinkific Payments countries and fees", url: THINKIFIC_PAYMENTS },
    ],
  },
  resources: [
    { type: "external", label: "Kajabi: Pricing", url: KAJABI_PRICING, description: "Basic $143 / $179, Growth $199 / $249, Pro $399 / $499; products, contacts, admins and processing fees." },
    { type: "external", label: "Thinkific: Pricing", url: THINKIFIC_PRICING, description: "Start $82 / $109, Grow $164 / $219, Expand $374 / $499; unlimited courses; 30-day trial." },
    { type: "external", label: "Thinkific Help: How much does Thinkific cost?", url: THINKIFIC_GATEWAY, description: "Third-party gateway fee 2.0% Start, 1.0% Grow, 0.5% Expand; waived on Thinkific Payments." },
    { type: "external", label: "Thinkific Help: Thinkific Payments countries and fees", url: THINKIFIC_PAYMENTS, description: "US cards 2.9% + $0.30, +1.5% international, +1% currency conversion." },
  ],
  metaTitle: "Kajabi vs Thinkific: Price, Fees and Limits",
});

BUILT.metadata.metaDescription =
  "Kajabi vs Thinkific in December 2026: $143 vs $82 a month billed annually, course and contact limits, email marketing, fees and trials compared.";

export const KAJABI_VS_THINKIFIC: EditorialComparison = BUILT;
