import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * HubSpot vs Zoho CRM. Written 9 December 2026.
 * Prices re-read on 9 December 2026:
 * - HubSpot: hubspot.com/pricing/sales (Free up to 2 users; Starter $20 list with a
 *   new-customer discount from $7; Professional $90 / $100 + $1,500 onboarding;
 *   Enterprise $150 + $3,500 onboarding; credits 500 / 3,000 / 5,000).
 *   The unified hubspot.com/pricing view showed Enterprise at $175/seat in a real
 *   browser earlier the same day (see best-crm-software-blog.ts). Both figures are
 *   shown to the reader; neither is hidden.
 * - Zoho: zoho.com/crm/zohocrm-pricing.html geo-redirects, so USD values were read
 *   from Zoho's own pricing data file that page loads
 *   (zohowebstatic.com/sites/zweb/json/pricing/crm-pricing-val.json): Standard 14/20,
 *   Professional 23/35, Enterprise 40/50, Ultimate 52/65 (yearly/monthly). The page's
 *   INR render matched the same file. Free for 3 users; "save up to 34%" annually.
 *   Zoho trial length is not stated on the pricing page, so no day count is given.
 * winnerName null; all differences tie. dataPointCount 0. No shop link on entities.
 */

const PUBLISHED = "2026-12-09T00:00:00Z";
const SOURCE_DATE = "2026-12-09";

const HUBSPOT = "hubspot";
const ZOHO = "zoho-crm";

const HUBSPOT_PRICING = "https://www.hubspot.com/pricing/sales";
const HUBSPOT_ALL_PRICING = "https://www.hubspot.com/pricing";
const ZOHO_PRICING = "https://www.zoho.com/crm/zohocrm-pricing.html";

const SHORT_ANSWER = `Choose Zoho CRM if price per seat decides it: Zoho CRM Professional is $23 per user per month billed annually, against $90 per seat for HubSpot Sales Hub Professional plus a one-time $1,500 onboarding fee, as of December 2026. Choose HubSpot if you want sales, marketing and service on one platform and value its free plan for up to 2 users; Zoho's free edition covers up to 3 users.`;

const PRICE_TABLE = [
  "| Tier | HubSpot Sales Hub | Zoho CRM |",
  "| --- | --- | --- |",
  "| Free | Free plan, up to 2 users | Free edition, up to 3 users |",
  "| Entry | Starter: $20 list price (new-customer discount from $7) | Standard: $14 annual / $20 monthly |",
  "| Mid | Professional: $90 annual commitment / $100 monthly + $1,500 onboarding | Professional: $23 annual / $35 monthly |",
  "| Upper | Enterprise: from $150 (see note on $175) + $3,500 onboarding | Enterprise: $40 annual / $50 monthly |",
  "| Top | n/a | Ultimate: $52 annual / $65 monthly |",
  "",
  "*Table: US dollar list prices per seat (user) per month, before tax, as of December 2026. \"Annual\" means billed once a year.*",
].join("\n");

const FIVE_SEAT_TABLE = [
  "| Plan (5 seats, annual billing) | Monthly cost | One-time fee |",
  "| --- | --- | --- |",
  "| Zoho CRM Standard | $70 | None listed |",
  "| HubSpot Sales Hub Starter (list price) | $100 | None listed |",
  "| Zoho CRM Professional | $115 | None listed |",
  "| HubSpot Sales Hub Professional | $450 | $1,500 onboarding |",
  "| Zoho CRM Enterprise | $200 | None listed |",
  "| HubSpot Sales Hub Enterprise (at $150) | $750 | $3,500 onboarding |",
  "",
  "*Table: arithmetic on list prices, 5 seats, billed annually, before tax and add-ons, as of December 2026. Not a quote.*",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways.

- Zoho CRM's paid editions run $14 to $52 per user per month billed annually ($20 to $65 billed monthly). HubSpot Sales Hub runs from a $20 Starter list price to $150 or more per seat for Enterprise.
- HubSpot Professional and Enterprise each carry a required one-time onboarding fee ($1,500 and $3,500). Zoho's pricing lists no onboarding fee.
- Both have a free tier: HubSpot for up to 2 users, Zoho for up to 3 users.
- HubSpot's Enterprise price differs between its pricing views: $150 per seat on the Sales Hub pricing, $175 per seat on the all-in-one platform pricing. Ask HubSpot for a quote before you budget for Enterprise.
- Prices are from each vendor's US pricing, read on 9 December 2026. Check the current rates before you choose.

## Prices side by side

${PRICE_TABLE}

Zoho says annual billing saves up to 34%. HubSpot's Professional tier is $90 per seat per month with an annual commitment and $100 paid monthly.

## What 5 seats cost

Both vendors charge per seat, so the gap grows with team size. For a 5-person team on annual billing:

${FIVE_SEAT_TABLE}

## How much does HubSpot Sales Hub cost?

HubSpot's [Sales Hub pricing](${HUBSPOT_PRICING}) lists:

- **Free:** $0 for up to 2 users, no credit card required.
- **Starter:** $20 per seat per month list price. HubSpot shows a discount for new customers only, starting at $7 per seat, so check the current offer.
- **Professional:** $90 per seat per month with an annual commitment, or $100 paid monthly, plus a required one-time Professional Onboarding fee of $1,500.
- **Enterprise:** $150 per seat per month on the Sales Hub pricing, plus a required one-time Enterprise Onboarding fee of $3,500. HubSpot's [all-in-one platform pricing](${HUBSPOT_ALL_PRICING}) has listed Enterprise at $175 per seat, so the two HubSpot figures do not match. Confirm the number in a quote.

Paid plans include HubSpot Credits for AI features: 500 on Starter, 3,000 on Professional and 5,000 on Enterprise. HubSpot prices extra credits at $0.010 each, and unused credits reset monthly. HubSpot prices are in USD and subject to applicable tax. Official site: hubspot.com.

## How much does Zoho CRM cost?

Zoho's [CRM pricing](${ZOHO_PRICING}) lists five editions, per user per month:

| Edition | Billed annually | Billed monthly |
| --- | --- | --- |
| Free | $0, up to 3 users | $0, up to 3 users |
| Standard | $14 | $20 |
| Professional | $23 | $35 |
| Enterprise | $40 | $50 |
| Ultimate | $52 | $65 |

*Table: Zoho CRM US dollar prices, local taxes extra, as of December 2026.*

Zoho says its free edition supports up to 3 users and includes basics such as leads, documents and mobile apps. Paid editions offer a free trial. Zoho shows prices in local currency by region, and local taxes are charged on top. Official site: zoho.com/crm.

## Which should you choose?

| If you... | Choose |
| --- | --- |
| Want the lowest per-seat price on paid plans | Zoho CRM |
| Want a free CRM for a team of 3 | Zoho CRM (free for up to 3 users) |
| Want marketing, sales and service tools from one vendor on one platform | HubSpot |
| Can absorb a one-time onboarding fee of $1,500 or $3,500 | HubSpot Professional or Enterprise |

Both offer a free tier, so run your real pipeline in each before you sign an annual contract.

## Related comparisons

- [HubSpot vs Salesforce vs Pipedrive: CRM pricing and plans](/blog/best-crm-software-2026-hubspot-vs-salesforce-vs-pipedrive)
- [HubSpot vs Salesforce](/compare/hubspot-vs-salesforce)
- [Salesforce vs Zoho](/compare/salesforce-vs-zoho)
- [HubSpot vs Pipedrive](/compare/hubspot-vs-pipedrive)`;

const FAQS = [
  {
    question: "Is Zoho CRM cheaper than HubSpot?",
    answer:
      "Yes, at list prices. As of December 2026, Zoho CRM's paid editions are $14 to $52 per user per month billed annually, while HubSpot Sales Hub runs from a $20 Starter list price to $150 or more per seat for Enterprise. HubSpot Professional and Enterprise also require one-time onboarding fees of $1,500 and $3,500; Zoho lists none.",
  },
  {
    question: "How much does HubSpot Sales Hub cost per user?",
    answer:
      "As of December 2026, Sales Hub Starter lists at $20 per seat per month (HubSpot shows a new-customer discount from $7), Professional is $90 per seat per month with an annual commitment or $100 paid monthly plus a $1,500 onboarding fee, and Enterprise is $150 per seat on the Sales Hub pricing plus a $3,500 onboarding fee. HubSpot's all-in-one platform pricing has listed Enterprise at $175 per seat.",
  },
  {
    question: "How much does Zoho CRM cost per user?",
    answer:
      "As of December 2026, Zoho CRM Standard is $14 per user per month billed annually ($20 monthly), Professional $23 ($35), Enterprise $40 ($50) and Ultimate $52 ($65). Local taxes are extra.",
  },
  {
    question: "Do HubSpot and Zoho CRM have free plans?",
    answer:
      "Yes. HubSpot's free plan covers up to 2 users with no credit card required. Zoho CRM's free edition covers up to 3 users and includes basics such as leads, documents and mobile apps.",
  },
  {
    question: "Why does HubSpot Enterprise show $150 in one place and $175 in another?",
    answer:
      "HubSpot's Sales Hub pricing lists Enterprise at $150 per seat per month, and its all-in-one platform pricing has listed Enterprise at $175 per seat. The two figures do not match, so ask HubSpot for a written quote before you budget. Either way, the required one-time Enterprise Onboarding fee is $3,500.",
  },
  {
    question: "Does HubSpot charge an onboarding fee?",
    answer:
      "On Professional and Enterprise, yes. HubSpot lists a required one-time Professional Onboarding fee of $1,500 and a required one-time Enterprise Onboarding fee of $3,500. No onboarding fee is listed for Free or Starter, and Zoho CRM's pricing lists no onboarding fee.",
  },
];

const VERDICT = `Choose Zoho CRM if you want the lower per-seat price: its Professional edition is $23 per user per month billed annually, against $90 per seat plus a $1,500 onboarding fee for HubSpot Sales Hub Professional. Choose HubSpot if you want sales, marketing and service on one platform and accept its higher seat prices and onboarding fees.

HubSpot's Enterprise price is $150 per seat on its Sales Hub pricing and $175 on its all-in-one platform pricing, so confirm it in a quote. Prices are from each vendor's US pricing, read on 9 December 2026.`;

const BUILT = buildEditorialComparison({
  slug: "hubspot-vs-zoho",
  title: "HubSpot vs Zoho CRM",
  shortAnswer: SHORT_ANSWER,
  verdict: VERDICT,
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: HUBSPOT,
      slug: HUBSPOT,
      name: "HubSpot",
      shortDesc:
        "CRM platform that also sells marketing and service tools. Sales Hub has a free plan for up to 2 users; paid seats run from a $20 Starter list price to $150 or more for Enterprise.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Free plan for up to 2 users, no credit card required",
        "Sales, marketing and service tools sold on one platform",
        "Paid plans include HubSpot Credits for AI features (500 to 5,000 per month)",
      ],
      cons: [
        "Professional is $90 per seat per month (annual commitment) plus a $1,500 onboarding fee",
        "Enterprise adds a required $3,500 onboarding fee",
        "Enterprise is $150 per seat on Sales Hub pricing but $175 on the all-in-one pricing",
      ],
      bestFor: null,
    },
    {
      id: ZOHO,
      slug: ZOHO,
      name: "Zoho CRM",
      shortDesc:
        "CRM from Zoho with a free edition for up to 3 users and paid editions from $14 to $52 per user per month billed annually ($20 to $65 monthly).",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Free edition for up to 3 users",
        "Paid editions from $14 per user per month billed annually",
        "No onboarding fee listed on its pricing",
      ],
      cons: [
        "Monthly billing costs up to 34% more than annual, per Zoho",
        "Local taxes are charged on top of listed prices",
      ],
      bestFor: null,
    },
  ],
  keyDifferences: [
    {
      label: "Free tier",
      entityAValue: "Free plan, up to 2 users",
      entityBValue: "Free edition, up to 3 users",
      winner: "tie",
    },
    {
      label: "Entry paid plan",
      entityAValue: "Starter: $20 per seat list price, new-customer discount from $7",
      entityBValue: "Standard: $14 annual / $20 monthly per user",
      winner: "tie",
    },
    {
      label: "Mid tier",
      entityAValue: "Professional: $90 annual commitment / $100 monthly, plus $1,500 onboarding",
      entityBValue: "Professional: $23 annual / $35 monthly, no onboarding fee listed",
      winner: "tie",
    },
    {
      label: "Upper tier",
      entityAValue: "Enterprise: $150 (Sales Hub pricing) or $175 (all-in-one pricing), plus $3,500 onboarding",
      entityBValue: "Enterprise: $40 annual / $50 monthly. Ultimate: $52 / $65",
      winner: "tie",
    },
  ],
  attributes: [
    textAttr(
      "free-tier",
      "Free tier",
      "Pricing",
      HUBSPOT,
      ZOHO,
      "Free for up to 2 users, no credit card required",
      "Free for up to 3 users",
    ),
    textAttr(
      "entry-price",
      "Entry paid plan",
      "Pricing",
      HUBSPOT,
      ZOHO,
      "Starter: $20 per seat per month list price; new-customer discount from $7",
      "Standard: $14 per user per month billed annually, $20 monthly",
    ),
    textAttr(
      "professional-price",
      "Professional tier",
      "Pricing",
      HUBSPOT,
      ZOHO,
      "$90 per seat per month with annual commitment, $100 monthly",
      "$23 per user per month billed annually, $35 monthly",
    ),
    textAttr(
      "enterprise-price",
      "Enterprise tier",
      "Pricing",
      HUBSPOT,
      ZOHO,
      "$150 per seat on Sales Hub pricing; $175 on all-in-one pricing",
      "$40 per user per month billed annually, $50 monthly",
    ),
    textAttr(
      "onboarding",
      "Onboarding fee",
      "Fees",
      HUBSPOT,
      ZOHO,
      "Required one-time: $1,500 (Professional), $3,500 (Enterprise)",
      "None listed",
    ),
    textAttr(
      "ai-credits",
      "AI credits",
      "Features",
      HUBSPOT,
      ZOHO,
      "HubSpot Credits: 500 (Starter), 3,000 (Professional), 5,000 (Enterprise) per month; extra at $0.010 each",
      "Not compared here",
    ),
  ],
  faqs: FAQS,
  relatedComparisons: [
    { slug: "hubspot-vs-salesforce", title: "HubSpot vs Salesforce", category: "software" },
    { slug: "salesforce-vs-zoho", title: "Salesforce vs Zoho", category: "software" },
    { slug: "hubspot-vs-pipedrive", title: "HubSpot vs Pipedrive", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: null,
    keyFact:
      "As of December 2026, Zoho CRM Professional is $23 per user per month billed annually; HubSpot Sales Hub Professional is $90 per seat with an annual commitment plus a one-time $1,500 onboarding fee.",
  },
  citationStats: {
    sourceCount: 3,
    dataPointCount: 0,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: SOURCE_DATE,
    sources: [
      { name: "HubSpot: Sales Hub pricing (9 December 2026)", url: HUBSPOT_PRICING },
      { name: "HubSpot: all-in-one platform pricing", url: HUBSPOT_ALL_PRICING },
      { name: "Zoho: Zoho CRM pricing and editions (9 December 2026)", url: ZOHO_PRICING },
    ],
  },
  resources: [
    {
      type: "external",
      label: "HubSpot Sales Hub pricing",
      url: HUBSPOT_PRICING,
      description:
        "Free up to 2 users. Starter $20 list (new-customer discount from $7). Professional $90 / $100 plus $1,500 onboarding. Enterprise $150 plus $3,500 onboarding. Credits 500 / 3,000 / 5,000.",
    },
    {
      type: "external",
      label: "HubSpot all-in-one platform pricing",
      url: HUBSPOT_ALL_PRICING,
      description: "Has listed Enterprise at $175 per seat, which does not match the $150 on Sales Hub pricing.",
    },
    {
      type: "external",
      label: "Zoho CRM pricing",
      url: ZOHO_PRICING,
      description:
        "Free up to 3 users. Standard $14 / $20, Professional $23 / $35, Enterprise $40 / $50, Ultimate $52 / $65 per user per month, annual / monthly. Local taxes extra.",
    },
  ],
  metaTitle: "HubSpot vs Zoho CRM",
});

BUILT.metadata.metaDescription =
  "Compare HubSpot and Zoho CRM per-seat prices, free plans and onboarding fees as of December 2026. See which CRM fits your team's budget.";

export const HUBSPOT_VS_ZOHO: EditorialComparison = BUILT;
