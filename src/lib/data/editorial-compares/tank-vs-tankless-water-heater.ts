import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Tank vs Tankless Water Heater, rebuilt 30 December 2026 from the hidden-pages queue (6 of 10) and
 * unhidden. The DB row gave install prices ($400-$800, $1,200-$3,500), a "2025 DOE" savings figure,
 * footprints, flow rates and lifespans with no source.
 * Demand: "tank vs tankless water heater" about 2,400 US searches a month (Semrush, Dec 26 2026).
 * Original publish date kept; entity slugs kept from the DB row.
 * Sources (read Dec 30, 2026):
 * - U.S. Department of Energy, Energy Saver guide (PDF, pp. 18-20): tankless can be 24%-34% more energy
 *   efficient than storage for homes using 41 gallons or less of hot water a day, 8%-14% for homes using
 *   around 86 gallons; you may need two or more tankless units to keep up with demand; storage heaters
 *   last 10-15 years, tankless can last more than 20; heat pump water heaters can be two to three times
 *   more efficient than conventional electric ones.
 * - ENERGY STAR gas tankless benefits page: an ENERGY STAR tankless saves a family of four $95 a year
 *   ($1,800 over its life) on gas bills against a standard gas storage model.
 * - ENERGY STAR gas storage benefits page: 8% less energy, $25 a year for a family of four.
 * - ENERGY STAR Technical Bulletin, demand water heaters: standby time can be 96% of a storage heater's
 *   operating time each day; size tankless units by peak demand, larger in colder climates.
 * No government source gives a purchase or install price, so the page gives none. Federal tax credits
 * listed by ENERGY STAR ran through December 31, 2025, so they're not offered as current.
 * Category moved from "general" (no category page) to "products". winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-08-26T16:48:47.631Z";
const UPDATED = "2026-12-30T00:00:00Z";

const TANK = "tank-water-heater";
const TANKLESS = "tankless-water-heater";

const DOE_GUIDE = "https://www.energy.gov/sites/default/files/2022-08/energy-saver-guide-2022.pdf";
const ES_TANKLESS = "https://www.energystar.gov/products/whole_home_tankless_gas_water_heaters/benefits-savings";
const ES_STORAGE = "https://www.energystar.gov/products/high_efficiency_gas_storage_water_heaters/benefits-savings";
const ES_BULLETIN =
  "https://www.energystar.gov/sites/default/files/asset/document/Technical_Bulletin_ENERGY_STAR_Demand_Water_Heaters_508_0.pdf";

const SHORT_ANSWER =
  "A tankless water heater uses less energy and lasts longer: the Department of Energy puts the saving at 24%-34% for homes using up to 41 gallons of hot water a day, and the life at more than 20 years against 10-15 for a tank. A tank is the simpler choice for a big household running several showers at once, where one tankless unit may not keep up.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- **Energy:** tankless heaters heat water only when you use it. The Department of Energy says they can be 24%-34% more efficient for homes using 41 gallons or less a day, and 8%-14% for homes using around 86 gallons.
- **Life:** storage heaters last 10-15 years; tankless heaters can last more than 20, the Department of Energy says.
- **Demand:** a tankless unit makes a set number of gallons a minute. A busy household may need two or more to keep up.
- **Bills:** ENERGY STAR says its certified gas tankless models save a family of four about $95 a year on gas against a standard gas tank.

## Side by side

| | Tank (storage) | Tankless (on demand) |
| --- | --- | --- |
| How it heats | Keeps a tank of water hot | Heats water as it flows through |
| Energy use | Loses heat while it waits | 24%-34% less for homes using up to 41 gallons a day |
| Typical life | 10-15 years | More than 20 years |
| Several showers at once | Until the tank runs out | Limited by gallons a minute |
| ENERGY STAR gas saving | $25 a year | $95 a year |

*Table: U.S. Department of Energy and ENERGY STAR, read December 2026. ENERGY STAR savings are for a family of four against a standard gas storage heater.*

## Why a tank wastes energy

A storage heater keeps its water hot all day. ENERGY STAR notes that this standby time can make up 96% of a storage heater's operating time each day, which is where a tankless unit saves.

## Why tankless doesn't suit every home

Tankless units are rated in gallons per minute, and ENERGY STAR says colder climates generally need higher-capacity units. It says to size one by peak demand, with every shower and appliance you might run at once. The Department of Energy says a household with heavy use may need two or more units, and both types need an installer's advice before you buy.

## A third option for electric homes

If you heat water with electricity, a heat pump water heater can be two to three times more efficient than a conventional electric heater, the Department of Energy says. It still has a tank, but it moves heat from the air instead of making it.

## Who should pick which

- **Pick tankless if** your household uses up to about 40 gallons of hot water a day and you plan to stay more than 10 years.
- **Pick a tank if** several people often shower at the same time and you don't want to fit two tankless units.
- **Get installed quotes for both:** no government source publishes typical prices, and installation work differs a lot from home to home.`;

const BUILT = buildEditorialComparison({
  slug: "tank-vs-tankless-water-heater",
  title: "Tank vs Tankless Water Heater",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Tankless is the better long-term choice for most small and medium households: the Department of Energy puts its saving at 24%-34% for homes using up to 41 gallons of hot water a day, and its life at more than 20 years. A tank is the better fit when several showers run at once, because one tankless unit may not keep up.\n\nFigures from the U.S. Department of Energy and ENERGY STAR, December 2026. Get installed quotes for both before deciding.",
  category: "products",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: TANK,
      slug: TANK,
      name: "Tank Water Heater",
      shortDesc: "Keeps a tank of water hot, ready for use.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: ["Handles several showers at once until the tank runs out", "Keeps a full tank ready to use", "Heat pump versions save energy on electric"],
      cons: ["Loses heat while it waits", "Lasts 10-15 years", "ENERGY STAR gas models save only about $25 a year"],
      bestFor: "Large households that run several showers at once",
    },
    {
      id: TANKLESS,
      slug: TANKLESS,
      name: "Tankless Water Heater",
      shortDesc: "Heats water only as it flows, with no storage tank.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: ["24%-34% more efficient for lower-use homes", "Can last more than 20 years", "ENERGY STAR gas models save about $95 a year", "No standby heat loss from a stored tank"],
      cons: ["Output limited to gallons a minute", "Busy homes may need two units", "Needs an installer's advice before buying"],
      bestFor: "Small and medium households that plan to stay",
    },
  ],
  keyDifferences: [
    { label: "Energy use", entityAValue: "Loses heat while it waits", entityBValue: "24%-34% less for homes using up to 41 gallons a day", winner: "b" },
    { label: "Typical life", entityAValue: "10-15 years", entityBValue: "More than 20 years", winner: "b" },
    { label: "Several showers at once", entityAValue: "Until the tank runs out", entityBValue: "Limited by gallons a minute", winner: "a" },
    { label: "ENERGY STAR gas saving (family of four)", entityAValue: "$25 a year", entityBValue: "$95 a year", winner: "b" },
  ],
  attributes: [
    textAttr("how", "How it heats", "Basics", TANK, TANKLESS, "Keeps a tank of water hot", "Heats water as it flows"),
    textAttr("energy", "Energy use", "Running cost", TANK, TANKLESS, "Standby heat loss", "24%-34% less (up to 41 gal a day)", "b"),
    textAttr("highuse", "Energy use, heavy-use home", "Running cost", TANK, TANKLESS, "Baseline", "8%-14% less (about 86 gal a day)", "b"),
    textAttr("life", "Typical life", "Ownership", TANK, TANKLESS, "10-15 years", "More than 20 years", "b"),
    textAttr("demand", "Several showers at once", "Use", TANK, TANKLESS, "Until the tank runs out", "May need two or more units", "a"),
    textAttr("estar", "ENERGY STAR gas saving", "Running cost", TANK, TANKLESS, "$25 a year", "$95 a year", "b"),
  ],
  faqs: [
    {
      question: "Is a tankless water heater worth it?",
      answer:
        "Often, if your home uses up to about 40 gallons of hot water a day and you plan to stay. The Department of Energy says tankless can be 24%-34% more efficient there and last more than 20 years, against 10-15 for a tank.",
    },
    {
      question: "Can a tankless water heater run two showers at once?",
      answer:
        "It depends on its gallons-a-minute rating and how cold your incoming water is. The Department of Energy says a busy household may need two or more tankless units to keep up.",
    },
    {
      question: "How long do tank and tankless water heaters last?",
      answer:
        "Storage water heaters last 10-15 years, and tankless water heaters can last more than 20 years, the Department of Energy says.",
    },
    {
      question: "How much does a tankless water heater save?",
      answer:
        "ENERGY STAR says a certified gas tankless model saves a family of four about $95 a year, or $1,800 over its life, on gas bills against a standard gas storage heater.",
    },
    {
      question: "What about a heat pump water heater?",
      answer:
        "For electric homes, the Department of Energy says a heat pump water heater can be two to three times more efficient than a conventional electric water heater. It keeps a tank but heats it with a heat pump.",
    },
  ],
  relatedComparisons: [],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Tankless for lower-use homes that plan to stay; a tank for households running several showers at once.",
    keyFact: "DOE: tankless 24%-34% more efficient (up to 41 gal a day) and can last 20+ years; tanks 10-15 years.",
  },
  citationStats: {
    sourceCount: 4,
    dataPointCount: 22,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-30",
    sources: [
      { name: "U.S. Department of Energy: Energy Saver guide", url: DOE_GUIDE },
      { name: "ENERGY STAR: gas tankless water heaters", url: ES_TANKLESS },
      { name: "ENERGY STAR: gas storage water heaters", url: ES_STORAGE },
      { name: "ENERGY STAR: demand water heater bulletin", url: ES_BULLETIN },
    ],
  },
  resources: [
    { type: "external", label: "U.S. Department of Energy: Energy Saver guide", url: DOE_GUIDE, description: "Water heating chapter: tankless savings, lifespans and heat pump water heaters." },
    { type: "external", label: "ENERGY STAR: gas tankless water heaters", url: ES_TANKLESS, description: "Yearly and lifetime savings of certified tankless models." },
    { type: "external", label: "ENERGY STAR: gas storage water heaters", url: ES_STORAGE, description: "Savings of certified gas storage models." },
    { type: "external", label: "ENERGY STAR: demand water heater bulletin", url: ES_BULLETIN, description: "How tankless units work, standby loss and sizing by peak demand." },
  ],
  metaTitle: "Tank vs Tankless Water Heater: Which to Buy",
});

BUILT.metadata.metaDescription =
  "Tankless water heaters can be 24%-34% more efficient and last 20+ years, per the Department of Energy, but a tank handles several showers at once. Compare.";

export const TANK_VS_TANKLESS_WATER_HEATER: EditorialComparison = BUILT;
