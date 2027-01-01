import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Honda Odyssey vs Toyota Sienna, new page, 1 January 2027.
 * Sources, read 1 January 2027:
 * - hondanews.com 2027 Odyssey pricing and EPA ratings (September 9, 2026): EX-L $43,195, Sport-L
 *   $44,295, Touring $47,895, Elite $52,095, destination $1,595, 19/28/22 mpg on all trims.
 * - hondanews.com 2027 Odyssey specifications: 280 hp, front-wheel drive, 8 seats, cargo, towing.
 * - pressroom.toyota.com 2027 Sienna release (November 20, 2026): LE FWD $42,900 before handling
 *   fee; 251 hp; estimated 39/35/37 mpg on both drivetrains; cargo 75.2 and 101.0 cu ft; expected
 *   at dealers by early 2027.
 * - pressroom.toyota.com 2026 Sienna release (October 23, 2025): LE FWD $40,120, 36 mpg combined
 *   FWD, 35 AWD.
 * - Toyota 2025 Sienna source book: 33.5 cu ft behind row 3, legroom 39.9 / 38.7 in. No 2027
 *   figure could be read, so it is labelled as 2025 wherever it is used.
 * - IIHS minivan ratings (2027 Odyssey, 2026 Sienna); NHTSA ratings API (2027 both).
 * - EIA weekly regular gasoline, $3.318 on December 28, 2026; EPA label page for 15,000 miles.
 * Not found: 2027 Sienna prices by grade or for all-wheel drive, Toyota's handling fee, and a 2027
 * Sienna towing figure.
 * Yearly fuel = 15,000 / combined mpg x $3.318, rounded to the dollar; five years = 5 x that.
 * winnerName null.
 */

const PUBLISHED = "2027-01-01T00:00:00Z";
const UPDATED = "2027-01-01T00:00:00Z";

const ODYSSEY = "honda-odyssey";
const SIENNA = "toyota-sienna";

const SOURCES = [
  {
    name: "Honda Newsroom: 2027 Odyssey pricing and EPA ratings",
    url: "https://hondanews.com/en-US/honda-automobiles/releases/release-bb136e6e7af7ccb6b0336e10d811fb72-2027-honda-odyssey-pricing-and-epa-ratings-september",
    description: "Prices for all four trims, destination charge and EPA mpg, September 9, 2026.",
  },
  {
    name: "Honda Newsroom: 2027 Odyssey specifications",
    url: "https://hondanews.com/en-US/honda-automobiles/releases/release-cd3038fd419a0237069449e11003c5bd-2027-honda-odyssey-specifications-features",
    description: "Seats, cargo volume, legroom, horsepower and towing.",
  },
  {
    name: "Toyota USA Newsroom: 2027 Sienna",
    url: "https://pressroom.toyota.com/toyota-enhances-the-2027-sienna-with-comprehensive-powertrain-and-safety-upgrades/",
    description: "Starting price, horsepower, estimated mpg, seating, cargo and timing, November 20, 2026.",
  },
  {
    name: "Toyota USA Newsroom: 2026 Sienna",
    url: "https://pressroom.toyota.com/2026-toyota-sienna-packs-in-more-standard-features/",
    description: "2026 starting price and estimated mpg, October 23, 2025.",
  },
  {
    name: "Toyota: 2025 Sienna source book",
    url: "https://engage.toyota.com/static/sourcebooks/2025_sienna_en_SourceBook.pdf",
    description: "Cargo volume behind the third row and legroom, 2025 model.",
  },
  {
    name: "IIHS: minivan ratings",
    url: "https://www.iihs.org/ratings/class-summary/minivans",
    description: "Crash test ratings for the 2027 Odyssey and 2026 Sienna.",
  },
  {
    name: "NHTSA: 2027 Odyssey safety rating",
    url: "https://api.nhtsa.gov/SafetyRatings/VehicleId/23050",
    description: "Five stars overall.",
  },
  {
    name: "NHTSA: 2027 Sienna safety rating",
    url: "https://api.nhtsa.gov/SafetyRatings/VehicleId/22744",
    description: "Five stars for side crash, overall not rated.",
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
  "Pick the Toyota Sienna for most families: the 2027 LE seats eight for $42,900, gets an estimated 37 mpg and can have all-wheel drive. Pick the Honda Odyssey if you haul bulky loads, because it has more room behind the second and front rows. Over five years the Sienna comes out $4,880 cheaper in price and gas.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- The cheapest versions cost almost the same: $42,900 for the Sienna LE, $43,195 for the Odyssey EX-L.
- Gas is the real gap. The Odyssey gets 22 mpg combined and burns about $917 more a year.
- Behind the third row, the two vans hold nearly the same amount. Fold that row and the Odyssey pulls ahead.
- All-wheel drive is a Sienna option. The Odyssey is front-wheel drive only.
- Toyota expects the 2027 Sienna at dealers by early 2027. A 2026 Sienna LE starts $2,780 lower and uses nearly the same fuel.

## What one seat costs you

Both entry vans have eight seats, so price per seat is an easy way to compare them. We added five years of regular gas at the U.S. average of $3.318 a gallon (December 28, 2026), driving the EPA's standard 15,000 miles a year.

| | Odyssey EX-L (2027) | Sienna LE (2027) | Sienna LE (2026) |
| --- | --- | --- | --- |
| Price | $43,195 | $42,900 | $40,120 |
| Combined mpg | 22 | 37 | 36 |
| Gas per year | $2,262 | $1,345 | $1,383 |
| Gas for five years | $11,310 | $6,725 | $6,915 |
| Price plus five years of gas | $54,505 | $49,625 | $47,035 |
| Price per seat | $5,399 | $5,363 | $5,015 |
| Per seat with five years of gas | $6,813 | $6,203 | $5,879 |

*Table: front-wheel-drive vans with eight seats, U.S. starting prices in dollars before delivery. EPA mpg for the Odyssey, Toyota's estimate for the Sienna.*

The Sienna's lead grows by about $76 every month you keep it. There is no payback sum to do, because it is also the cheaper one to buy.

The last column deserves a look. The 2027 LE starts $2,780 higher than the 2026, and its extra 1 mpg saves only about $38 a year. What you pay for is equipment: a 12.3-inch touchscreen in place of an 8-inch one, a built-in dash cam and Toyota Safety Sense 4.0. If those don't matter to you, a leftover 2026 LE is the better deal.

## Cargo room, row by row

| Space behind | Odyssey | Sienna |
| --- | --- | --- |
| Third row | 32.8 cu ft | 33.5 cu ft (2025 figure) |
| Second row, third row folded | 86.6 cu ft | 75.2 cu ft |
| Front seats | 140.7 cu ft | 101.0 cu ft |

*Table: cubic feet, 2027 vans unless marked. Honda also gives larger maximum figures, 38.6 cubic feet behind its third row.*

With every seat in use, call it a draw. With the third row folded, the Odyssey holds 11.4 cubic feet more. For moving furniture or sheets of plywood it isn't close: 39.7 cubic feet more behind the front seats.

Adults fit in the back of either one. Third-row legroom is 38.1 inches in the Odyssey and 38.7 in the 2025 Sienna.

## Driving and towing

The Odyssey has a 280 hp engine and a 10-speed automatic. The Sienna is a hybrid with 251 hp combined, and Toyota gives the same 37 mpg estimate with front or all-wheel drive. If you live with snow, that settles it.

Honda rates the Odyssey to tow 3,500 pounds with its towing package. Toyota's 2027 release gives no towing number, so ask before you plan on pulling a trailer.

## Safety

Neither van has an IIHS award. Both struggle in the moderate overlap front test: the 2027 Odyssey rates Poor and the 2026 Sienna Marginal, one step better. Both rate Good in the small overlap and side tests. Headlights are Good on the Sienna and Acceptable on the Odyssey.

NHTSA gives the 2027 Odyssey five stars overall. It had not given the 2027 Sienna an overall score in the data we read, only five stars for side crashes and four for rollover.

## Who should pick which

- **Sienna LE:** school runs, long commutes, winter roads and the lowest running cost.
- **Odyssey EX-L:** big loads, and buyers who want the stronger engine.
- **2026 Sienna LE:** most of the same van for less, while stock lasts.

Honda's delivery charge is $1,595. Toyota adds a handling fee but doesn't state it in the Sienna release.

Not sure you need sliding doors? Compare [Honda Pilot vs Toyota Highlander](/compare/honda-pilot-vs-toyota-highlander), or the brands in [Honda vs Toyota](/compare/honda-vs-toyota). Browse [more car comparisons](/hub/cars).`;

const BUILT = buildEditorialComparison({
  slug: "honda-odyssey-vs-toyota-sienna",
  title: "Honda Odyssey vs Toyota Sienna",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "The Sienna is the better pick for most families: it costs slightly less, uses about $917 less gas a year and offers all-wheel drive. The Odyssey is the better pick for hauling, with far more room once seats are folded.\n\n2027 U.S. prices as of January 2027, before delivery.",
  category: "automotive",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: ODYSSEY,
      slug: ODYSSEY,
      name: "Honda Odyssey",
      shortDesc: "Honda's eight-seat minivan: four 2027 trims from $43,195 to $52,095, 280 hp and front-wheel drive.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: ["140.7 cubic feet behind the front seats", "280 hp", "Five stars overall from NHTSA for 2027"],
      cons: ["22 mpg combined", "No all-wheel drive", "Poor in the IIHS moderate overlap test"],
      bestFor: "Hauling bulky loads",
    },
    {
      id: SIENNA,
      slug: SIENNA,
      name: "Toyota Sienna",
      shortDesc: "Toyota's hybrid minivan, from $42,900 for 2027 with an estimated 37 mpg and optional all-wheel drive.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: ["Estimated 37 mpg combined", "All-wheel drive available", "$4,880 cheaper over five years with gas"],
      cons: ["101.0 cubic feet behind the front seats", "2027 model due at dealers by early 2027", "Marginal in the IIHS moderate overlap test (2026)"],
      bestFor: "Low fuel bills and winter driving",
    },
  ],
  keyDifferences: [
    { label: "Starting price, 2027", entityAValue: "$43,195", entityBValue: "$42,900", winner: "b" },
    { label: "Combined mpg", entityAValue: "22", entityBValue: "37 (Toyota estimate)", winner: "b" },
    { label: "Gas per year", entityAValue: "$2,262", entityBValue: "$1,345", winner: "b" },
    { label: "All-wheel drive", entityAValue: "Not offered", entityBValue: "Available", winner: "b" },
    { label: "Cargo behind second row", entityAValue: "86.6 cu ft", entityBValue: "75.2 cu ft", winner: "a" },
    { label: "Horsepower", entityAValue: "280", entityBValue: "251", winner: "a" },
  ],
  attributes: [
    textAttr("price", "Starting price, 2027", "Price", ODYSSEY, SIENNA, "$43,195, EX-L", "$42,900, LE FWD"),
    textAttr("delivery", "Delivery charge", "Price", ODYSSEY, SIENNA, "$1,595", "Extra, amount not stated"),
    textAttr("per-seat", "Price per seat, entry trim", "Price", ODYSSEY, SIENNA, "$5,399", "$5,363"),
    textAttr("mpg", "City, highway and combined mpg", "Running cost", ODYSSEY, SIENNA, "19, 28 and 22", "39, 35 and 37, estimated"),
    textAttr("five-year", "Price plus five years of gas", "Running cost", ODYSSEY, SIENNA, "$54,505", "$49,625"),
    textAttr("seats", "Seats", "Space", ODYSSEY, SIENNA, "8 on every trim", "8 on LE and some XLE; 7 on XSE and Platinum"),
    textAttr("cargo-2", "Cargo behind second row", "Space", ODYSSEY, SIENNA, "86.6 cu ft", "75.2 cu ft"),
    textAttr("cargo-1", "Cargo behind front seats", "Space", ODYSSEY, SIENNA, "140.7 cu ft", "101.0 cu ft"),
    textAttr("power", "Horsepower", "Powertrain", ODYSSEY, SIENNA, "280", "251, hybrid"),
    textAttr("drive", "Drive", "Powertrain", ODYSSEY, SIENNA, "Front-wheel drive", "Front-wheel or all-wheel drive"),
    textAttr("iihs", "IIHS moderate overlap front", "Safety", ODYSSEY, SIENNA, "Poor (2027)", "Marginal (2026)"),
  ],
  faqs: [
    {
      question: "Is the Sienna or the Odyssey better?",
      answer:
        "The Sienna for most families. It starts $295 lower for 2027, gets an estimated 37 mpg combined against 22 and can have all-wheel drive. The Odyssey is better if you regularly fold the seats to carry large things.",
    },
    {
      question: "How much does the Sienna save in gas?",
      answer:
        "About $917 a year. At 15,000 miles and $3.318 a gallon, the Odyssey uses $2,262 of regular and the 2027 Sienna $1,345. Over five years that is $4,585.",
    },
    {
      question: "Which minivan has more cargo space?",
      answer:
        "The Odyssey, once seats are folded: 86.6 cubic feet behind the second row against 75.2, and 140.7 behind the front seats against 101.0. With all three rows up they are about level.",
    },
    {
      question: "Does the Honda Odyssey come in all-wheel drive or as a hybrid?",
      answer: "No. All four 2027 trims have the same 280 hp gas engine and front-wheel drive. The Sienna is a hybrid on every grade and offers all-wheel drive.",
    },
    {
      question: "Should I buy a 2026 or a 2027 Sienna?",
      answer:
        "The 2026, if you find one at list price and can skip the new equipment. The LE started at $40,120, which is $2,780 less than the 2027, and 1 mpg less costs you about $38 a year. The 2027 adds a larger touchscreen, a dash cam, Toyota Safety Sense 4.0 and 6 more horsepower.",
    },
    {
      question: "Do both vans seat eight?",
      answer: "Every 2027 Odyssey does. On the Sienna it depends on the grade: the LE and some XLE vans seat eight, while the XSE and Platinum seat seven.",
    },
  ],
  relatedComparisons: [
    { slug: "honda-pilot-vs-toyota-highlander", title: "Honda Pilot vs Toyota Highlander", category: "automotive" },
    { slug: "honda-vs-toyota", title: "Honda vs Toyota", category: "automotive" },
    { slug: "toyota-rav4-vs-honda-cr-v", title: "Toyota RAV4 vs Honda CR-V", category: "automotive" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Sienna for price, fuel and all-wheel drive; Odyssey for cargo room with seats folded.",
    keyFact: "Price plus five years of gas: 2027 Sienna LE $49,625, 2027 Odyssey EX-L $54,505.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 41,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Honda Odyssey vs Toyota Sienna: Cost per Seat",
});

BUILT.metadata.metaDescription =
  "The 2027 Sienna costs $4,880 less than the Odyssey over five years with gas. Compare price per seat, cargo room by row, all-wheel drive and safety.";

export const HONDA_ODYSSEY_VS_TOYOTA_SIENNA: EditorialComparison = BUILT;
