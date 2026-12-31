import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Squarespace vs Wix, rebuilt 27 December 2026 (daily build 8) and taken off the
 * thin-page noindex list. 2,400 US searches a month, KD 35 (Semrush, 26 Dec 2026).
 * The database page gave several prices for the same plans ($14 and $16 starts,
 * plan names Squarespace no longer uses) and template counts with no source.
 * Publish date kept from the live page.
 * Sources, read 23-27 December 2026:
 * - squarespace.com/pricing: Basic $19, Core $29, Plus $49, Advanced $99 a month billed
 *   yearly, $25, $39, $65, $139 billed monthly; 14-day free trial; free custom domain for a
 *   year on annual plans.
 * - support.squarespace.com transaction fees: Basic 2% (physical) and 7% (digital); Core 0%
 *   and 5%; Plus 0% and 1%; Advanced 0%. Card processing 2.9% + $0.30 on Basic and Core.
 * - wix.com/blog/how-much-is-a-wix-website (16 Dec 2026): Light $17, Core $29, Business $39,
 *   Business Elite $159 a month billed yearly; $24, $36, $46, $172 monthly; storage 2 GB,
 *   50 GB, 100 GB, unlimited; free plan 500 MB with Wix ads and no payments.
 * - wix.com/blog/can-i-sell-products-with-wix (16 Dec 2026): selling from Core; Wix Payments
 *   2.9% + $0.30; no per-product fees.
 * - wix.com/plans: free domain voucher for a year with the first Premium plan; 14-day
 *   money-back guarantee.
 * Read again 31 December 2026: prices and fees hold. Squarespace has "no caps on your bandwidth or
 * storage usage" (squarespace.com/pricing), so Wix no longer gets credit for storage. Wix's own words
 * are "no per-product fees", so the table says that and not "no Wix fee".
 */

const PUBLISHED = "2026-03-29T10:36:19.701Z";
const UPDATED = "2026-12-31T00:00:00Z";

const SQ_PRICING = "https://www.squarespace.com/pricing";
const SQ_FEES = "https://support.squarespace.com/hc/en-us/articles/27853679334157-Transaction-fees-and-payment-processing-rates";
const WIX_COST = "https://www.wix.com/blog/how-much-is-a-wix-website";
const WIX_SELL = "https://www.wix.com/blog/can-i-sell-products-with-wix";
const WIX_PLANS = "https://www.wix.com/plans";

const SHORT_ANSWER =
  "Pick Wix if you want to start free or pay the least: it has a free plan, and Light costs $17 a month billed yearly against $19 for Squarespace Basic. Pick Squarespace if you want to sell on the cheapest plan: Basic can take payments for a 2% fee, while Wix needs Core at $29. Both charge 2.9% + $0.30 per card payment. US prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Squarespace: Basic $19, Core $29, Plus $49, Advanced $99 a month billed yearly.
- Wix: Light $17, Core $29, Business $39, Business Elite $159 a month billed yearly, plus a free plan.
- Paying month to month costs more on both: $25 to $139 on Squarespace, $24 to $172 on Wix.
- Squarespace Basic adds a 2% fee on sales and 7% on digital products. From Core up, physical sales carry no Squarespace fee.
- Wix lets you sell from Core and charges no per-product fee.

## What each plan costs

| Plan level | Squarespace | Wix |
| --- | --- | --- |
| Free | none (14-day trial) | Free plan, with Wix ads |
| Entry | Basic $19 ($25 monthly) | Light $17 ($24 monthly) |
| Mid | Core $29 ($39 monthly) | Core $29 ($36 monthly) |
| Higher | Plus $49 ($65 monthly) | Business $39 ($46 monthly) |
| Top | Advanced $99 ($139 monthly) | Business Elite $159 ($172 monthly) |

*Table: per month billed yearly, monthly billing in brackets. US prices, December 2026, before tax.*

## Selling online

- **Squarespace** lets every plan sell. Basic takes 2% of physical sales and 7% of digital ones; Core takes 0% and 5%; Plus 0% and 1%; Advanced nothing.
- **Wix** starts selling at Core. Free and Light can't take payments. Wix charges no per-product fee.
- **Card processing** is 2.9% + $0.30 on both at the lower plans. Squarespace drops it to 2.7% on Plus and 2.5% on Advanced.

## Who should pick which

- **Pick Wix if** you want a free site to start with or the lowest paid price.
- **Pick Squarespace if** you want to sell from the cheapest plan, or sell courses and memberships on Plus or Advanced where its fee on digital sales is lowest.

See also [Hostinger vs Squarespace](/compare/hostinger-vs-squarespace), [Hostinger vs Wix](/compare/hostinger-vs-wix) and [WordPress vs Wix](/compare/wordpress-vs-wix).`;

const BUILT = buildEditorialComparison({
  slug: "squarespace-vs-wix",
  title: "Squarespace vs Wix",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Wix is the better start for a simple site: it's free to begin and $17 a month on Light. Squarespace is the better pick for a small shop on a budget, because Basic at $19 can take payments and Wix only sells from Core at $29.\n\nUS prices billed yearly, December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: "squarespace",
      slug: "squarespace",
      name: "Squarespace",
      shortDesc: "Website builder with Basic, Core, Plus and Advanced plans; from $19 a month billed yearly (December 2026).",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "Every plan can sell",
        "No fee on physical sales from Core up",
        "Free custom domain for a year on annual plans",
      ],
      cons: [
        "No free plan, only a 14-day trial",
        "2% fee on sales on Basic, 7% on digital products",
      ],
      bestFor: "Small shops and creators selling courses or memberships",
    },
    {
      id: "wix",
      slug: "wix",
      name: "Wix",
      shortDesc: "Website builder with a free plan and Light, Core, Business and Business Elite; from $17 a month billed yearly (December 2026).",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "Free plan to start",
        "Light is $17 a month billed yearly",
        "No per-product fees when you sell",
      ],
      cons: [
        "Free plan shows Wix ads and has no custom domain",
        "Selling starts at Core, $29 a month",
      ],
      bestFor: "Simple sites on the smallest budget",
    },
  ],
  keyDifferences: [
    { label: "Cheapest paid plan (yearly)", entityAValue: "Basic $19 a month", entityBValue: "Light $17 a month", winner: "tie" },
    { label: "Free plan", entityAValue: "No, 14-day trial", entityBValue: "Yes, with Wix ads", winner: "tie" },
    { label: "Cheapest plan that sells", entityAValue: "Basic $19 (2% fee)", entityBValue: "Core $29 (no per-product fee)", winner: "tie" },
    { label: "Card processing", entityAValue: "2.9% + $0.30 (lower on Plus and Advanced)", entityBValue: "2.9% + $0.30", winner: "tie" },
  ],
  attributes: [
    textAttr("entry", "Entry plan", "Pricing", "squarespace", "wix", "Basic $19 yearly, $25 monthly", "Light $17 yearly, $24 monthly"),
    textAttr("core", "Core plan", "Pricing", "squarespace", "wix", "$29 yearly, $39 monthly", "$29 yearly, $36 monthly"),
    textAttr("top", "Top plan", "Pricing", "squarespace", "wix", "Advanced $99 yearly, $139 monthly", "Business Elite $159 yearly, $172 monthly"),
    textAttr("free", "Free option", "Pricing", "squarespace", "wix", "14-day trial", "Free plan, 500 MB, Wix ads"),
    textAttr("sell", "Selling", "Ecommerce", "squarespace", "wix", "Every plan", "Core and up"),
    textAttr("fees", "Platform fee on sales", "Ecommerce", "squarespace", "wix", "Basic 2%, Core and up 0% (physical)", "None per product"),
    textAttr("domain", "Free domain", "Extras", "squarespace", "wix", "One year on annual plans", "One-year voucher with first Premium plan"),
  ],
  faqs: [
    {
      question: "Is Wix cheaper than Squarespace?",
      answer:
        "At the entry level, yes: Wix Light is $17 a month billed yearly and Squarespace Basic is $19. Both Core plans are $29. Wix also has a free plan, with Wix ads and no custom domain. Prices as of December 2026.",
    },
    {
      question: "Which is better for selling online?",
      answer:
        "Squarespace lets you sell from Basic at $19 a month but takes 2% of each sale there. Wix needs Core at $29 to take payments and charges no per-product fee. Card processing is 2.9% + $0.30 on both at those plans.",
    },
    {
      question: "Does Squarespace have a free plan?",
      answer: "No. Squarespace has a 14-day free trial. Wix has a free plan with 500 MB of storage, Wix ads and a wixsite.com address.",
    },
    {
      question: "Do Squarespace and Wix include a free domain?",
      answer:
        "Yes, for a year. Squarespace includes one with annual plans. Wix gives a one-year domain voucher with your first Premium plan, to redeem within 60 days.",
    },
    {
      question: "How much more is monthly billing?",
      answer:
        "Squarespace Basic is $25 month to month against $19 billed yearly. Wix says monthly billing costs $84 more a year on Light, Core and Business, and $156 more on Business Elite.",
    },
  ],
  relatedComparisons: [
    { slug: "hostinger-vs-squarespace", title: "Hostinger vs Squarespace", category: "software" },
    { slug: "hostinger-vs-wix", title: "Hostinger vs Wix", category: "software" },
    { slug: "wordpress-vs-wix", title: "WordPress vs Wix", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Wix for a free or cheapest start; Squarespace for selling on the cheapest plan.",
    keyFact: "Wix Light $17 and Squarespace Basic $19 a month billed yearly; only Squarespace's entry plan can sell.",
  },
  citationStats: {
    sourceCount: 5,
    dataPointCount: 32,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-31",
    sources: [
      { name: "Squarespace: Pricing", url: SQ_PRICING },
      { name: "Squarespace Help: Transaction fees and payment processing rates", url: SQ_FEES },
      { name: "Wix Blog: How much is a Wix website", url: WIX_COST },
      { name: "Wix Blog: Can I sell products with Wix", url: WIX_SELL },
      { name: "Wix: Premium plans", url: WIX_PLANS },
    ],
  },
  resources: [
    { type: "external", label: "Squarespace: Pricing", url: SQ_PRICING, description: "Basic $19, Core $29, Plus $49, Advanced $99 a month billed yearly; $25 to $139 monthly; 14-day trial." },
    { type: "external", label: "Squarespace Help: Transaction fees and payment processing rates", url: SQ_FEES, description: "Fees on sales by plan; card processing 2.9% + $0.30 on Basic and Core." },
    { type: "external", label: "Wix Blog: How much is a Wix website", url: WIX_COST, description: "Light $17, Core $29, Business $39, Business Elite $159 billed yearly; free plan limits (December 16, 2026)." },
    { type: "external", label: "Wix Blog: Can I sell products with Wix", url: WIX_SELL, description: "Selling from Core; Wix Payments 2.9% + $0.30; no per-product fees." },
    { type: "external", label: "Wix: Premium plans", url: WIX_PLANS, description: "Free domain voucher for a year with the first Premium plan; 14-day money-back guarantee." },
  ],
  metaTitle: "Squarespace vs Wix: Prices and Which to Pick",
});

BUILT.metadata.metaDescription =
  "Squarespace vs Wix at December 2026 US prices: Wix Light $17 vs Squarespace Basic $19 a month, the free plan, selling fees and card rates, and which suits you.";

export const SQUARESPACE_VS_WIX: EditorialComparison = BUILT;
