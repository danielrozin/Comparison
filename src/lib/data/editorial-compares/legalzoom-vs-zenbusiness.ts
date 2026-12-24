import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * LegalZoom vs ZenBusiness, opened 22 December 2026 (LLC formation, daily build 3).
 * Official sources, read 22 December 2026:
 * - zenbusiness.com/llc-pricing-plans (page updated 2026-12-15): Starter $0 + state fees (Worry-Free
 *   Compliance free year one, then $199/yr); Pro $199 first year, renews $199/yr (1-day processing,
 *   compliance, operating agreement, EIN); Premium $299/yr (adds domain, business email, advisor).
 *   Registered agent add-on $199/yr ($99 first year per the pricing FAQ). Standard processing 7-10
 *   business days, rush +$79. 60-day money-back guarantee on formation service.
 * - legalzoom.com/marketing/business-formation/llc/start-an-llc: Basic $0 + state fees (name check,
 *   filing; no operating agreement); Managed Service $249 + state fees (operating agreement, Business
 *   ID, 30-day business advisor then $49/month); Expert Service $299 + state fees (attorney review,
 *   30-day advisor, attorney and accountant team then $99/month).
 * - legalzoom.com registered agent services page: $249 per year, auto renews.
 * - irs.gov: an EIN is free from the IRS.
 * Totals are our arithmetic, before state fees. winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-22T00:00:00Z";

const ZEN_PRICING = "https://www.zenbusiness.com/llc-pricing-plans/";
const LZ_LLC = "https://www.legalzoom.com/marketing/business-formation/llc/start-an-llc";
const LZ_RA = "https://www.legalzoom.com/additional-business-services/registered-agent-services.html";
const IRS_EIN = "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number";

const SHORT_ANSWER =
  "Pick ZenBusiness if you want the lower bill: its free Starter filing plus a registered agent costs $99 in year one, against $249 at LegalZoom, before state fees. Pick LegalZoom Expert Service ($299) only if you want an attorney to review your formation and answer questions in the first 30 days. Both have a $0 basic filing, and both charge yearly or monthly for add-ons after that. Prices as of December 2026.";

const COST_TABLE = [
  "| What you buy | ZenBusiness | LegalZoom |",
  "| --- | --- | --- |",
  "| Basic filing + registered agent, year one | $99 (Starter $0 + agent $99) | $249 (Basic $0 + agent $249) |",
  "| Same, each year after | $199 agent (+ $199 compliance if kept) | $249 agent |",
  "| Filing with operating agreement and EIN, year one | $199 (Pro) | $249 (Managed Service) |",
  "| Top package, year one | $299 (Premium) | $299 (Expert Service) |",
  "| Ongoing charge on that package | Pro renews at $199 a year, Premium at $299 | $49 a month (Managed) or $99 a month (Expert) after 30 days, unless cancelled |",
  "",
  "*Table: our arithmetic on list prices, December 2026, before your state's filing fee.*",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Both list a $0 basic filing; you pay your state's fee either way.
- A registered agent costs $99 for the first year and $199 a year after at ZenBusiness, and $249 a year at LegalZoom.
- ZenBusiness Pro ($199 a year) includes an operating agreement, an EIN and 1-day processing. LegalZoom Managed Service ($249) includes an operating agreement and a Business ID.
- LegalZoom's Managed and Expert packages roll into $49 or $99 a month after 30 days unless you cancel. ZenBusiness Pro and Premium renew yearly at $199 and $299.
- You can get an EIN free from the IRS, so paying for it is optional.

## What each costs

${COST_TABLE}

## What the packages include

ZenBusiness Starter files your LLC for $0 with standard processing of 7 to 10 business days (rush is $79 more) and a free first year of its compliance service. Pro adds 1-day processing, the compliance service, an operating agreement template and an EIN. Premium adds a domain with privacy, a business email address and a business advisor consultation. ZenBusiness offers a 60-day money-back guarantee on its formation service.

LegalZoom Basic files your Articles of Organization for $0 after a name check, without an operating agreement. Managed Service ($249) adds an operating agreement, a Business ID and a business advisor for 30 days. Expert Service ($299) adds an attorney's review of your formation and 30 days of access to an attorney, accountant and advisor.

## Registered agent

Most LLC owners need a registered agent unless they act as their own. ZenBusiness sells one for $99 in the first year and $199 a year after. LegalZoom's costs $249 a year and auto-renews.

## Who should pick which

- **Pick ZenBusiness Starter if** you want the cheapest service filing and can supply your own operating agreement.
- **Pick ZenBusiness Pro if** you want an operating agreement, an EIN and 1-day processing in one $199 package.
- **Pick LegalZoom Expert Service if** you want an attorney to review the formation and you will cancel or keep the $99 monthly plan on purpose.

Cheaper ways to get a registered agent are in [Northwest vs ZenBusiness](/compare/northwest-registered-agent-vs-zenbusiness) and [Bizee vs ZenBusiness](/compare/bizee-vs-zenbusiness). For all four services and your state's fee, read [what it really costs to form an LLC](/blog/how-much-does-it-cost-to-form-an-llc).`;

const BUILT = buildEditorialComparison({
  slug: "legalzoom-vs-zenbusiness",
  title: "LegalZoom vs ZenBusiness",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "ZenBusiness costs less for most new LLCs: a $0 filing plus a $99 first-year registered agent, or Pro at $199 with an operating agreement and EIN. LegalZoom is worth its higher price only for Expert Service's attorney review, and its monthly plan starts after 30 days unless you cancel.\n\nPrices as of December 2026, before state fees.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "legalzoom",
      slug: "legalzoom",
      name: "LegalZoom",
      shortDesc: "Online legal services company; LLC filing from $0 plus state fees, attorney review on Expert Service ($299).",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "$0 Basic filing",
        "Attorney review of the formation on Expert Service",
        "Operating agreement on Managed and Expert",
      ],
      cons: [
        "Registered agent $249 a year",
        "Managed and Expert roll into $49 or $99 a month after 30 days",
        "No operating agreement on Basic",
      ],
      bestFor: "Owners who want an attorney to check the formation",
    },
    {
      id: "zenbusiness",
      slug: "zenbusiness",
      name: "ZenBusiness",
      shortDesc: "LLC formation service; Starter $0 plus state fees, Pro $199 a year with operating agreement and EIN.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "$0 Starter filing with a free first year of compliance service",
        "Registered agent $99 in year one",
        "60-day money-back guarantee on formation",
      ],
      cons: [
        "Registered agent rises to $199 a year after year one",
        "Starter processing takes 7 to 10 business days",
        "Pro and Premium renew yearly",
      ],
      bestFor: "Owners who want a low-cost filing",
    },
  ],
  keyDifferences: [
    { label: "Basic filing", entityAValue: "$0 + state fee", entityBValue: "$0 + state fee", winner: "tie" },
    { label: "Registered agent", entityAValue: "$249 a year", entityBValue: "$99 year one, then $199 a year", winner: "tie" },
    { label: "Package with operating agreement", entityAValue: "Managed Service $249, then $49 a month after 30 days", entityBValue: "Pro $199 a year", winner: "tie" },
    { label: "Attorney review", entityAValue: "Expert Service $299", entityBValue: "Not offered", winner: "tie" },
  ],
  attributes: [
    textAttr("basic", "Basic package", "Pricing", "legalzoom", "zenbusiness", "Basic $0 + state fee", "Starter $0 + state fee"),
    textAttr("mid", "Mid package", "Pricing", "legalzoom", "zenbusiness", "Managed Service $249 + state fee", "Pro $199 a year + state fee"),
    textAttr("top", "Top package", "Pricing", "legalzoom", "zenbusiness", "Expert Service $299 + state fee", "Premium $299 a year + state fee"),
    textAttr("agent", "Registered agent", "Pricing", "legalzoom", "zenbusiness", "$249 a year", "$99 first year, then $199 a year"),
    textAttr("ongoing", "Ongoing charge", "Pricing", "legalzoom", "zenbusiness", "$49 or $99 a month after 30 days on Managed or Expert", "Pro $199 or Premium $299 a year"),
    textAttr("guarantee", "Money-back guarantee", "Terms", "legalzoom", "zenbusiness", "Not compared here", "60 days on formation service"),
  ],
  faqs: [
    {
      question: "Is ZenBusiness cheaper than LegalZoom?",
      answer:
        "Yes, for most new LLCs. Both list a $0 basic filing, but a registered agent costs $99 in the first year at ZenBusiness and $249 a year at LegalZoom, as of December 2026. ZenBusiness Pro, with an operating agreement and EIN, is $199; LegalZoom Managed Service is $249.",
    },
    {
      question: "How much does LegalZoom charge to form an LLC?",
      answer:
        "LegalZoom Basic is $0, Managed Service $249 and Expert Service $299, each plus your state's filing fee. Managed and Expert continue at $49 or $99 a month after 30 days unless you cancel, and LegalZoom's registered agent costs $249 a year.",
    },
    {
      question: "How much does ZenBusiness charge to form an LLC?",
      answer:
        "ZenBusiness Starter is $0, Pro $199 for the first year and Premium $299, each plus your state's filing fee. Pro and Premium renew at $199 and $299 a year. A registered agent is $99 for the first year, then $199 a year.",
    },
    {
      question: "Do I need to pay for an EIN?",
      answer:
        "No. The IRS issues an EIN for free online, and warns that you never have to pay a fee for one. Formation services include it as a convenience in some packages.",
    },
    {
      question: "Does LegalZoom include an attorney?",
      answer:
        "Only Expert Service ($299) includes a licensed attorney's review of your formation and 30 days of access to an attorney and tax expert. After 30 days it continues at $99 a month unless you cancel.",
    },
  ],
  relatedComparisons: [
    { slug: "northwest-registered-agent-vs-zenbusiness", title: "Northwest Registered Agent vs ZenBusiness", category: "software" },
    { slug: "bizee-vs-zenbusiness", title: "Bizee vs ZenBusiness", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "ZenBusiness for a lower bill; LegalZoom Expert Service for an attorney's review.",
    keyFact: "A registered agent is $99 in year one at ZenBusiness and $249 a year at LegalZoom.",
  },
  citationStats: {
    sourceCount: 4,
    dataPointCount: 22,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-22",
    sources: [
      { name: "ZenBusiness: LLC pricing plans", url: ZEN_PRICING },
      { name: "LegalZoom: Start an LLC", url: LZ_LLC },
      { name: "LegalZoom: Registered agent services", url: LZ_RA },
      { name: "IRS: Get an employer identification number", url: IRS_EIN },
    ],
  },
  resources: [
    { type: "external", label: "ZenBusiness: LLC pricing plans", url: ZEN_PRICING, description: "Starter $0, Pro $199 a year, Premium $299 a year, plus state fees; registered agent $99 then $199 a year." },
    { type: "external", label: "LegalZoom: Start an LLC", url: LZ_LLC, description: "Basic $0, Managed Service $249, Expert Service $299, plus state fees; $49 or $99 a month after 30 days." },
    { type: "external", label: "LegalZoom: Registered agent services", url: LZ_RA, description: "$249 per year, auto renews." },
    { type: "external", label: "IRS: Get an employer identification number", url: IRS_EIN, description: "An EIN is free from the IRS." },
  ],
  metaTitle: "LegalZoom vs ZenBusiness: LLC Costs",
});

BUILT.metadata.metaDescription =
  "LegalZoom vs ZenBusiness in December 2026: $0 filings, registered agent at $249 vs $99, package prices, monthly roll-overs and attorney review.";

export const LEGALZOOM_VS_ZENBUSINESS: EditorialComparison = BUILT;
