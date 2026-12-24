import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Northwest Registered Agent vs ZenBusiness, opened 22 December 2026 (LLC formation, daily build 3).
 * Official sources, read 22 December 2026:
 * - northwestregisteredagent.com/formation: Basic $39 (formation + registered agent), Deluxe $139
 *   (adds EIN and operating agreement), Premium $199 (adds same-day processing). Registered agent free
 *   for the first 365 days, then $125 per year, no contract. Mail scanned and uploaded at no extra
 *   charge; Northwest's address on formation documents keeps a home address off public records.
 * - northwestregisteredagent.com/northwest-forbes-advisor: "$39 ... + state filing fee".
 * - zenbusiness.com/llc-pricing-plans (updated 2026-12-15): Starter $0 + state fees; Pro $199 a year;
 *   Premium $299 a year; registered agent $99 first year, then $199/yr; Starter processing 7-10
 *   business days, rush +$79; 60-day money-back guarantee on formation service.
 * - irs.gov: EIN free.
 * Totals are our arithmetic, before state fees. winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-22T00:00:00Z";

const NW_FORMATION = "https://www.northwestregisteredagent.com/formation";
const NW_STATE_FEE = "https://www.northwestregisteredagent.com/northwest-forbes-advisor";
const ZEN_PRICING = "https://www.zenbusiness.com/llc-pricing-plans/";
const IRS_EIN = "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number";

const SHORT_ANSWER =
  "Pick Northwest if you want the cheapest service over several years: $39 forms your LLC with a free first year of registered agent service, which then costs $125 a year. Pick ZenBusiness if you want the cheapest first year and an all-in-one package: Starter is $0 and its registered agent is $99 for year one, but $199 a year after. Over three years with a registered agent, Northwest Basic comes to $289 and ZenBusiness Starter to $497, before state fees. Prices as of December 2026.";

const COST_TABLE = [
  "| With a registered agent | Northwest Basic | ZenBusiness Starter |",
  "| --- | --- | --- |",
  "| Year one | $39 | $99 |",
  "| Year two | $125 | $199 |",
  "| Year three | $125 | $199 |",
  "| Three-year total | $289 | $497 |",
  "",
  "*Table: our arithmetic on list prices, December 2026, before state fees. ZenBusiness's optional compliance service ($199 a year after year one) is left out.*",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Northwest Basic is $39 plus your state's fee and includes a registered agent free for 365 days; renewal is $125 a year.
- ZenBusiness Starter is $0 plus your state's fee; its registered agent is $99 for the first year and $199 a year after.
- For an EIN and operating agreement, Northwest Deluxe is $139 once; ZenBusiness Pro is $199 a year.
- Northwest puts its address on your formation documents so your home address stays off public records, and scans mail at no extra charge.
- ZenBusiness offers a 60-day money-back guarantee on its formation service and 1-day processing on Pro.

## What each costs

${COST_TABLE}

## Packages side by side

| | Northwest Registered Agent | ZenBusiness |
| --- | --- | --- |
| Basic filing | Basic $39, registered agent free for year one | Starter $0, no registered agent included |
| With EIN and operating agreement | Deluxe $139 | Pro $199 a year |
| Fastest filing | Premium $199, same-day processing | Pro, 1-day processing; Starter rush +$79 |
| Registered agent after year one | $125 a year | $199 a year |

*Table: list prices before state fees, December 2026. An EIN is free from the IRS if you apply yourself.*

## Privacy and mail

Northwest lists its own address on your formation documents, which keeps your home address off public records, and scans any mail sent to your LLC into your online account at no extra charge. ZenBusiness sells its registered agent as a separate yearly add-on.

## Who should pick which

- **Pick Northwest Basic if** you want a registered agent included and the lowest cost from year two onward.
- **Pick Northwest Deluxe if** you want an EIN and operating agreement for a one-time $139.
- **Pick ZenBusiness Starter if** you will act as your own registered agent, so the filing costs only your state's fee.
- **Pick ZenBusiness Pro if** you want 1-day processing and a compliance service in one yearly package.

See also [LegalZoom vs ZenBusiness](/compare/legalzoom-vs-zenbusiness) and [Bizee vs ZenBusiness](/compare/bizee-vs-zenbusiness), or read [what it really costs to form an LLC](/blog/how-much-does-it-cost-to-form-an-llc).`;

const BUILT = buildEditorialComparison({
  slug: "northwest-registered-agent-vs-zenbusiness",
  title: "Northwest Registered Agent vs ZenBusiness",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Northwest Registered Agent is the lower-cost choice over time: $39 with a free first year of registered agent service, then $125 a year. ZenBusiness is cheaper only in year one ($0 filing, $99 agent) or if you act as your own registered agent.\n\nPrices as of December 2026, before state fees.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "northwest-registered-agent",
      slug: "northwest-registered-agent",
      name: "Northwest Registered Agent",
      shortDesc: "LLC formation and registered agent service; Basic $39 plus state fee, agent $125 a year after year one.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Registered agent free for the first 365 days",
        "Agent renews at $125 a year, no contract",
        "Its address on your documents keeps your home address private",
      ],
      cons: [
        "Basic costs $39 where ZenBusiness Starter is $0",
        "EIN and operating agreement need Deluxe ($139)",
        "Same-day processing needs Premium ($199)",
      ],
      bestFor: "Owners who want a registered agent at the lowest ongoing cost",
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
        "$0 Starter filing",
        "Registered agent $99 in year one",
        "60-day money-back guarantee on formation",
      ],
      cons: [
        "Registered agent $199 a year after year one",
        "Pro and Premium renew yearly",
        "Starter processing takes 7 to 10 business days",
      ],
      bestFor: "Owners who want the cheapest first year",
    },
  ],
  keyDifferences: [
    { label: "Basic filing", entityAValue: "$39 with registered agent for year one", entityBValue: "$0, agent extra", winner: "tie" },
    { label: "Registered agent after year one", entityAValue: "$125 a year", entityBValue: "$199 a year", winner: "tie" },
    { label: "EIN and operating agreement", entityAValue: "Deluxe $139 once", entityBValue: "Pro $199 a year", winner: "tie" },
    { label: "Three years with an agent", entityAValue: "$289", entityBValue: "$497", winner: "tie" },
  ],
  attributes: [
    textAttr("basic", "Basic package", "Pricing", "northwest-registered-agent", "zenbusiness", "Basic $39 + state fee", "Starter $0 + state fee"),
    textAttr("mid", "Package with EIN and operating agreement", "Pricing", "northwest-registered-agent", "zenbusiness", "Deluxe $139", "Pro $199 a year"),
    textAttr("fast", "Fastest filing", "Pricing", "northwest-registered-agent", "zenbusiness", "Premium $199, same-day processing", "Pro 1-day processing; Starter rush +$79"),
    textAttr("agent", "Registered agent", "Pricing", "northwest-registered-agent", "zenbusiness", "Free year one, then $125 a year", "$99 year one, then $199 a year"),
    textAttr("privacy", "Address privacy and mail", "Features", "northwest-registered-agent", "zenbusiness", "Its address on documents; mail scanned free", "Not compared here"),
  ],
  faqs: [
    {
      question: "Is Northwest Registered Agent cheaper than ZenBusiness?",
      answer:
        "Over more than one year, yes. Northwest Basic is $39 with a free first year of registered agent service, then $125 a year. ZenBusiness Starter is $0 with a registered agent at $99 for year one and $199 a year after. Over three years that is $289 against $497, before state fees, as of December 2026.",
    },
    {
      question: "How much is Northwest's registered agent service?",
      answer:
        "It is free for the first 365 days with any formation package, then $125 per year, with no contract.",
    },
    {
      question: "How much is ZenBusiness's registered agent service?",
      answer:
        "$99 for the first year, then $199 a year. It is an add-on to every ZenBusiness plan.",
    },
    {
      question: "Do Northwest and ZenBusiness include state fees?",
      answer:
        "No. Both charge your state's filing fee on top of the package price. The state fee is the same whichever service you use.",
    },
    {
      question: "Which includes an EIN and operating agreement?",
      answer:
        "Northwest Deluxe ($139) and ZenBusiness Pro ($199 a year) include both. You can also get an EIN free from the IRS yourself.",
    },
  ],
  relatedComparisons: [
    { slug: "legalzoom-vs-zenbusiness", title: "LegalZoom vs ZenBusiness", category: "software" },
    { slug: "bizee-vs-zenbusiness", title: "Bizee vs ZenBusiness", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Northwest for the lowest cost over several years; ZenBusiness for the cheapest first year.",
    keyFact: "Northwest's registered agent renews at $125 a year; ZenBusiness's at $199.",
  },
  citationStats: {
    sourceCount: 4,
    dataPointCount: 20,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-22",
    sources: [
      { name: "Northwest Registered Agent: LLC formation packages", url: NW_FORMATION },
      { name: "Northwest Registered Agent: $39 formation service", url: NW_STATE_FEE },
      { name: "ZenBusiness: LLC pricing plans", url: ZEN_PRICING },
      { name: "IRS: Get an employer identification number", url: IRS_EIN },
    ],
  },
  resources: [
    { type: "external", label: "Northwest Registered Agent: LLC formation packages", url: NW_FORMATION, description: "Basic $39, Deluxe $139, Premium $199; registered agent free 365 days then $125 a year." },
    { type: "external", label: "Northwest Registered Agent: $39 formation service", url: NW_STATE_FEE, description: "$39 plus state filing fee; add-ons optional." },
    { type: "external", label: "ZenBusiness: LLC pricing plans", url: ZEN_PRICING, description: "Starter $0, Pro $199 a year, Premium $299 a year, plus state fees; agent $99 then $199 a year." },
    { type: "external", label: "IRS: Get an employer identification number", url: IRS_EIN, description: "An EIN is free from the IRS." },
  ],
  metaTitle: "Northwest vs ZenBusiness: LLC Costs",
});

BUILT.metadata.metaDescription =
  "Northwest Registered Agent vs ZenBusiness in December 2026: $39 vs $0 filings, registered agent at $125 vs $199 a year, and three-year totals.";

export const NORTHWEST_VS_ZENBUSINESS: EditorialComparison = BUILT;
