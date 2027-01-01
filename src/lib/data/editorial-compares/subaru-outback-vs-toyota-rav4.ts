import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Subaru Outback vs Toyota RAV4, rebuilt 1 January 2027 (hidden-pages list, item 9).
 * Hidden from Google on December 15, 2026 (PR 603); unhidden here.
 * Demand: about 1,000 US searches a month, KD 20 (Semrush, Dec 26 2026).
 * The old page was titled "2026" and gave last year's figures.
 * Sources, read 1 January 2027:
 * - media.subaru.com 2027 Outback pricing release (October 22, 2026): trims $32,995 to $46,595,
 *   destination $1,545; 2.5L 180 hp, turbo 2.4L 260 hp and 277 lb-ft; CVT; AWD; 8.7 in clearance,
 *   9.5 on Wilderness; cargo 34.6 / 80.5 cu ft; 2,700 lb towing on the base model; EyeSight.
 * - subaru.com/vehicles/outback/2027: "Up to 31 MPG", "up to 3,500 pounds of towing capacity".
 * - pressroom.toyota.com 2027 RAV4 release (November 5, 2026): HEV LE FWD $32,300, PHEV SE $42,100,
 *   both before Toyota's delivery fee; 222 hp FWD, 229 hp AWD, PHEV 321 hp; manufacturer-estimated
 *   43 mpg combined (HEV FWD), PHEV SE 52 miles EV range; clearance 8.1 in, Woodland 9.1, GR SPORT
 *   7.5; Toyota Safety Sense 4.0; hybrid battery 10 years or 150,000 miles.
 * Toyota's release gives no cargo volume or towing figure, so the page gives none for the RAV4.
 * winnerName null.
 */

const PUBLISHED = "2026-04-26T05:47:08.546Z";
const UPDATED = "2027-01-01T00:00:00Z";

const OUTBACK = "subaru-outback";
const RAV4 = "toyota-rav4";

const SOURCES = [
  {
    name: "Subaru U.S. Media Center: 2027 Outback pricing",
    url: "https://media.subaru.com/pressrelease/2507/117/2027-subaru-outback-delivers-affordability-new-pricing-new",
    description: "Prices for all seven trims, engines, ground clearance, cargo space and towing, October 22, 2026.",
  },
  {
    name: "Subaru: 2027 Outback",
    url: "https://www.subaru.com/vehicles/outback/2027.html",
    description: "Up to 31 mpg and up to 3,500 pounds of towing.",
  },
  {
    name: "Toyota USA Newsroom: 2027 RAV4",
    url: "https://pressroom.toyota.com/2027-toyota-rav4-builds-on-a-fully-electrified-formula-with-new-woodland-capability-and-expanded-charging-convenience/",
    description: "Starting prices, hybrid and plug-in power, estimated mpg, electric range, clearance and warranty, November 5, 2026.",
  },
];

const SHORT_ANSWER =
  "Pick the Toyota RAV4 for fuel economy: every 2027 RAV4 is a hybrid or plug-in hybrid, with an estimated 43 mpg combined on the front-wheel-drive hybrid. Pick the Subaru Outback for all-wheel drive at its $32,995 base price, more ground clearance and up to 3,500 pounds of towing. The RAV4 starts at $32,300 before delivery.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- The two start $695 apart: RAV4 hybrid LE with front-wheel drive at $32,300, Outback with all-wheel drive at $32,995.
- The RAV4 is hybrid-only for 2027, with a plug-in hybrid from $42,100 that goes 52 miles on electricity.
- Subaru rates the Outback at up to 31 mpg. Toyota estimates 38 to 43 mpg combined for the RAV4 hybrid.
- The Outback sits higher: 8.7 inches, or 9.5 on the Wilderness, against 8.1 inches on most RAV4s.
- The Outback tows up to 3,500 pounds with the turbo engine.

## What each one costs

| | Subaru Outback | Toyota RAV4 |
| --- | --- | --- |
| Cheapest | $32,995, AWD | $32,300, hybrid LE, FWD |
| Plug-in hybrid | None | From $42,100, SE AWD |
| Most expensive trim listed | $46,595, Touring XT | Not listed in Toyota's release |
| Delivery | $1,545 | Extra, amount not stated |

*Table: 2027 U.S. starting prices (MSRP), January 2027. Subaru's delivery charge varies in some Northeast states and Alaska.*

With delivery, the base Outback is $34,540.

## Engines and fuel economy

**Outback:** a 2.5-liter four-cylinder with 180 hp, or a turbocharged 2.4-liter with 260 hp and 277 lb-ft on the XT trims and Wilderness. Both use a CVT. Subaru rates the Outback at up to 31 mpg.

**RAV4:** a 2.5-liter hybrid with 222 hp, or 229 hp with all-wheel drive, or a plug-in hybrid with 321 hp. Toyota's estimates run from 38 mpg combined on the Woodland to 43 on the front-wheel-drive LE, SE and XLE Premium. The plug-in SE goes 52 miles on electricity.

If you drive a lot, the RAV4's fuel economy is the biggest difference between the two. Toyota's figures are its own estimates until the EPA's are out.

## Ground clearance, towing and cargo

| | Subaru Outback | Toyota RAV4 |
| --- | --- | --- |
| Ground clearance | 8.7 in, 9.5 in on Wilderness | 8.1 in, 9.1 in on Woodland, 7.5 in on GR SPORT |
| Towing | 2,700 lb base, up to 3,500 lb | Tow hitch on Woodland |
| Cargo space | 34.6 cu ft, 80.5 cu ft with seats folded | Rear seat folds flat |

*Table: 2027 models, January 2027. Toyota's 2027 release gives no towing or cargo figures.*

## Safety and warranty

Every 2027 Outback has Subaru's EyeSight driver assistance, and the Limited XT adds hands-free highway driving. Every 2027 RAV4 has Toyota Safety Sense 4.0. Toyota covers the RAV4's hybrid battery for 10 years or 150,000 miles.

## Who should pick which

- **Pick the RAV4 hybrid if** you want the lowest fuel bill and don't tow much.
- **Pick the RAV4 plug-in hybrid if** most of your trips are under 50 miles and you can charge at home.
- **Pick the Outback if** you want all-wheel drive at the base price, or more clearance on rough roads.
- **Pick the Outback XT or Wilderness if** you tow up to 3,500 pounds.

See also [Toyota RAV4 vs Honda CR-V](/compare/toyota-rav4-vs-honda-cr-v) and [Mazda CX-5 vs Toyota RAV4](/compare/mazda-cx-5-vs-toyota-rav4).`;

const BUILT = buildEditorialComparison({
  slug: "subaru-outback-vs-toyota-rav4",
  title: "Subaru Outback vs Toyota RAV4",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "The RAV4 is the better pick for fuel economy: every 2027 RAV4 is a hybrid or plug-in hybrid. The Outback is the better pick for all-wheel drive at the base price, ground clearance and towing.\n\n2027 U.S. prices as of January 2027.",
  category: "automotive",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: OUTBACK,
      slug: OUTBACK,
      name: "Subaru Outback",
      shortDesc: "Subaru's all-wheel-drive wagon-style SUV: seven 2027 trims from $32,995, with a 2.5-liter or turbo 2.4-liter engine.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: ["All-wheel drive from the $32,995 base model", "8.7 inches of clearance, 9.5 on Wilderness", "Tows up to 3,500 pounds"],
      cons: ["Up to 31 mpg", "No hybrid in the 2027 lineup", "$1,545 delivery charge"],
      bestFor: "Rough roads and towing",
    },
    {
      id: RAV4,
      slug: RAV4,
      name: "Toyota RAV4",
      shortDesc: "Toyota's compact SUV, hybrid-only for 2027: from $32,300, or $42,100 for the plug-in hybrid.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: ["Estimated 43 mpg combined on the FWD hybrid", "Plug-in hybrid with 52 miles of electric range", "10-year hybrid battery warranty"],
      cons: ["Base LE has front-wheel drive", "8.1 inches of clearance on most trims", "Plug-in hybrid starts at $42,100"],
      bestFor: "Low fuel bills and short electric trips",
    },
  ],
  keyDifferences: [
    { label: "Starting price", entityAValue: "$32,995, AWD", entityBValue: "$32,300, FWD hybrid", winner: "b" },
    { label: "Fuel economy", entityAValue: "Up to 31 mpg", entityBValue: "Up to 43 mpg combined (Toyota estimate)", winner: "b" },
    { label: "Ground clearance", entityAValue: "8.7 in, 9.5 Wilderness", entityBValue: "8.1 in, 9.1 Woodland", winner: "a" },
    { label: "Towing", entityAValue: "Up to 3,500 lb", entityBValue: "Not stated by Toyota", winner: "a" },
    { label: "Electric driving", entityAValue: "None", entityBValue: "52 miles on the plug-in SE", winner: "b" },
  ],
  attributes: [
    textAttr("price", "Starting price", "Price", OUTBACK, RAV4, "$32,995", "$32,300"),
    textAttr("delivery", "Delivery charge", "Price", OUTBACK, RAV4, "$1,545", "Extra, not stated"),
    textAttr("engine", "Engines", "Powertrain", OUTBACK, RAV4, "2.5L 180 hp; turbo 2.4L 260 hp", "Hybrid 222 to 229 hp; plug-in 321 hp"),
    textAttr("awd", "All-wheel drive", "Powertrain", OUTBACK, RAV4, "Standard", "On some hybrid trims, all plug-ins"),
    textAttr("mpg", "Fuel economy", "Efficiency", OUTBACK, RAV4, "Up to 31 mpg", "38 to 43 mpg combined, hybrid"),
    textAttr("ev", "Electric range", "Efficiency", OUTBACK, RAV4, "None", "45 to 52 miles, plug-in"),
    textAttr("clearance", "Ground clearance", "Capability", OUTBACK, RAV4, "8.7 in; 9.5 in Wilderness", "8.1 in; 9.1 in Woodland"),
    textAttr("cargo", "Cargo space", "Capability", OUTBACK, RAV4, "34.6 cu ft; 80.5 folded", "Rear seat folds flat"),
    textAttr("safety", "Driver assistance", "Safety", OUTBACK, RAV4, "EyeSight", "Toyota Safety Sense 4.0"),
  ],
  faqs: [
    {
      question: "Is the Outback or the RAV4 cheaper?",
      answer:
        "The RAV4 starts $695 lower: $32,300 for the hybrid LE with front-wheel drive, against $32,995 for the Outback with all-wheel drive. Both prices are before delivery, which Subaru sets at $1,545.",
    },
    {
      question: "Which gets better gas mileage?",
      answer:
        "The RAV4. Toyota estimates 38 to 43 mpg combined for the 2027 hybrid. Subaru rates the Outback at up to 31 mpg.",
    },
    {
      question: "Is there a hybrid Outback for 2027?",
      answer:
        "Subaru's 2027 Outback lineup lists two gas engines: a 2.5-liter with 180 hp and a turbocharged 2.4-liter with 260 hp. Every 2027 RAV4 is a hybrid or plug-in hybrid.",
    },
    {
      question: "Which is better off-road?",
      answer:
        "The Outback has more ground clearance: 8.7 inches, or 9.5 on the Wilderness. Most RAV4s have 8.1 inches, and the Woodland has 9.1.",
    },
    {
      question: "How much can the Outback tow?",
      answer: "Up to 3,500 pounds with the turbo engine, and 2,700 pounds on the base model, when properly equipped.",
    },
    {
      question: "How far does the RAV4 plug-in hybrid go on electricity?",
      answer: "Toyota estimates 52 miles for the SE, 50 for the XSE, 46 for the Woodland and 45 for the GR SPORT.",
    },
  ],
  relatedComparisons: [
    { slug: "toyota-rav4-vs-honda-cr-v", title: "Toyota RAV4 vs Honda CR-V", category: "automotive" },
    { slug: "mazda-cx-5-vs-toyota-rav4", title: "Mazda CX-5 vs Toyota RAV4", category: "automotive" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "RAV4 for fuel economy and a plug-in option; Outback for standard AWD, clearance and towing.",
    keyFact: "Outback: from $32,995, AWD, up to 31 mpg. RAV4: from $32,300, hybrid, up to 43 mpg combined.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 36,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Subaru Outback vs Toyota RAV4 (2027)",
});

BUILT.metadata.metaDescription =
  "2027 Outback from $32,995 with AWD vs RAV4 hybrid from $32,300. Compare mpg, the plug-in RAV4, ground clearance, towing and cargo space.";

export const SUBARU_OUTBACK_VS_TOYOTA_RAV4: EditorialComparison = BUILT;
