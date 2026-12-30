import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * GEICO vs USAA, rebuilt 29 December 2026 from the hidden-pages queue (3 of 10) and unhidden.
 * The DB row gave GEICO a "$2,053" average premium and "4.3 out of 5 stars" from third-party sites,
 * said "50% of members expecting rate decreases in 2026", and said GEICO sells auto insurance only.
 * Demand: "geico vs usaa" about 6,600 US searches a month, KD 24 (Semrush, Dec 26 2026).
 * Original publish date kept. No prices or ratings: premiums depend on the driver, so the page
 * compares who can buy, what each discounts and what else each sells.
 * Sources (read Dec 28-29, 2026):
 * - usaa.com auto insurance page: who is eligible; bundling up to 10%, vehicle storage up to 60% (not NC
 *   or VA), SafePilot up to 15% at enrollment and up to 30% at renewal, SafePilot Miles up to 20%,
 *   automatic payments up to 3%; "members saved an average of $960 per year" (self-reported survey).
 * - usaa.com bylaws, Article II: eligible membership categories, including widow(er)s.
 * - geico.com military discounts: up to 15% for active duty, retired, Guard and Reserve; emergency
 *   deployment discount.
 * - geico.com car insurance discounts: clean record up to 22%, multi-vehicle up to 25%, deployed
 *   driver up to 25%, good student up to 15%, DriveEasy 5-15%; home and renters policies written by
 *   non-affiliated insurers through GEICO Insurance Agency.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-04-25T15:14:25.395Z";
const UPDATED = "2026-12-29T00:00:00Z";

const GEICO = "geico";
const USAA = "usaa";

const USAA_AUTO = "https://www.usaa.com/insurance/vehicles/auto/";
const USAA_BYLAWS = "https://www.usaa.com/about/corporate/bylaws/";
const GEICO_MILITARY = "https://www.geico.com/save/discounts/military-discounts/";
const GEICO_DISCOUNTS = "https://www.geico.com/save/discounts/car-insurance-discounts/";

const SHORT_ANSWER =
  "If you can join USAA, get a quote from both: USAA sells only to military members, veterans and their families, and its discounts and own home insurance are built for them. If you can't join USAA, the choice is made for you, and GEICO is open to any driver. GEICO also gives military drivers up to 15% off, so a military household shouldn't assume USAA is cheaper without comparing.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- **Who can buy:** USAA is for active duty, Guard and Reserve members, honorably served veterans, cadets and midshipmen, and spouses and children of USAA members. Anyone can get a GEICO quote.
- **Military savings:** GEICO takes up to 15% off for active duty, retired, Guard and Reserve members, and up to 25% for each driver deployed overseas.
- **Parked cars:** USAA takes up to 60% off a stored vehicle, useful during a deployment (not in North Carolina or Virginia).
- **Home insurance:** USAA bundles auto with its own property policies for up to 10% off. GEICO's home and renters policies come from other insurers through its agency.
- Prices depend on your driving record, car and ZIP code, so the only fair way to compare is a quote from each.

## Who can buy each one

| | GEICO | USAA |
| --- | --- | --- |
| Open to | Any driver | Military members, veterans and their families |
| Active duty, Guard, Reserve | Yes | Yes |
| Honorably served veterans | Yes | Yes |
| Spouses and children | Yes | Yes, of USAA members |
| Civilians with no military link | Yes | No |

*Table: from USAA's eligibility rules and GEICO's military discount terms, December 2026.*

## Discounts side by side

| Discount | GEICO | USAA |
| --- | --- | --- |
| Military | Up to 15% | Built for members |
| Deployed or stored car | Up to 25% per deployed driver | Up to 60% for a stored car |
| Driving app | DriveEasy, typically 5-15% | SafePilot, up to 15% at sign-up, up to 30% at renewal |
| Low mileage | Not listed | SafePilot Miles, up to 20% |
| Several cars | Up to 25% | Yes, amount not stated |
| Bundling with home | Yes, amount varies | Up to 10% |
| Clean record | Up to 22% | Not listed separately |
| Good student | Up to 15% | Yes, amount not stated |

*Table: the discounts each insurer lists on its own site, December 2026. Discounts vary by state.*

USAA also says members who switched saved an average of $960 a year, from its own survey of new customers. GEICO doesn't publish a comparable figure.

## Home insurance and other products

USAA writes its own property insurance and also offers banking and investing to members. GEICO sells car insurance itself; its homeowners and renters policies are written by other insurance companies and sold through the GEICO Insurance Agency.

## Who should pick which

- **Pick USAA if** you're eligible, want auto and home from the same company, or will store a car during a deployment.
- **Pick GEICO if** you can't join USAA, or its quote comes in lower once the 15% military discount is applied.
- **Either way:** get both quotes on the same day with the same coverage limits, since the cheaper one depends on your record and ZIP code.

See also [GEICO vs State Farm](/compare/geico-vs-state-farm) and [GEICO vs Liberty Mutual](/compare/geico-vs-liberty-mutual).`;

const BUILT = buildEditorialComparison({
  slug: "geico-vs-usaa",
  title: "GEICO vs USAA",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "USAA is the one to quote first if you're eligible: it serves only the military community, writes its own home insurance for bundling, and takes up to 60% off a stored car. GEICO is the choice for everyone else, and it's still worth quoting for military households, since it takes up to 15% off for active duty, retired, Guard and Reserve members. Prices depend on the driver, so compare quotes with the same coverage.\n\nDiscounts as listed by each insurer, December 2026.",
  category: "finance",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: GEICO,
      slug: GEICO,
      name: "GEICO",
      shortDesc: "Car insurer open to any driver, with a military discount of up to 15%.",
      imageUrl: null,
      entityType: "company",
      position: 0,
      pros: ["Open to any driver", "Up to 15% off for military members", "Up to 25% off for each deployed driver"],
      cons: ["Home insurance comes from other insurers", "No stored-car discount listed"],
      bestFor: "Drivers who can't join USAA, and military drivers comparing quotes",
    },
    {
      id: USAA,
      slug: USAA,
      name: "USAA",
      shortDesc: "Insurer and bank for military members, veterans and their families.",
      imageUrl: null,
      entityType: "company",
      position: 1,
      pros: ["Up to 60% off a stored car", "Own home insurance, up to 10% off bundled", "SafePilot up to 30% off at renewal"],
      cons: ["Only for the military community", "Some discounts not in every state"],
      bestFor: "Eligible military families who want auto and home together",
    },
  ],
  keyDifferences: [
    { label: "Who can buy", entityAValue: "Any driver", entityBValue: "Military, veterans and families", winner: "a" },
    { label: "Military discount", entityAValue: "Up to 15%", entityBValue: "Built for members", winner: "tie" },
    { label: "Stored car", entityAValue: "Not listed", entityBValue: "Up to 60% off", winner: "b" },
    { label: "Home insurance", entityAValue: "Through other insurers", entityBValue: "Its own, up to 10% bundled", winner: "b" },
  ],
  attributes: [
    textAttr("eligibility", "Who can buy", "Eligibility", GEICO, USAA, "Any driver", "Military, veterans, cadets and families"),
    textAttr("military", "Military discount", "Discounts", GEICO, USAA, "Up to 15%", "Built for members"),
    textAttr("deploy", "Deployment", "Discounts", GEICO, USAA, "Up to 25% per deployed driver", "Up to 60% for a stored car"),
    textAttr("app", "Driving app discount", "Discounts", GEICO, USAA, "DriveEasy, typically 5-15%", "SafePilot, up to 30% at renewal"),
    textAttr("multi", "Several cars", "Discounts", GEICO, USAA, "Up to 25%", "Yes, amount not stated"),
    textAttr("bundle", "Bundle with home", "Discounts", GEICO, USAA, "Yes, amount varies", "Up to 10%"),
    textAttr("home", "Home insurance", "Products", GEICO, USAA, "Written by other insurers", "Written by USAA"),
  ],
  faqs: [
    {
      question: "Who can get USAA car insurance?",
      answer:
        "Active duty, National Guard and Reserve members, honorably served veterans, cadets and midshipmen, officer candidates, and spouses and children of USAA members. People with no military link can't join.",
    },
    {
      question: "Is USAA cheaper than GEICO?",
      answer:
        "It depends on the driver. USAA says members who switched saved $960 a year on average, from its own survey, but GEICO takes up to 15% off for military members too. Get both quotes with the same coverage.",
    },
    {
      question: "Does GEICO have a military discount?",
      answer:
        "Yes, up to 15% for active duty, retired, National Guard and Reserve members, plus up to 25% for each driver deployed overseas and an emergency deployment discount.",
    },
    {
      question: "Which is better while I'm deployed?",
      answer:
        "USAA takes up to 60% off a car in storage, except in North Carolina and Virginia. GEICO takes up to 25% off for each rated driver deployed overseas. Which saves more depends on whether the car stays on the road.",
    },
    {
      question: "Does GEICO sell home insurance?",
      answer:
        "Through its agency. GEICO's homeowners and renters policies are written by other insurance companies. USAA writes its own and gives up to 10% off when you bundle with auto.",
    },
  ],
  relatedComparisons: [
    { slug: "geico-vs-liberty-mutual", title: "GEICO vs Liberty Mutual", category: "finance" },
    { slug: "geico-vs-state-farm", title: "GEICO vs State Farm", category: "finance" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "USAA if you're eligible and want auto and home together; GEICO for everyone else, with up to 15% off for military members.",
    keyFact: "USAA: military community only, up to 60% off stored cars. GEICO: any driver, up to 15% military discount.",
  },
  citationStats: {
    sourceCount: 4,
    dataPointCount: 24,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-29",
    sources: [
      { name: "USAA: car insurance", url: USAA_AUTO },
      { name: "USAA: bylaws (membership)", url: USAA_BYLAWS },
      { name: "GEICO: military discounts", url: GEICO_MILITARY },
      { name: "GEICO: car insurance discounts", url: GEICO_DISCOUNTS },
    ],
  },
  resources: [
    { type: "external", label: "USAA: car insurance", url: USAA_AUTO, description: "Who is eligible and USAA's auto discounts, December 2026." },
    { type: "external", label: "USAA: bylaws (membership)", url: USAA_BYLAWS, description: "Membership categories in Article II." },
    { type: "external", label: "GEICO: military discounts", url: GEICO_MILITARY, description: "Up to 15% for active duty, retired, Guard and Reserve; emergency deployment discount." },
    { type: "external", label: "GEICO: car insurance discounts", url: GEICO_DISCOUNTS, description: "Every GEICO discount and its amount; home policies through other insurers." },
  ],
  metaTitle: "GEICO vs USAA: Who Can Join and Discounts",
});

BUILT.metadata.metaDescription =
  "USAA is only for military members, veterans and families; GEICO takes any driver and gives up to 15% off to the military. Compare discounts and home insurance.";

export const GEICO_VS_USAA: EditorialComparison = BUILT;
