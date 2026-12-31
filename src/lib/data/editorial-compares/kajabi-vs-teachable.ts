import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Kajabi vs Teachable, opened 20 December 2026 (course platforms category, daily build 1).
 * Official sources, read 20 December 2026:
 * - kajabi.com/pricing: Basic $179 monthly / $143 a month billed $1,716 a year; Growth $249 /
 *   $199 ($2,388); Pro $499 / $399 ($4,788). Products 5 / 50 / unlimited; contacts 2,500 /
 *   25,000 / 100,000; admins 2 / 11 / 26; websites 1 / 1 / 3; communities 1 / 1 / 3; AI credits
 *   0 / 500 / 1,000. Kajabi Payments US card 2.9% / 2.8% / 2.7% + 30 cents; outside processor
 *   fee 2% / 1% / 0.5% (not PayPal or Kajabi Payments). Unlimited landing pages, funnels and
 *   marketing emails on all plans; affiliate program from Growth; extra contacts 25,000 for $125
 *   a month. 14-day trial, 30-day money-back guarantee, no free plan.
 * - teachable.com/pricing: Starter $39 / $29 (7.5% fee, 5 products, 1 admin),
 *   Builder $89 / $69 (0%, 10 products, 1 admin, affiliate program), Growth $189 /
 *   $139 (0%, 50 products, 5 admins). 7-day trial, 30-day money-back guarantee. Teachable
 *   Payments US 2.9% + 30 cents. Built-in email marketing from Builder.
 * winnerName null; rows tie; the verdict says who should pick which. No affiliate links.
 */

const PUBLISHED = "2026-12-20T00:00:00Z";

const KAJABI_PRICING = "https://kajabi.com/pricing";
const TEACHABLE_PRICING = "https://teachable.com/pricing";

const SHORT_ANSWER =
  "Pick Teachable if you mainly sell courses and want to spend less: Builder is $69 a month billed annually with no transaction fee and 10 products. Pick Kajabi if you want courses, a website, sales funnels and unlimited marketing email in one subscription: Basic is $143 a month billed annually ($1,716 a year) for 5 products and 2,500 contacts. Kajabi Basic costs $888 a year more than Teachable Builder at list price, as of December 2026.";

const PRICE_TABLE = [
  "| Plan level | Kajabi | Teachable |",
  "| --- | --- | --- |",
  "| Entry | Basic: $143 a month billed annually, $179 monthly; 5 products, 2,500 contacts | Starter: $29 annually, $39 monthly; 7.5% transaction fee, 5 products |",
  "| Middle | Growth: $199 annually, $249 monthly; 50 products, 25,000 contacts | Builder: $69 annually, $89 monthly; 0% fee, 10 products |",
  "| Upper | Pro: $399 annually, $499 monthly; unlimited products, 100,000 contacts | Growth: $139 annually, $189 monthly; 0% fee, 50 products |",
  "| Trial | 14 days, 30-day money-back guarantee | 7 days, 30-day money-back guarantee |",
  "",
  "*Table: US list prices per month before tax, December 2026. Neither lists a free plan.*",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Kajabi's cheapest plan, Basic, is $143 a month billed annually. Teachable's cheapest fee-free plan, Builder, is $69.
- Kajabi charges no platform fee when you use Kajabi Payments, and US card processing drops from 2.9% on Basic to 2.8% on Growth and 2.7% on Pro, plus 30 cents.
- Kajabi includes unlimited landing pages, funnels and marketing emails on every plan, priced by contacts: 2,500 on Basic, 25,000 on Growth, 100,000 on Pro.
- Teachable lists built-in email marketing from Builder and prices by products: 5, 10 or 50.
- Kajabi gives 2 admins on Basic; Teachable gives 1 admin until Growth, which has 5.

## Prices side by side

${PRICE_TABLE}

## What the extra money buys on Kajabi

Kajabi sells itself as the whole business in one tool. Every plan includes unlimited landing pages, funnels and marketing emails with no per-email charge, a website and a community. Growth adds live cohort courses, advanced automations, an affiliate program and webhooks; Pro adds a branded app in the App Store, API access, site code editing and 3 websites.

Teachable is narrower. It focuses on selling courses, downloads, coaching and memberships through its own checkout, and adds built-in email marketing and an affiliate program from Builder.

If you already pay for an email tool and a website, Teachable plus those tools may still cost less than Kajabi. If you would otherwise buy them, add their cost to Teachable before you compare.

## Fees on each sale

Both run their own checkout at 2.9% + 30 cents for a US card on the entry plan. Kajabi's rate falls to 2.8% on Growth and 2.7% on Pro. If you use an outside processor other than PayPal, Kajabi adds 2% on Basic, 1% on Growth and 0.5% on Pro. Teachable Starter adds a 7.5% transaction fee; Builder and Growth add none when you use Teachable Payments. US schools that connect their own Stripe account pay a 2% integration fee.

## Limits to watch

Kajabi Basic allows 5 products, the same as Teachable Starter and half of Teachable Builder. They count differently, though: on Kajabi all your downloads together take one product slot, while on Teachable every published download counts. Kajabi also caps contacts: past 2,500 on Basic you upgrade, or on any plan buy 25,000 more for $125 a month.

## Who should pick which

- **Pick Kajabi if** you sell through email sequences and funnels, want your website, emails and courses in one bill, or need several admins.
- **Pick Teachable if** you sell up to 10 courses or downloads, already have a website or email tool, and want the lower monthly bill.
- **Pick Kajabi Growth if** you need more than 5 products and an affiliate program in the same tool as your email list.

See also [Teachable vs Thinkific](/compare/teachable-vs-thinkific), [Kajabi vs Thinkific](/compare/kajabi-vs-thinkific), and [what each platform costs at your sales level](/blog/teachable-vs-thinkific-vs-kajabi-cost).`;

const BUILT = buildEditorialComparison({
  slug: "kajabi-vs-teachable",
  title: "Kajabi vs Teachable",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Teachable Builder, at $69 a month billed annually with no transaction fee, is the better buy for creators who mainly sell courses and already have a website or email tool. Kajabi Basic, at $143 a month billed annually, suits creators who want courses, a website, funnels and unlimited marketing email in one subscription.\n\nPrices as of December 2026.",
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
        "Unlimited landing pages, funnels and marketing emails on every plan",
        "Website and community included",
        "14-day trial and 30-day money-back guarantee",
      ],
      cons: [
        "Basic costs $143 a month billed annually",
        "Basic allows 5 products and 2,500 contacts",
        "Affiliate program starts on Growth",
      ],
      bestFor: "Creators who sell through email funnels and want one tool",
    },
    {
      id: "teachable",
      slug: "teachable",
      name: "Teachable",
      shortDesc: "Course and digital product platform with plans from $29 a month billed annually.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Builder at $69 a month billed annually with 0% transaction fee",
        "Built-in email marketing from Builder",
        "Affiliate program from Builder",
      ],
      cons: [
        "Starter adds a 7.5% transaction fee",
        "1 admin until Growth",
        "7-day trial",
      ],
      bestFor: "Course creators who want a lower monthly bill",
    },
  ],
  keyDifferences: [
    { label: "Lowest plan with no platform fee, billed annually", entityAValue: "Basic $143 a month", entityBValue: "Builder $69 a month", winner: "tie" },
    { label: "Products on that plan", entityAValue: "5", entityBValue: "10", winner: "tie" },
    { label: "Marketing email and funnels", entityAValue: "Unlimited emails, landing pages and funnels", entityBValue: "Built-in email marketing from Builder", winner: "tie" },
    { label: "Free trial", entityAValue: "14 days", entityBValue: "7 days", winner: "tie" },
  ],
  attributes: [
    textAttr("price-entry", "Entry plan", "Pricing", "kajabi", "teachable", "Basic: $143 a month billed annually ($1,716 a year), $179 billed monthly", "Starter: $29 a month billed annually, $39 billed monthly"),
    textAttr("price-mid", "Middle plan", "Pricing", "kajabi", "teachable", "Growth: $199 a month billed annually, $249 billed monthly", "Builder: $69 a month billed annually, $89 billed monthly"),
    textAttr("price-upper", "Upper plan", "Pricing", "kajabi", "teachable", "Pro: $399 a month billed annually, $499 billed monthly", "Growth: $139 a month billed annually, $189 billed monthly"),
    textAttr("platform-fee", "Platform fee on sales", "Fees", "kajabi", "teachable", "None on Kajabi Payments; 2% / 1% / 0.5% with an outside processor", "7.5% on Starter; 0% on Builder and Growth with Teachable Payments"),
    textAttr("card-fee", "US card processing", "Fees", "kajabi", "teachable", "2.9% / 2.8% / 2.7% + 30 cents by plan", "2.9% + 30 cents"),
    textAttr("products", "Products", "Limits", "kajabi", "teachable", "5 on Basic, 50 on Growth, unlimited on Pro", "5 on Starter, 10 on Builder, 50 on Growth"),
    textAttr("admins", "Admins", "Limits", "kajabi", "teachable", "2 on Basic, 11 on Growth, 26 on Pro", "1 on Starter and Builder, 5 on Growth"),
    textAttr("contacts", "Contacts or students", "Limits", "kajabi", "teachable", "2,500 / 25,000 / 100,000", "Unlimited students through Teachable checkout"),
  ],
  faqs: [
    {
      question: "Is Kajabi more expensive than Teachable?",
      answer:
        "Yes. Kajabi Basic is $143 a month billed annually ($1,716 a year) and Teachable Builder is $69 a month billed annually, so Kajabi costs $888 a year more at list price, as of December 2026. Kajabi includes a website, funnels and unlimited marketing email in that price.",
    },
    {
      question: "Does Kajabi charge transaction fees?",
      answer:
        "Not on Kajabi Payments, where US card processing is 2.9% + 30 cents on Basic, 2.8% on Growth and 2.7% on Pro. With an outside processor other than PayPal, Kajabi adds 2% on Basic, 1% on Growth and 0.5% on Pro.",
    },
    {
      question: "Does Teachable charge transaction fees?",
      answer:
        "Only on Starter, at 7.5% per sale. Builder and Growth charge 0% when you use Teachable Payments, which costs 2.9% + 30 cents for a US card.",
    },
    {
      question: "How many products can I sell on Kajabi Basic?",
      answer:
        "Five. Kajabi Growth allows 50 and Pro allows unlimited products. Teachable allows 5 on Starter, 10 on Builder and 50 on Growth.",
    },
    {
      question: "Do Kajabi and Teachable have free trials?",
      answer:
        "Yes. Kajabi offers a 14-day free trial and Teachable a 7-day free trial. Both offer a 30-day money-back guarantee, and neither lists a free plan.",
    },
    {
      question: "Can I send marketing emails from Kajabi and Teachable?",
      answer:
        "Yes on both, though not on Teachable's cheapest plan. Kajabi includes unlimited marketing emails with no per-email charge on every plan, priced by contacts (2,500, 25,000 or 100,000). Teachable lists built-in email marketing from Builder.",
    },
  ],
  relatedComparisons: [
    { slug: "teachable-vs-thinkific", title: "Teachable vs Thinkific", category: "software" },
    { slug: "kajabi-vs-thinkific", title: "Kajabi vs Thinkific", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Teachable for a lower bill when you mainly sell courses; Kajabi for courses, website, funnels and email in one tool.",
    keyFact: "Kajabi Basic is $143 a month billed annually; Teachable Builder is $69 with no transaction fee.",
  },
  citationStats: {
    sourceCount: 2,
    dataPointCount: 26,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-31",
    sources: [
      { name: "Kajabi: Pricing", url: KAJABI_PRICING },
      { name: "Teachable: Plans and pricing comparison", url: TEACHABLE_PRICING },
    ],
  },
  resources: [
    { type: "external", label: "Kajabi: Pricing", url: KAJABI_PRICING, description: "Basic $143 / $179, Growth $199 / $249, Pro $399 / $499; products, contacts, admins, processing fees; 14-day trial." },
    { type: "external", label: "Teachable: Plans and pricing comparison", url: TEACHABLE_PRICING, description: "Starter $29 / $39 with 7.5% fee, Builder $69 / $89, Growth $139 / $189; product and admin limits; 7-day trial." },
  ],
  metaTitle: "Kajabi vs Teachable: Price, Fees and Limits",
});

BUILT.metadata.metaDescription =
  "Kajabi vs Teachable in December 2026: $143 vs $69 a month billed annually, transaction fees, product and contact limits, email and trials compared.";

export const KAJABI_VS_TEACHABLE: EditorialComparison = BUILT;
