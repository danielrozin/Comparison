import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Toyota Camry vs Toyota Corolla (sedans), new page, 1 January 2027.
 * Sources, read 1 January 2027:
 * - pressroom.toyota.com 2027 Camry release (October 13, 2026): from $29,700 before Dealer
 *   Processing and Handling; 225 hp FWD, 232 hp AWD; LE FWD manufacturer-estimated 51 mpg
 *   combined; AWD on all five grades; Toyota Safety Sense 3.0; hybrid battery 10 yr/150,000 mi.
 * - pressroom.toyota.com 2027 Corolla release: LE $23,325, Hybrid LE $25,175, Hybrid LE AWD
 *   $26,575, other grades, handling fee $1,295; 35 mpg combined LE, 50 Hybrid LE FWD and XLE.
 * - pressroom.toyota.com 2027 Corolla (169 hp) and Corolla Hybrid (138 hp) vehicle pages.
 * - toyota.com Camry vs Accord and Corolla vs Civic pages: 2026 trunk, rear legroom, length.
 * - IIHS midsize and small car ratings, 2027 models; NHTSA ratings API, 2027 models.
 * - EIA weekly regular gasoline, $3.318 on December 28, 2026; EPA label page for 15,000 miles.
 * Not found: 2027 Camry prices by grade, its handling fee and mpg for grades other than LE FWD
 * (Toyota's price PDF, spec PDFs and fueleconomy.gov did not load). 2027 cabin sizes not read,
 * so the 2026 figures are labelled as 2026.
 * Yearly fuel = 15,000 / combined mpg x $3.318, rounded to the dollar; five years = 5 x that.
 * winnerName null.
 */

const PUBLISHED = "2027-01-01T00:00:00Z";
const UPDATED = "2027-01-01T00:00:00Z";

const CAMRY = "toyota-camry";
const COROLLA = "toyota-corolla";

const SOURCES = [
  {
    name: "Toyota USA Newsroom: 2027 Camry",
    url: "https://pressroom.toyota.com/2027-toyota-camry-brings-hybrid-power-and-standout-style-to-every-drive/",
    description: "Starting price, horsepower, estimated mpg for the LE, all-wheel drive and warranty, October 13, 2026.",
  },
  {
    name: "Toyota USA Newsroom: 2027 Corolla",
    url: "https://pressroom.toyota.com/built-for-generations-toyota-corolla-celebrates-60-years-with-2027-special-edition/",
    description: "Prices for every 2027 Corolla grade, the $1,295 handling fee and estimated mpg.",
  },
  {
    name: "Toyota USA Newsroom: 2027 Corolla sedan",
    url: "https://pressroom.toyota.com/vehicle/2027-toyota-corolla/",
    description: "Gas engine output and estimated mpg for the LE.",
  },
  {
    name: "Toyota: 2026 Camry vs Honda Accord",
    url: "https://www.toyota.com/camry/camry-vs-accord/",
    description: "2026 Camry cargo space, rear legroom and length.",
  },
  {
    name: "Toyota: 2026 Corolla vs Honda Civic",
    url: "https://www.toyota.com/corolla/corolla-vs-civic/",
    description: "2026 Corolla cargo space, rear legroom and length.",
  },
  {
    name: "IIHS: midsize car ratings",
    url: "https://www.iihs.org/ratings/class-summary/midsize-cars",
    description: "2027 Camry crash test ratings and Top Safety Pick+ award.",
  },
  {
    name: "IIHS: small car ratings",
    url: "https://www.iihs.org/ratings/class-summary/small-cars",
    description: "2027 Corolla sedan crash test ratings.",
  },
  {
    name: "Toyota USA Newsroom: 2027 Corolla Hybrid",
    url: "https://pressroom.toyota.com/?p=118672",
    description: "Hybrid horsepower, estimated mpg and available all-wheel drive.",
  },
  {
    name: "NHTSA: 2027 Camry Hybrid safety rating",
    url: "https://api.nhtsa.gov/SafetyRatings/VehicleId/22722",
    description: "Five stars overall, front-wheel drive.",
  },
  {
    name: "NHTSA: 2027 Corolla safety rating",
    url: "https://api.nhtsa.gov/SafetyRatings/VehicleId/22725",
    description: "Five stars overall, gas sedan.",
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
  "Pick the Corolla Hybrid if price matters most: at $25,175 it costs $4,525 less than the cheapest Camry and uses almost the same fuel, an estimated 50 mpg against 51. Pick the Camry if adults ride in the back or you want its stronger crash test record and 225 horsepower. It starts at $29,700.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Every 2027 Camry is a hybrid. The Corolla comes as a gas car from $23,325 or a hybrid from $25,175.
- A Camry LE saves about $446 a year in gas against the gas Corolla LE. Against the Corolla Hybrid it saves $19.
- Going from the gas Corolla to the hybrid costs $1,850 and pays back in a little over four years.
- The Camry has more rear legroom: 38.0 inches against 34.8, on the 2026 cars.
- The 2027 Camry is an IIHS Top Safety Pick+. The 2027 Corolla sedan has no IIHS award.

## Price and five years of gas

Gas is where you'd expect the smaller car to win. It doesn't, unless you buy the hybrid. We took the average U.S. price of regular on December 28, 2026, which was $3.318 a gallon, and 15,000 miles a year, the distance the EPA uses on window stickers.

| | Camry LE | Corolla LE (gas) | Corolla Hybrid LE |
| --- | --- | --- | --- |
| Price | $29,700 | $23,325 | $25,175 |
| Combined mpg | 51 | 35 | 50 |
| Gas per year | $976 | $1,422 | $995 |
| Gas for five years | $4,880 | $7,110 | $4,975 |
| Price plus five years of gas | $34,580 | $30,435 | $30,150 |

*Table: 2027 front-wheel-drive sedans, U.S. starting prices before Toyota's handling fee, Toyota's estimated mpg, gas in dollars at $3.318 a gallon and 15,000 miles a year.*

Three things come out of that:

- **The Corolla Hybrid is the cheapest of the three over five years.** It passes the gas Corolla after about 4.3 years: $1,850 more to buy, $427 a year less to fuel.
- **The Camry doesn't earn back its price on gas.** Against the gas Corolla the gap is $6,375 and the yearly saving is $446, so it would take about 14 years.
- **Camry against Corolla Hybrid is a question of space, not fuel.** The $4,525 gap equals about four and a half years of gas for the Corolla Hybrid.

Drive 7,500 miles a year and every yearly gas figure halves. The gas Corolla then stays ahead of the hybrid for more than eight years.

## What the extra $4,525 buys

| | Camry | Corolla |
| --- | --- | --- |
| Rear legroom | 38.0 in | 34.8 in |
| Trunk | 15.1 cu ft | 13.1 cu ft |
| Overall length | 193.5 in | 182.5 in |

*Table: 2026 sedans, in inches and cubic feet, from Toyota. Ask the dealer for the 2027 figures.*

You get 3.2 inches more rear legroom and 2 more cubic feet of trunk. The price is a car that is 11 inches longer, which matters in a tight garage or on a city street.

You also get more power. The Camry makes 225 hp with front-wheel drive and 232 hp with all-wheel drive. The gas Corolla makes 169 hp and the Corolla Hybrid 138 hp. You'd notice that gap when joining a highway with four people on board.

## All-wheel drive

Both offer it. Toyota sells all-wheel drive on all five Camry grades, though its 2027 release gives no price for it. On the Corolla it comes only with the hybrid: $26,575 for the Hybrid LE, $1,400 more than the front-wheel-drive version.

## Safety

Both cars have a five-star overall rating from the federal safety agency, NHTSA, for 2027 (front-wheel-drive versions; gas Corolla). The Insurance Institute for Highway Safety separates them. The Camry rates Good in all three of its crash tests and is a Top Safety Pick+. The Corolla sedan rates Good in two and Marginal, its second-lowest grade, in the moderate overlap front test.

Driver assistance is the same on paper: Toyota Safety Sense 3.0 is standard on both.

## Who should pick which

- **Corolla Hybrid LE, $25,175:** commuters, first-time buyers and anyone who usually drives alone or with one passenger.
- **Corolla LE, $23,325:** people who drive little and want the lowest price.
- **Camry LE, $29,700:** families with teenagers or tall passengers, and anyone who puts crash test results first.

Toyota's handling fee on the Corolla is $1,295. Its Camry release says a fee applies but not how much.

If you are still choosing a brand, read [Honda Accord vs Toyota Camry](/compare/honda-accord-vs-toyota-camry) or [Honda Accord vs Honda Civic](/compare/honda-accord-vs-honda-civic), the same size question at Honda. Browse [more car comparisons](/hub/cars).`;

const BUILT = buildEditorialComparison({
  slug: "toyota-camry-vs-toyota-corolla",
  title: "Toyota Camry vs Toyota Corolla",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "The Corolla Hybrid is the better buy for most people: it costs $4,525 less than the cheapest Camry and its gas bill is only about $19 a year higher. The Camry is the better pick for rear-seat space, power and crash test results.\n\n2027 U.S. prices as of January 2027, before Toyota's handling fee.",
  category: "automotive",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: CAMRY,
      slug: CAMRY,
      name: "Toyota Camry",
      shortDesc: "Toyota's midsize sedan, hybrid-only, from $29,700 for 2027 with an estimated 51 mpg combined on the LE.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: ["IIHS Top Safety Pick+ for 2027", "225 hp, or 232 hp with all-wheel drive", "38.0 inches of rear legroom (2026)"],
      cons: ["Costs $4,525 more than a Corolla Hybrid LE", "Saves only about $19 a year in gas against it", "11 inches longer to park"],
      bestFor: "Families and tall rear passengers",
    },
    {
      id: COROLLA,
      slug: COROLLA,
      name: "Toyota Corolla",
      shortDesc: "Toyota's compact sedan: $23,325 as a gas car or $25,175 as a hybrid for 2027.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: ["Gas model from $23,325", "Estimated 50 mpg combined as a hybrid", "All-wheel drive for $26,575"],
      cons: ["Marginal in the IIHS moderate overlap test", "34.8 inches of rear legroom (2026)", "Hybrid makes 138 hp"],
      bestFor: "The lowest total cost",
    },
  ],
  keyDifferences: [
    { label: "Starting price", entityAValue: "$29,700, hybrid", entityBValue: "$23,325 gas, $25,175 hybrid", winner: "b" },
    { label: "Combined mpg", entityAValue: "51 (LE)", entityBValue: "35 gas, 50 hybrid (LE)", winner: "tie" },
    { label: "Price plus five years of gas", entityAValue: "$34,580", entityBValue: "$30,150 as a hybrid", winner: "b" },
    { label: "Rear legroom (2026)", entityAValue: "38.0 in", entityBValue: "34.8 in", winner: "a" },
    { label: "Horsepower", entityAValue: "225 to 232", entityBValue: "169 gas, 138 hybrid", winner: "tie" },
    { label: "IIHS award, 2027", entityAValue: "Top Safety Pick+", entityBValue: "None", winner: "a" },
  ],
  attributes: [
    textAttr("price", "Starting price", "Price", CAMRY, COROLLA, "$29,700", "$23,325 gas; $25,175 hybrid"),
    textAttr("handling", "Handling fee", "Price", CAMRY, COROLLA, "Extra, amount not stated", "$1,295"),
    textAttr("fuel", "Gas per year at 15,000 miles", "Running cost", CAMRY, COROLLA, "$976", "$1,422 gas; $995 hybrid"),
    textAttr("mpg", "Combined mpg, LE", "Running cost", CAMRY, COROLLA, "51", "35 gas; 50 hybrid"),
    textAttr("power", "Horsepower", "Powertrain", CAMRY, COROLLA, "225 FWD; 232 AWD", "169 gas; 138 hybrid"),
    textAttr("awd", "All-wheel drive", "Powertrain", CAMRY, COROLLA, "Optional on all five grades", "Hybrid only, from $26,575"),
    textAttr("legroom", "Rear legroom (2026)", "Space", CAMRY, COROLLA, "38.0 in", "34.8 in"),
    textAttr("trunk", "Trunk (2026)", "Space", CAMRY, COROLLA, "15.1 cu ft", "13.1 cu ft"),
    textAttr("iihs", "IIHS moderate overlap front", "Safety", CAMRY, COROLLA, "Good", "Marginal"),
    textAttr("nhtsa", "NHTSA overall, 2027", "Safety", CAMRY, COROLLA, "5 stars", "5 stars"),
  ],
  faqs: [
    {
      question: "Is the Camry worth it over the Corolla?",
      answer:
        "It is if you need the back seat or want the stronger IIHS results. The Camry has 3.2 inches more rear legroom on the 2026 cars and is a Top Safety Pick+ for 2027. If you mostly drive alone, the Corolla Hybrid does the same job for $4,525 less.",
    },
    {
      question: "Which gets better gas mileage, the Camry or the Corolla?",
      answer:
        "They are almost level if the Corolla is a hybrid: Toyota estimates 51 mpg combined for the Camry LE and 50 for the Corolla Hybrid LE. The gas Corolla LE is well behind at 35.",
    },
    {
      question: "Is the Corolla Hybrid worth the extra money?",
      answer:
        "Yes, if you drive 15,000 miles a year and keep the car past four years. It costs $1,850 more than the gas LE and saves about $427 a year at $3.318 a gallon, so it pays back in about 4.3 years.",
    },
    {
      question: "Does the 2027 Camry come without a hybrid engine?",
      answer: "No. Every 2027 Camry is a hybrid, with 225 hp in front-wheel drive or 232 hp in all-wheel drive.",
    },
    {
      question: "How much bigger is the Camry than the Corolla?",
      answer:
        "On the 2026 sedans the Camry is 11 inches longer, at 193.5 inches against 182.5. It has 38.0 inches of rear legroom against 34.8, and a 15.1 cubic foot trunk against 13.1.",
    },
    {
      question: "Can you get a Corolla with all-wheel drive?",
      answer: "Yes, as a hybrid. The 2027 Corolla Hybrid LE AWD is $26,575, which is $1,400 more than the front-wheel-drive Hybrid LE.",
    },
  ],
  relatedComparisons: [
    { slug: "honda-accord-vs-toyota-camry", title: "Honda Accord vs Toyota Camry", category: "automotive" },
    { slug: "honda-accord-vs-honda-civic", title: "Honda Accord vs Honda Civic", category: "automotive" },
    { slug: "honda-vs-toyota", title: "Honda vs Toyota", category: "automotive" },
    { slug: "kia-vs-toyota", title: "Kia vs Toyota", category: "automotive" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Corolla Hybrid for total cost; Camry for rear-seat space, power and crash test results.",
    keyFact: "Price plus five years of gas: Camry LE $34,580, Corolla Hybrid LE $30,150, gas Corolla LE $30,435.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 31,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Toyota Camry vs Corolla: Cost and Size (2027)",
});

BUILT.metadata.metaDescription =
  "2027 Camry from $29,700 or Corolla Hybrid from $25,175? Both get about 50 mpg. See five-year cost, rear legroom, power and crash test ratings.";

export const TOYOTA_CAMRY_VS_TOYOTA_COROLLA: EditorialComparison = BUILT;
