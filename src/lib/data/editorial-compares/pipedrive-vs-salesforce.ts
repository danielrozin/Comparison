import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Pipedrive vs Salesforce (Sales Cloud) for a sales team choosing a CRM.
 * Opened 9 December 2026. Slug follows the alphabetical canonical order
 * (sortComparisonSlug); salesforce-vs-pipedrive is the ordering-redirect source.
 * Prices re-read on 9 December 2026 on each vendor's US pricing page, matching
 * src/lib/data/best-crm-software-blog.ts. winnerName null; every row is a tie.
 * dataPointCount stays 0. No shop or buy link is stored on the entities.
 */

const PUBLISHED = "2026-12-09T00:00:00Z";
const SOURCE_DATE = "2026-12-31";

const PIPEDRIVE = "pipedrive";
const SALESFORCE = "salesforce";

const PIPEDRIVE_PRICING = "https://www.pipedrive.com/en/pricing";
const PIPEDRIVE_BILLING = "https://support.pipedrive.com/en/article/how-does-pricing-work-in-pipedrive";
const SALESFORCE_PRICING = "https://www.salesforce.com/sales/pricing/";

const SHORT_ANSWER = `Choose Pipedrive if you want a sales-pipeline CRM at a lower per-seat price: its four plans run $14 to $79 per seat per month billed annually ($24 to $99 billed monthly), with a 14-day free trial and no credit card. Choose Salesforce if you need its wider platform: Starter Suite is $25 per user per month, Pro Suite is $100, and the Core, Advanced and Max editions run $195 to $550 per user per month billed annually, with a 30-day free trial.`;

const PRICE_TABLE = [
  "| Tier | Pipedrive (per seat per month) | Salesforce Sales Cloud (per user per month) |",
  "| --- | --- | --- |",
  "| Free | No free plan. 14-day free trial | Free Suite, $0 for up to 2 users |",
  "| Entry | Lite: $14 billed annually, $24 billed monthly | Starter Suite: $25, billed monthly or annually |",
  "| Mid | Growth: $39 annually, $49 monthly | Pro Suite: $100, billed annually |",
  "| Upper | Premium: $59 annually, $79 monthly | Core: $195, billed annually |",
  "| Top | Ultimate: $79 annually, $99 monthly | Advanced: $395 and Max: $550, billed annually |",
].join("\n");

const CHOOSE_TABLE = [
  "| Situation | Choose Pipedrive if | Choose Salesforce if |",
  "| --- | --- | --- |",
  "| Budget | You want the lower list price at each tier: Growth is $39 per seat per month billed annually | You accept $100 per user per month billed annually for Pro Suite, or $25 for Starter Suite |",
  "| Billing | You want monthly billing on every plan ($24 to $99) | Monthly billing on Starter Suite is enough. Pro Suite, Core, Advanced and Max are listed as billed annually |",
  "| Scope | Your team mainly needs leads, deals, a pipeline, email sync and automations | You want sales, service, marketing and commerce tools in one suite, or Salesforce's higher editions |",
  "| Existing tools | You do not run other Salesforce products | You already run Salesforce products or need Slack and Tableau bundled into the edition |",
].join("\n");

const COST_TABLE = [
  "| Plan | 5 seats per month, billed annually | 5 seats per year |",
  "| --- | --- | --- |",
  "| Pipedrive Lite | $70 | $840 |",
  "| Pipedrive Growth | $195 | $2,340 |",
  "| Salesforce Starter Suite | $125 | $1,500 |",
  "| Salesforce Pro Suite | $500 | $6,000 |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways.

- Both vendors charge per seat (per user) per month, so the total scales with the number of people who log in.
- Pipedrive's paid plans are Lite, Growth, Premium and Ultimate, at $14, $39, $59 and $79 per seat per month billed annually, or $24, $49, $79 and $99 billed monthly. Pipedrive says annual billing saves up to 42%.
- Salesforce Sales Cloud lists Free Suite at $0 for up to 2 users, Starter Suite at $25 (billed monthly or annually), Pro Suite at $100, Core at $195, Advanced at $395 and Max at $550 per user per month, the last four billed annually.
- Prices are in US dollars, as of December 2026, from each vendor's US pricing page. Pipedrive's prices are VAT exclusive. Check the current rates before you choose.

## Which CRM to choose

Choose Pipedrive for a sales-only pipeline CRM at the lower list price. Choose Salesforce when you want a suite that also covers service, marketing and commerce, or when you need its Core, Advanced or Max editions.

${CHOOSE_TABLE}

## Pipedrive vs Salesforce pricing, side by side

${PRICE_TABLE}

List prices in US dollars as of December 2026. "Billed annually" means one payment for the year. Taxes and add-ons are extra.

## What a 5-person team pays

This is arithmetic on the list prices above for 5 seats on annual billing, before tax and add-ons. It is not a quote.

${COST_TABLE}

At the mid tier, Pipedrive Growth for 5 seats is $195 per month and Salesforce Pro Suite is $500 per month on annual billing. On monthly billing, Pipedrive Growth for 5 seats is $245 per month, and Salesforce Starter Suite stays at $125 per month.

## What Pipedrive includes

Pipedrive lists four plans, each with a 14-day free trial and no credit card required.

- Lite ($14 annually, $24 monthly): lead, calendar and pipeline management, AI-powered report creation, 500+ integrations, and meeting intelligence through Pipedrive Nova.
- Growth ($39 annually, $49 monthly): adds full email sync with tracking, automations and nurturing sequences, subscriptions and forecast reports, and a meeting scheduler.
- Premium ($59 annually, $79 monthly): adds lead generation and routing with LeadBooster, custom scoring and company data enrichment, AI-powered multi-email tools, and contracts with e-signatures.
- Ultimate ($79 annually, $99 monthly): adds account security rules and alerts, phone and email data enrichment, a sandbox testing account, and extended phone support.

Pipedrive sells add-ons on any plan, listed as starting from $32.50 for LeadBooster, $16 for Projects, $13.33 for Campaigns, $41 for Web Visitors and $32.50 for Smart Docs. Pipedrive's help center says you are charged per seat whether or not the seat is assigned to a user. Its pricing FAQ says implementation is free on a plan over $400 a year.

## What Salesforce Sales Cloud includes

Salesforce prices Sales Cloud per user, per month, and offers a free 30-day trial of every Sales Cloud edition. The Starter Suite trial covers up to 10 users.

- Free Suite ($0 for up to 2 users): sales, service and email marketing, with a guided setup.
- Starter Suite ($25, billed monthly or annually): lead, account, contact and opportunity management, built-in sales flows and lead routing, AI that syncs emails, events and contacts, and email marketing with analytics. Salesforce says Slack is included at no extra cost.
- Pro Suite ($100, billed annually): everything in Starter, plus more customization and automation, and sales quoting and forecasting.
- Core ($195, billed annually): everything in Pro Suite, plus advanced pipeline management and forecasting, opportunity scoring, conversation intelligence and APIs, with Premier Success, Slack Business+ and Tableau Next. Salesforce lists 500K Flex Credits.
- Advanced ($395, billed annually): adds the security suite (Backup & Recover, Security Center, Data Detect and Archive) and 1 million Flex Credits.
- Max ($550, billed annually): adds Agentforce for Sales, Salesforce Spiff, Sales Planning, Salesforce Maps and Slack Enterprise+, with 2.75 million Flex Credits per org per year.

Salesforce's FAQ says Core replaces Enterprise Edition, Advanced replaces Unlimited Edition, and Max replaces Agentforce 1 Edition. Prices quoted elsewhere under the old Enterprise or Unlimited names are out of date. Salesforce lists add-ons and other products without a price and asks buyers to contact sales.

## How to choose for your situation

- A small sales team that lives in its pipeline and wants monthly billing: start a Pipedrive trial on Lite or Growth.
- A team that wants sales, service and marketing tools in one place at a low entry price: try Salesforce Starter Suite at $25 per user per month.
- A company that needs Salesforce's forecasting, APIs, security suite or AI agents: compare Core, Advanced and Max, all billed annually.
- Either way, both vendors offer a free trial, so run your real pipeline in each before you sign an annual contract.

Comparing HubSpot too? See the HubSpot vs Salesforce and HubSpot vs Pipedrive comparisons, and the three-way CRM pricing guide linked below.`;

const FAQS = [
  {
    question: "Is Pipedrive cheaper than Salesforce?",
    answer:
      "Tier by tier, yes. But Growth, the first Pipedrive plan with email sync, costs $39 billed annually, more than Salesforce Starter Suite at $25. As of December 2026, Pipedrive runs $14 to $79 per seat per month billed annually ($24 to $99 billed monthly). Salesforce Starter Suite is $25 per user per month and Pro Suite is $100, with Core, Advanced and Max at $195, $395 and $550 billed annually. Salesforce also has a $0 Free Suite for up to 2 users; Pipedrive has no free plan.",
  },
  {
    question: "How much does Pipedrive cost per user?",
    answer:
      "Pipedrive charges per seat: Lite $14, Growth $39, Premium $59 and Ultimate $79 per seat per month billed annually, or $24, $49, $79 and $99 billed monthly, in US dollars excluding VAT, as of December 2026. Pipedrive says you pay for every seat whether or not it is assigned to a user.",
  },
  {
    question: "How much does Salesforce Sales Cloud cost?",
    answer:
      "As of December 2026, Salesforce lists Starter Suite at $25 per user per month (billed monthly or annually), Pro Suite at $100, Core at $195, Advanced at $395 and Max at $550 per user per month billed annually, plus a $0 Free Suite for up to 2 users.",
  },
  {
    question: "Do Pipedrive and Salesforce have free trials?",
    answer:
      "Yes. Pipedrive offers a 14-day free trial with no credit card required. Salesforce offers a free 30-day trial of every Sales Cloud edition, and the Starter Suite trial covers up to 10 users.",
  },
  {
    question: "Can I pay monthly for Salesforce or Pipedrive?",
    answer:
      "Pipedrive offers monthly billing on all four plans, at $24 to $99 per seat per month, and says annual billing saves up to 42%. Salesforce lists Starter Suite as billed monthly or annually; Pro Suite, Core, Advanced and Max are listed as billed annually.",
  },
  {
    question: "What happened to Salesforce Enterprise and Unlimited editions?",
    answer:
      "Salesforce's pricing FAQ says Core replaces Enterprise Edition, Advanced replaces Unlimited Edition, and Max replaces Agentforce 1 Edition. As of December 2026, Core is $195, Advanced is $395 and Max is $550 per user per month, billed annually.",
  },
];

const VERDICT = `Choose Pipedrive if a sales pipeline CRM covers what your team needs and you want the lower list price, from $14 per seat per month billed annually, with monthly billing on every plan. Choose Salesforce if you want sales, service and marketing tools in one suite from $25 per user per month, or need its Core, Advanced or Max editions at $195 to $550 billed annually.

Prices are in US dollars as of December 2026 from each vendor's pricing page; check the current rates before you choose.`;

const BUILT = buildEditorialComparison({
  slug: "pipedrive-vs-salesforce",
  title: "Pipedrive vs Salesforce",
  shortAnswer: SHORT_ANSWER,
  verdict: VERDICT,
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: "2026-12-31T00:00:00Z",
  entities: [
    {
      id: PIPEDRIVE,
      slug: PIPEDRIVE,
      name: "Pipedrive",
      shortDesc:
        "Sales pipeline CRM. Four plans from $14 to $79 per seat per month billed annually ($24 to $99 monthly), with a 14-day free trial.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Lite $14, Growth $39, Premium $59, Ultimate $79 per seat per month billed annually (Pipedrive pricing)",
        "Monthly billing on every plan, from $24 per seat",
        "14-day free trial with no credit card required",
      ],
      cons: [
        "No free plan",
        "Charged per seat whether or not the seat is assigned (Pipedrive help center)",
        "Add-ons such as LeadBooster and Campaigns cost extra, though Premium and Ultimate include some",
      ],
      bestFor: null,
    },
    {
      id: SALESFORCE,
      slug: SALESFORCE,
      name: "Salesforce",
      shortDesc:
        "Sales Cloud CRM suite. Free Suite $0, Starter Suite $25, Pro Suite $100, and Core, Advanced and Max at $195 to $550 per user per month billed annually.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "$0 Free Suite for up to 2 users, and a $25 Starter Suite billed monthly or annually (Salesforce pricing)",
        "Starter Suite covers sales, service, marketing and commerce tools, with Slack included",
        "30-day free trial of every Sales Cloud edition",
      ],
      cons: [
        "Pro Suite, Core, Advanced and Max are listed as billed annually",
        "Pro Suite is $100 per user per month, against $39 for Pipedrive Growth",
        "Add-on prices are not listed; Salesforce asks buyers to contact sales",
      ],
      bestFor: null,
    },
  ],
  keyDifferences: [
    {
      label: "Entry price",
      entityAValue: "Lite: $14 per seat per month billed annually, $24 monthly",
      entityBValue: "Free Suite $0 for up to 2 users. Starter Suite $25 per user per month, billed monthly or annually",
      winner: "tie",
    },
    {
      label: "Mid tier",
      entityAValue: "Growth: $39 annually, $49 monthly",
      entityBValue: "Pro Suite: $100, billed annually",
      winner: "tie",
    },
    {
      label: "Top tier",
      entityAValue: "Ultimate: $79 annually, $99 monthly",
      entityBValue: "Core $195, Advanced $395, Max $550, billed annually",
      winner: "tie",
    },
    {
      label: "Free trial",
      entityAValue: "14 days, no credit card required",
      entityBValue: "30 days on every Sales Cloud edition",
      winner: "tie",
    },
  ],
  attributes: [
    textAttr(
      "pricing-model",
      "Pricing model",
      "Pricing",
      PIPEDRIVE,
      SALESFORCE,
      "Per seat per month. Charged for every seat, assigned or not. Prices exclude VAT",
      "Per user per month. Pro Suite and above are billed annually",
    ),
    textAttr(
      "plans",
      "Plans and list prices",
      "Pricing",
      PIPEDRIVE,
      SALESFORCE,
      "Lite $14, Growth $39, Premium $59, Ultimate $79 billed annually; $24, $49, $79, $99 billed monthly",
      "Free Suite $0 for up to 2 users, Starter Suite $25, Pro Suite $100, Core $195, Advanced $395, Max $550",
    ),
    textAttr(
      "billing",
      "Monthly billing",
      "Pricing",
      PIPEDRIVE,
      SALESFORCE,
      "On every plan. Annual billing saves up to 42%, per Pipedrive",
      "Starter Suite only. Other paid editions are listed as billed annually",
    ),
    textAttr(
      "trial",
      "Free trial",
      "Trial",
      PIPEDRIVE,
      SALESFORCE,
      "14 days, no credit card required",
      "30 days on every Sales Cloud edition. Starter Suite trial covers up to 10 users",
    ),
    textAttr(
      "add-ons",
      "Add-ons",
      "Pricing",
      PIPEDRIVE,
      SALESFORCE,
      "LeadBooster from $32.50, Projects from $16, Campaigns from $13.33, Web Visitors from $41, Smart Docs from $32.50",
      "Per user a month: Sales Programs from $100, Agentforce for Sales from $150, Revenue Intelligence from $220",
    ),
    textAttr(
      "editions",
      "Current plan names",
      "Plans",
      PIPEDRIVE,
      SALESFORCE,
      "Lite, Growth, Premium and Ultimate",
      "Core (was Enterprise), Advanced (was Unlimited), Max (was Agentforce 1)",
    ),
  ],
  faqs: FAQS,
  relatedComparisons: [
    {
      slug: "hubspot-vs-salesforce",
      title: "HubSpot vs Salesforce",
      category: "software",
    },
    {
      slug: "hubspot-vs-pipedrive",
      title: "HubSpot vs Pipedrive",
      category: "software",
    },
    {
      slug: "salesforce-vs-zoho",
      title: "Salesforce vs Zoho CRM",
      category: "software",
    },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: null,
    keyFact:
      "As of December 2026, Pipedrive Growth is $39 per seat per month billed annually and Salesforce Pro Suite is $100 per user per month billed annually.",
  },
  citationStats: {
    sourceCount: 3,
    dataPointCount: 0,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: SOURCE_DATE,
    sources: [
      { name: "Pipedrive pricing (December 2026)", url: PIPEDRIVE_PRICING },
      { name: "Salesforce Sales Cloud pricing (December 2026)", url: SALESFORCE_PRICING },
      { name: "Pipedrive Knowledge Base, How does pricing work in Pipedrive?", url: PIPEDRIVE_BILLING },
    ],
  },
  resources: [
    {
      type: "external",
      label: "Pipedrive pricing",
      url: PIPEDRIVE_PRICING,
      description:
        "December 2026. Lite $14/$24, Growth $39/$49, Premium $59/$79, Ultimate $79/$99 per seat per month, annual/monthly. 14-day free trial. VAT exclusive.",
    },
    {
      type: "external",
      label: "Salesforce Sales Cloud pricing",
      url: SALESFORCE_PRICING,
      description:
        "December 2026. Free Suite $0, Starter Suite $25, Pro Suite $100, Core $195, Advanced $395, Max $550 per user per month. 30-day free trial.",
    },
    {
      type: "external",
      label: "Pipedrive Knowledge Base: How does pricing work?",
      url: PIPEDRIVE_BILLING,
      description: "You are charged per seat, whether it is assigned to a user or not.",
    },
  ],
  metaTitle: "Pipedrive vs Salesforce: CRM Pricing (2026)",
});

BUILT.metadata.metaDescription =
  "Pipedrive runs $14 to $79 per seat a month (annual); Salesforce Sales Cloud runs $25 to $550 per user. See plans, trials and which CRM fits your team.";

BUILT.relatedBlogPosts = [
  {
    slug: "best-crm-software-2026-hubspot-vs-salesforce-vs-pipedrive",
    title: "HubSpot vs Salesforce vs Pipedrive: CRM Pricing and Plans Compared (2026)",
    excerpt:
      "Per-seat prices, plans and onboarding fees for HubSpot, Salesforce and Pipedrive as of December 2026.",
    category: "business",
  },
];

export const PIPEDRIVE_VS_SALESFORCE: EditorialComparison = BUILT;
