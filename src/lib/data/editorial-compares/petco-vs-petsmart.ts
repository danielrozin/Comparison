import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Petco vs PetSmart, rebuilt 29 December 2026 from the hidden-pages queue (4 of 10) and unhidden.
 * The DB row gave unsourced counts (700+ Vetco clinics, 1,200+ grooming locations, revenue, same-day
 * ZIP codes) and called Petco's free rewards "5% back".
 * Demand: "petco vs petsmart" about 2,900 US searches a month, KD 15 (Semrush, Dec 26 2026).
 * Original publish date kept; entity slugs kept from the DB row.
 * Sources (read Dec 28-29, 2026):
 * - Petco 10-K for fiscal 2025 (year ended January 31, 2026): about 1,400 pet care centers in the U.S.
 *   and Puerto Rico, about 150 in Mexico; about 300 full-service veterinary hospitals; services are
 *   vet care, grooming and training.
 * - petco.com Perks page: free Perks, 10 points per $1, 1,000 points = $1 (1%), 3% on Petco brands,
 *   redeem from 5,000 points, points expire after 365 days, 8th groom free after 7; Premier for dogs or
 *   cats $24.99 a month or $239.99 a year (annual commitment): 10% off food, 20% off grooms (dogs) or
 *   litter (cats), unlimited vet exams at Vetco Total Care, $15 a month in Petco Cash.
 * - petsmartcorporate.com about: 1,680+ pet stores and grooming salons in the U.S., Canada and Puerto
 *   Rico; 700+ veterinary offices operated by third parties.
 * - petsmart.com Treats Rewards: free, 10 points per $1, 1,000 points = $2 (2%); Bestie (from $500 a
 *   year) +2 points per $1, VIPP (from $1,000) +4 points per $1.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-04-25T09:03:07.369Z";
const UPDATED = "2026-12-29T00:00:00Z";

const PETCO = "petco-animal-supplies-locations";
const PETSMART = "petsmart-inc";

const PETCO_10K = "https://ir.petco.com/static-files/2259700b-3ce0-4f67-ab21-8bd297a237f4";
const PETCO_PERKS = "https://www.petco.com/s/vitalcare";
const PETSMART_ABOUT = "https://petsmartcorporate.com/about-petsmart";
const PETSMART_TREATS =
  "https://www.petsmart.com/learning-center/treats-rewards/what-is-petsmart-treats-rewards-and-how-does-it-work";

const SHORT_ANSWER =
  "For everyday shopping, PetSmart's free rewards pay back twice as much: 2% against Petco's 1%, and it has more stores. Petco is the better pick if your dog or cat sees the vet often: Petco runs about 300 vet hospitals itself, and its $239.99-a-year Premier membership includes unlimited vet exams there plus 10% off food.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- **Stores:** PetSmart has 1,680+ stores and grooming salons in the U.S., Canada and Puerto Rico. Petco has about 1,400 in the U.S. and Puerto Rico, plus about 150 in Mexico.
- **Vets:** Petco runs about 300 full-service vet hospitals. PetSmart lists 700+ vet offices run by other companies.
- **Free rewards:** both give 10 points per $1. PetSmart's 1,000 points are worth $2, Petco's $1, so PetSmart pays 2% back and Petco 1% (3% on Petco's own brands).
- **Paid membership:** only Petco has one. Premier for a dog or cat is $24.99 a month or $239.99 a year.

## Rewards compared

| | Petco Perks | PetSmart Treats Rewards |
| --- | --- | --- |
| Cost | Free | Free |
| Points per $1 | 10 | 10 |
| 1,000 points are worth | $1 | $2 |
| Back on most purchases | 1% | 2% |
| Extra | 3% back on Petco's own brands; 8th groom free after 7 | More points per $1 after $500 and $1,000 a year |
| Fine print | Redeem from 5,000 points; points expire after a year | No membership fee |

*Table: each store's own rewards terms, December 2026.*

At $600 a year of pet food, PetSmart's free rewards give back about $12 and Petco's about $6, or $18 if it's all Petco-brand food.

## Petco's paid membership: worth it?

Premier for a dog or cat costs $239.99 a year (or $24.99 a month, with a year's commitment). It includes:

- 10% off food
- 20% off full-service grooms or baths for dogs, or 20% off litter for cats
- Unlimited vet exams at Petco's Vetco Total Care hospitals
- $15 a month in Petco Cash, which expires 45 days after it's issued

The $15 a month alone adds up to $180 a year if you spend it all, so Premier pays for itself when you also use the vet exams or regular grooming. If you rarely visit a vet at Petco, the free rewards at either store are the better deal.

## Vets and grooming

Both chains groom dogs in-store. For vet care, Petco runs its own Vetco Total Care hospitals, about 300 of them, which is why its membership can include exams. PetSmart's 700+ vet offices are run by other companies, so their prices and plans are set separately from PetSmart's rewards.

## Who should pick which

- **Pick PetSmart if** you mainly buy food and supplies: its free rewards pay twice as much and there's more likely to be a store near you.
- **Pick Petco if** you want vet exams and grooming in one membership, or you buy mostly Petco's own brands.
- **Check your area first:** both chains' vet and grooming services depend on the store.

See also [Chewy vs PetSmart](/compare/chewy-vs-petsmart) and [Target vs Walmart](/compare/target-vs-walmart).`;

const BUILT = buildEditorialComparison({
  slug: "petco-vs-petsmart",
  title: "Petco vs PetSmart",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "PetSmart is the better everyday store: its free Treats Rewards pay 2% back against Petco's 1%, and it has more locations. Petco is better for pets that need regular vet visits or grooming, because it runs its own vet hospitals and its $239.99-a-year Premier membership includes unlimited vet exams and 20% off dog grooms.\n\nRewards and prices as of December 2026.",
  category: "companies",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: PETCO,
      slug: PETCO,
      name: "Petco",
      shortDesc: "Pet retailer with about 1,400 U.S. stores and about 300 of its own vet hospitals.",
      imageUrl: null,
      entityType: "company",
      position: 0,
      pros: ["Runs its own vet hospitals", "Premier includes unlimited vet exams", "3% back on Petco's own brands"],
      cons: ["Free rewards pay 1% back", "Premier costs $239.99 a year", "Fewer stores than PetSmart"],
      bestFor: "Dogs and cats that see the vet or groomer often",
    },
    {
      id: PETSMART,
      slug: PETSMART,
      name: "PetSmart",
      shortDesc: "Pet retailer with 1,680+ stores and grooming salons in the U.S., Canada and Puerto Rico.",
      imageUrl: null,
      entityType: "company",
      position: 1,
      pros: ["Free rewards pay 2% back", "More stores", "More points after $500 a year"],
      cons: ["Vet offices run by other companies", "No paid membership with vet exams"],
      bestFor: "Everyday food and supply shopping",
    },
  ],
  keyDifferences: [
    { label: "Stores", entityAValue: "About 1,400 in the U.S. and Puerto Rico", entityBValue: "1,680+ in the U.S., Canada and Puerto Rico", winner: "b" },
    { label: "Free rewards", entityAValue: "1% back, 3% on own brands", entityBValue: "2% back", winner: "b" },
    { label: "Vet care", entityAValue: "About 300 of its own hospitals", entityBValue: "700+ offices run by others", winner: "tie" },
    { label: "Paid membership", entityAValue: "Premier, $239.99 a year", entityBValue: "None", winner: "a" },
  ],
  attributes: [
    textAttr("stores", "Stores", "Size", PETCO, PETSMART, "About 1,400 (U.S. and Puerto Rico)", "1,680+ (U.S., Canada, Puerto Rico)"),
    textAttr("vets", "Vet locations", "Services", PETCO, PETSMART, "About 300 own hospitals", "700+ run by other companies"),
    textAttr("rewards", "Free rewards", "Rewards", PETCO, PETSMART, "1% back (3% on own brands)", "2% back"),
    textAttr("value", "1,000 points worth", "Rewards", PETCO, PETSMART, "$1", "$2"),
    textAttr("membership", "Paid membership", "Rewards", PETCO, PETSMART, "$24.99 a month or $239.99 a year", "None"),
    textAttr("groom", "Grooming perk", "Services", PETCO, PETSMART, "8th groom free; 20% off with Premier", "Points on grooming"),
  ],
  faqs: [
    {
      question: "Is Petco or PetSmart cheaper?",
      answer:
        "Shelf prices vary by item and store, but PetSmart's free rewards give 2% back against Petco's 1%. Petco gives 3% back on its own brands and 10% off food with its paid Premier membership.",
    },
    {
      question: "Which has more stores?",
      answer:
        "PetSmart, with 1,680+ stores and grooming salons in the U.S., Canada and Puerto Rico. Petco has about 1,400 in the U.S. and Puerto Rico and about 150 in Mexico.",
    },
    {
      question: "Does Petco or PetSmart have a vet?",
      answer:
        "Both have vets. Petco runs about 300 vet hospitals itself under the Vetco Total Care name. PetSmart lists 700+ vet offices run by other companies.",
    },
    {
      question: "How much is Petco Premier?",
      answer:
        "$24.99 a month or $239.99 a year for a dog or cat, with a one-year commitment. It includes unlimited vet exams at Vetco Total Care, 10% off food, 20% off dog grooms or cat litter, and $15 a month in Petco Cash.",
    },
    {
      question: "Is PetSmart Treats Rewards free?",
      answer:
        "Yes, with no membership fee. You earn 10 points per $1, and 1,000 points are worth $2. Shoppers who spend $500 or $1,000 a year earn extra points.",
    },
  ],
  relatedComparisons: [
    { slug: "chewy-vs-petsmart", title: "Chewy vs PetSmart", category: "companies" },
    { slug: "target-vs-walmart", title: "Target vs Walmart", category: "companies" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "PetSmart for everyday shopping and rewards; Petco for vet visits and grooming through Premier.",
    keyFact: "PetSmart rewards: 2% back, 1,680+ stores. Petco: 1% back, about 300 own vet hospitals, Premier $239.99 a year.",
  },
  citationStats: {
    sourceCount: 4,
    dataPointCount: 24,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-29",
    sources: [
      { name: "Petco: annual report for fiscal 2025", url: PETCO_10K },
      { name: "Petco: Perks and Premier", url: PETCO_PERKS },
      { name: "PetSmart: about PetSmart", url: PETSMART_ABOUT },
      { name: "PetSmart: Treats Rewards", url: PETSMART_TREATS },
    ],
  },
  resources: [
    { type: "external", label: "Petco: annual report for fiscal 2025", url: PETCO_10K, description: "Store and vet hospital counts as of January 31, 2026." },
    { type: "external", label: "Petco: Perks and Premier", url: PETCO_PERKS, description: "Free Perks points and Premier prices and benefits, December 2026." },
    { type: "external", label: "PetSmart: about PetSmart", url: PETSMART_ABOUT, description: "1,680+ stores and grooming salons; 700+ vet offices run by third parties." },
    { type: "external", label: "PetSmart: Treats Rewards", url: PETSMART_TREATS, description: "Free rewards, points per $1 and what points are worth." },
  ],
  metaTitle: "Petco vs PetSmart: Rewards, Vets and Stores",
});

BUILT.metadata.metaDescription =
  "PetSmart's free rewards pay 2% back to Petco's 1%, but Petco runs its own vet hospitals and a $239.99 Premier plan with unlimited exams. Compare both.";

export const PETCO_VS_PETSMART: EditorialComparison = BUILT;
