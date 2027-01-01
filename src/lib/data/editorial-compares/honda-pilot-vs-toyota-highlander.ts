import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Honda Pilot vs Toyota Highlander, new page, 1 January 2027.
 * What is on sale: the 2027 Pilot (since December 14, 2026) and the 2026 Highlander (gas and
 * hybrid, AWD standard). Toyota has no 2027 Highlander. The electric one was announced on February
 * 10, 2026 as a 2027 model; Toyota's newsroom now calls it a 2028, with sales expected to begin in
 * early 2027 and no price yet. The Grand Highlander is a separate, longer 2027 model.
 * Sources, read 1 January 2027:
 * - hondanews.com 2027 Pilot pricing and EPA ratings (December 14, 2026) and specifications.
 * - pressroom.toyota.com 2026 Highlander release (September 5, 2025): gas XLE $45,270, hybrid XLE
 *   $47,020, estimated 24 and 35 mpg combined, 265 and 243 hp, towing 5,000 and 3,500 lb.
 * - toyota.com Highlander compare tool: 2026 XLE AWD gas $45,570, delivery $1,495, 16.0 cu ft,
 *   24 mpg. That is $300 more than the release; no newer hybrid price could be read.
 * - Toyota 2025 Highlander source book: 16.0 cu ft and 28 in of legroom for row 3.
 * - pressroom.toyota.com 2028 Highlander and 2027 Grand Highlander (October 1, 2026) releases.
 * - Toyota 2024 Grand Highlander brochure: 20.6 cu ft with all seats up.
 * - IIHS midsize SUV ratings; NHTSA ratings API.
 * - EIA weekly regular gasoline, $3.318 on December 28, 2026; EPA label page for 15,000 miles.
 * Yearly fuel = 15,000 / combined mpg x $3.318, rounded to the dollar; five years = 5 x that.
 * winnerName null.
 */

const PUBLISHED = "2027-01-01T00:00:00Z";
const UPDATED = "2027-01-01T00:00:00Z";

const PILOT = "honda-pilot";
const HIGHLANDER = "toyota-highlander";

const SOURCES = [
  {
    name: "Honda Newsroom: 2027 Pilot pricing and EPA ratings",
    url: "https://hondanews.com/en-US/honda-automobiles/releases/release-13ba6c2e3059d1e0065b1d398b0c27a9-2027-honda-pilot-pricing-and-epa-ratings",
    description: "Prices for every 2027 Pilot trim, destination charge and EPA mpg, December 14, 2026.",
  },
  {
    name: "Honda Newsroom: 2027 Pilot specifications",
    url: "https://hondanews.com/en-US/honda-automobiles/releases/release-13ba6c2e3059d1e0065b1d398b0b988e-2027-honda-pilot-specifications-features",
    description: "Seats, cargo volume, legroom, horsepower and towing.",
  },
  {
    name: "Toyota USA Newsroom: 2026 Highlander",
    url: "https://pressroom.toyota.com/2026-toyota-highlander-gets-standard-all-wheel-drive-across-the-lineup/",
    description: "Gas and hybrid starting prices, estimated mpg, horsepower, seating and towing, September 5, 2025.",
  },
  {
    name: "Toyota: 2026 Highlander comparison tool",
    url: "https://www.toyota.com/highlander/compare",
    description: "Later price for the gas XLE, delivery charge and cargo capacity.",
  },
  {
    name: "Toyota USA Newsroom: 2028 Highlander",
    url: "https://pressroom.toyota.com/elevated-style-meets-modern-power-in-the-next-generation-2028-toyota-highlander/",
    description: "The electric Highlander: sales timing, range, seats and cargo volume.",
  },
  {
    name: "Toyota USA Newsroom: What's New for 2027",
    url: "https://pressroom.toyota.com/whats-new-for-2027/",
    description: "Toyota's 2027 models: the Grand Highlander is there, the Highlander isn't.",
  },
  {
    name: "Toyota USA Newsroom: 2027 Grand Highlander",
    url: "https://pressroom.toyota.com/room-with-a-view-toyota-grand-highlander-adds-woodland-edition-for-2027/",
    description: "Starting prices, estimated mpg, seating and third-row legroom, October 1, 2026.",
  },
  {
    name: "Toyota: 2025 Highlander source book",
    url: "https://engage.toyota.com/static/sourcebooks/2025_highlander_en_SourceBook.pdf",
    description: "Third-row legroom and cargo volume behind the third row, 2025 model.",
  },
  {
    name: "IIHS: midsize SUV ratings",
    url: "https://www.iihs.org/ratings/class-summary/midsize-suvs",
    description: "Crash test ratings for the 2027 Pilot, 2026 Highlander and 2027 Grand Highlander.",
  },
  {
    name: "NHTSA: 2027 Pilot safety rating",
    url: "https://api.nhtsa.gov/SafetyRatings/VehicleId/22664",
    description: "Five stars overall, all-wheel drive.",
  },
  {
    name: "NHTSA: 2026 Highlander safety rating",
    url: "https://api.nhtsa.gov/SafetyRatings/VehicleId/21664",
    description: "Five stars overall, all-wheel drive.",
  },
  {
    name: "U.S. Energy Information Administration: gasoline prices",
    url: "https://www.eia.gov/petroleum/gasdiesel/",
    description: "U.S. average for regular gasoline, $3.318 a gallon on December 28, 2026.",
  },
  {
    name: "EPA: gasoline vehicle label",
    url: "https://www.epa.gov/fueleconomy/text-version-gasoline-label",
    description: "The 15,000 miles a year the EPA uses for annual fuel cost.",
  },
];

const SHORT_ANSWER =
  "Pick the Honda Pilot if you will use all three rows: it seats eight, has 18.6 cubic feet behind the third row and starts at $42,595. Pick the Toyota Highlander Hybrid if fuel cost matters more: an estimated 35 mpg repays its higher price in about two and a half years. The Highlander on sale now is the 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Honda's 2027 Pilot went on sale on December 14, 2026. Toyota has no 2027 Highlander.
- The electric Highlander is now a 2028 model. Toyota expects sales to begin in early 2027 and hasn't given a price.
- With all-wheel drive, the Pilot starts at $44,695, the gas Highlander at $45,270 and the hybrid at $47,020.
- The Highlander Hybrid uses about $948 less gas a year than an all-wheel-drive Pilot.
- If you want a Toyota with a roomier third row, that is the Grand Highlander, from $42,560.

## Which Highlander can you buy today?

Three Toyotas share the name, and it is easy to mix them up:

- **2026 Highlander:** the gas and hybrid SUV. All-wheel drive is standard, and the cheapest grade is now the XLE.
- **2028 Highlander:** electric only. Toyota first announced it in February 2026 as a 2027 model. Its estimated range is 270 to 315 miles, and the first ones are all-wheel drive with the larger battery.
- **2027 Grand Highlander:** a separate gas or hybrid model with more third-row legroom. Toyota said the 2027 would start arriving in late 2026.

So a fair fight today is a new Pilot against a 2026 Highlander. Toyota's newsroom doesn't say how long the 2026 will stay in stock.

## Price, gas and payback

We costed 15,000 miles a year, the EPA's usual figure, at $3.318 a gallon for regular, the national average on December 28, 2026.

| | Pilot Sport AWD (2027) | Highlander XLE (2026) | Highlander Hybrid XLE (2026) |
| --- | --- | --- | --- |
| Price | $44,695 | $45,270 | $47,020 |
| Combined mpg | 21 | 24 | 35 |
| Gas per year | $2,370 | $2,074 | $1,422 |
| Gas for five years | $11,850 | $10,370 | $7,110 |
| Price plus five years of gas | $56,545 | $55,640 | $54,130 |
| Standard seats | 8 | 7 | 7 |
| Price per standard seat | $5,587 | $6,467 | $6,717 |

*Table: all-wheel-drive versions, U.S. launch prices in dollars before delivery. EPA mpg for the Pilot, Toyota's estimates for the Highlander.*

The hybrid costs $2,325 more than the Pilot and saves $948 a year, so it is ahead after about 2.5 years. Five years in, it is $2,415 cheaper. The gas Highlander also passes the Pilot, after about two years.

Per seat, the order flips. The Pilot is $880 a seat cheaper than the gas Highlander. An eight-seat bench is optional on the Highlander XLE.

One warning on price: Toyota's site has since put the gas XLE at $45,570, $300 more than at launch. If the hybrid went up by the same amount, its payback would be about 2.8 years.

Don't need all-wheel drive? The front-drive Pilot Sport is $42,595 and 22 mpg. The Highlander no longer comes that way.

## The third row and what fits behind it

| | Pilot | Highlander | Grand Highlander |
| --- | --- | --- | --- |
| Cargo behind third row | 18.6 cu ft | 16.0 cu ft | 20.6 cu ft (2024 figure) |
| Third-row legroom | 32.5 in | 28 in (2025 figure) | 33.5 in |
| Seats | 8 | 7 or 8 | 7 or 8 |

*Table: inches and cubic feet, 2027 Pilot and Grand Highlander, 2026 Highlander, unless marked.*

The Pilot gives third-row passengers 4.5 inches more legroom than the Highlander. Twenty-eight inches is tight for an adult. For weekly use by teenagers, choose the Pilot or the Grand Highlander.

The electric Highlander won't fix this: Toyota lists 15.9 cubic feet with its third row up.

## Towing and power

An all-wheel-drive Pilot and a gas Highlander both tow 5,000 pounds. The Highlander Hybrid and the front-drive Pilot are limited to 3,500. The Pilot has 285 hp, the gas Highlander 265 and the hybrid 243.

## Safety

NHTSA gives both five stars overall. IIHS gives the 2027 Pilot an Acceptable rating in the moderate overlap front test and the 2026 Highlander a Marginal, one grade lower. Both are Good in the small overlap and side tests. Neither has an award.

## Who should pick which

- **Pilot Sport:** big families, full third rows and trailers up to 5,000 pounds with all-wheel drive.
- **Highlander Hybrid XLE:** two adults, one or two kids, long commutes and an occasional third row.
- **Grand Highlander:** Toyota fans who would otherwise outgrow the Highlander.
- **Wait for the 2028 Highlander** only if you want an electric SUV and can charge at home.

Carrying seven people every week? A minivan is easier: see [Honda Odyssey vs Toyota Sienna](/compare/honda-odyssey-vs-toyota-sienna). If two rows are enough, read [Toyota RAV4 vs Honda CR-V](/compare/toyota-rav4-vs-honda-cr-v). Browse [more car comparisons](/hub/cars).`;

const BUILT = buildEditorialComparison({
  slug: "honda-pilot-vs-toyota-highlander",
  title: "Honda Pilot vs Toyota Highlander",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "The 2027 Pilot is the better three-row family SUV: eight seats, more third-row legroom and more cargo room. The 2026 Highlander Hybrid is the better pick if you drive a lot, because its fuel savings repay the higher price in about 2.5 years.\n\nU.S. launch prices, before delivery. Toyota has no 2027 Highlander; the electric one is a 2028 model.",
  category: "automotive",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: PILOT,
      slug: PILOT,
      name: "Honda Pilot",
      shortDesc: "Honda's three-row SUV with eight seats and a 285 hp V6, from $42,595 for 2027.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: ["Eight seats standard", "32.5 inches of third-row legroom", "Tows 5,000 pounds with all-wheel drive"],
      cons: ["21 mpg combined with all-wheel drive", "No hybrid version", "Acceptable, not Good, in the IIHS moderate overlap test"],
      bestFor: "Full third rows",
    },
    {
      id: HIGHLANDER,
      slug: HIGHLANDER,
      name: "Toyota Highlander",
      shortDesc: "Toyota's three-row SUV. The 2026 comes as gas from $45,270 or hybrid from $47,020, both with all-wheel drive.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: ["Estimated 35 mpg combined as a hybrid", "All-wheel drive standard", "Lowest five-year cost of the three we costed"],
      cons: ["16.0 cubic feet behind the third row", "28 inches of third-row legroom (2025 figure)", "Hybrid tows 3,500 pounds"],
      bestFor: "High mileage with an occasional third row",
    },
  ],
  keyDifferences: [
    { label: "Cheapest with all-wheel drive", entityAValue: "$44,695", entityBValue: "$45,270 gas, $47,020 hybrid", winner: "a" },
    { label: "Combined mpg, all-wheel drive", entityAValue: "21", entityBValue: "24 gas, 35 hybrid (Toyota estimates)", winner: "b" },
    { label: "Price plus five years of gas", entityAValue: "$56,545", entityBValue: "$54,130 as a hybrid", winner: "b" },
    { label: "Cargo behind third row", entityAValue: "18.6 cu ft", entityBValue: "16.0 cu ft", winner: "a" },
    { label: "Third-row legroom", entityAValue: "32.5 in", entityBValue: "28 in (2025 figure)", winner: "a" },
    { label: "IIHS moderate overlap front", entityAValue: "Acceptable (2027)", entityBValue: "Marginal (2026)", winner: "a" },
  ],
  attributes: [
    textAttr("year", "Newest model on sale", "Basics", PILOT, HIGHLANDER, "2027", "2026; electric 2028 expected early 2027"),
    textAttr("price", "Starting price", "Price", PILOT, HIGHLANDER, "$42,595 FWD; $44,695 AWD", "$45,270 gas; $47,020 hybrid"),
    textAttr("delivery", "Delivery charge", "Price", PILOT, HIGHLANDER, "$1,595", "$1,495"),
    textAttr("fuel", "Gas per year, all-wheel drive", "Running cost", PILOT, HIGHLANDER, "$2,370", "$2,074 gas; $1,422 hybrid"),
    textAttr("seats", "Seats", "Space", PILOT, HIGHLANDER, "8", "7, or 8 with optional bench"),
    textAttr("cargo", "Cargo behind third row", "Space", PILOT, HIGHLANDER, "18.6 cu ft", "16.0 cu ft"),
    textAttr("legroom", "Third-row legroom", "Space", PILOT, HIGHLANDER, "32.5 in", "28 in (2025 figure)"),
    textAttr("power", "Horsepower", "Powertrain", PILOT, HIGHLANDER, "285", "265 gas; 243 hybrid"),
    textAttr("towing", "Towing", "Capability", PILOT, HIGHLANDER, "5,000 lb AWD; 3,500 lb FWD", "5,000 lb gas; 3,500 lb hybrid"),
    textAttr("iihs", "IIHS moderate overlap front", "Safety", PILOT, HIGHLANDER, "Acceptable (2027)", "Marginal (2026)"),
    textAttr("nhtsa", "NHTSA overall", "Safety", PILOT, HIGHLANDER, "5 stars (2027)", "5 stars (2026)"),
  ],
  faqs: [
    {
      question: "Is the Honda Pilot bigger than the Toyota Highlander?",
      answer:
        "Inside, yes. The Pilot has 18.6 cubic feet behind the third row against 16.0, and 32.5 inches of third-row legroom against 28 in Toyota's 2025 figures. It also seats eight on every trim, while the Highlander seats seven unless you add the bench.",
    },
    {
      question: "Is there a 2027 Toyota Highlander?",
      answer:
        "No. Toyota announced the electric Highlander in February 2026 as a 2027 model but now calls it a 2028, with sales expected to begin in early 2027. The gas and hybrid Highlander you can buy is the 2026.",
    },
    {
      question: "Will Toyota stop making a gas Highlander?",
      answer:
        "The 2028 Highlander is electric only, and Toyota's 2027 lineup has no gas or hybrid Highlander. The Grand Highlander still offers both, from $42,560 for gas and $45,910 for the hybrid.",
    },
    {
      question: "Does the Honda Pilot come as a hybrid?",
      answer: "No. Every 2027 Pilot has a 285 hp 3.5-liter V6, rated at 20 to 22 mpg combined. For a hybrid with three rows, Toyota sells the Highlander Hybrid and Grand Highlander Hybrid.",
    },
    {
      question: "What is the difference between the Highlander and the Grand Highlander?",
      answer:
        "Mostly the third row. The Grand Highlander has 33.5 inches of third-row legroom against 28 in the regular one. The 2027 Grand Highlander starts at $42,560 with front-wheel drive, which is less than the $45,270 launch price of a 2026 Highlander with all-wheel drive.",
    },
    {
      question: "How long does the Highlander Hybrid take to pay for itself?",
      answer:
        "About 2.5 years against an all-wheel-drive Pilot Sport, at 15,000 miles a year and $3.318 a gallon. It costs $2,325 more and saves $948 a year. Against the gas Highlander it takes about 2.7 years.",
    },
  ],
  relatedComparisons: [
    { slug: "honda-odyssey-vs-toyota-sienna", title: "Honda Odyssey vs Toyota Sienna", category: "automotive" },
    { slug: "toyota-rav4-vs-honda-cr-v", title: "Toyota RAV4 vs Honda CR-V", category: "automotive" },
    { slug: "honda-vs-toyota", title: "Honda vs Toyota", category: "automotive" },
    { slug: "subaru-outback-vs-toyota-rav4", title: "Subaru Outback vs Toyota RAV4", category: "automotive" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Pilot for third-row and cargo room; Highlander Hybrid for fuel cost.",
    keyFact: "Price plus five years of gas with all-wheel drive: Highlander Hybrid $54,130, gas Highlander $55,640, Pilot Sport $56,545.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 40,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Honda Pilot vs Toyota Highlander (2027)",
});

BUILT.metadata.metaDescription =
  "2027 Pilot from $42,595 vs 2026 Highlander Hybrid at 35 mpg. See five-year cost, third-row room, towing, and why there is no 2027 Highlander.";

export const HONDA_PILOT_VS_TOYOTA_HIGHLANDER: EditorialComparison = BUILT;
