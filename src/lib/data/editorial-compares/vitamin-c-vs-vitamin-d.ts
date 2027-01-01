import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Vitamin C vs Vitamin D, new 1 January 2027.
 * Sources, read 1 January 2027:
 * - NIH ODS vitamin C fact sheet (July 31, 2025): RDA, food table, UL, colds, absorption, storage, groups at risk.
 * - NIH ODS vitamin D fact sheet: RDA, food table, UL, NHANES intake and blood levels, sun, groups at risk.
 * - DTU, Food Chemistry 2018: vitamin D left after household cooking.
 * - MedlinePlus vitamin D test.
 * Own calculation: RDA divided by the amount in one ODS serving (90 mg and 15 mcg).
 * Neither ODS sheet names the other vitamin as an interaction; we found no trial of the pair.
 * winnerName null.
 */

const PUBLISHED = "2027-01-01T00:00:00Z";
const UPDATED = "2027-01-01T00:00:00Z";

const C = "vitamin-c";
const D = "vitamin-d";

const SOURCES = [
  {
    name: "NIH Office of Dietary Supplements: Vitamin C, health professional fact sheet",
    url: "https://ods.od.nih.gov/factsheets/VitaminC-HealthProfessional/",
    description: "Recommended amounts, food table, upper limit, common cold evidence and groups at risk, July 31, 2025.",
  },
  {
    name: "NIH Office of Dietary Supplements: Vitamin D, health professional fact sheet",
    url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/",
    description: "Recommended amounts, food table, upper limit, U.S. intake and blood levels, sun exposure and groups at risk.",
  },
  {
    name: "Stability of vitamin D3 and vitamin D2 after household cooking, Food Chemistry, 2018",
    url: "https://orbit.dtu.dk/en/publications/stability-of-vitamin-dsub3sub-and-vitamin-dsub2sub-in-oil-fish-an/",
    description: "How much vitamin D stays in oil, trout and mushrooms after cooking.",
  },
  {
    name: "MedlinePlus: Vitamin D Test",
    url: "https://medlineplus.gov/lab-tests/vitamin-d-test/",
    description: "What the blood test for vitamin D measures.",
  },
];

const SHORT_ANSWER =
  "You need both, but vitamin D is the one you're likelier to run short of. One orange gets you most of a day's vitamin C. You'd need about five cups of fortified milk for a day's vitamin D, and 94% of Americans get less than the average requirement from food and drink. Sun makes up part of the gap.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- The two do different jobs. Vitamin C helps build collagen and works as an antioxidant. Vitamin D helps you absorb calcium and keep bones strong.
- Half a cup of raw red pepper covers a day of vitamin C. Outside oily fish, few foods come close for vitamin D.
- Vitamin C doesn't stop most people catching colds. Taken every day, it shortens them slightly.
- Too much vitamin D from supplements can be toxic. Too much vitamin C mostly upsets your stomach.
- A blood test can tell you whether you're low in vitamin D. Ask your doctor if you're in a risk group.

## How many servings make a day's worth

We took the food tables from the NIH's Office of Dietary Supplements (ODS) and divided the recommended daily amount by what one serving holds. The targets are 90 mg of vitamin C (adult men; it's 75 mg for women) and 15 mcg of vitamin D (adults up to 70).

| Food, one serving | Amount | Servings for the day |
| --- | --- | --- |
| **Vitamin C, target 90 mg** | | |
| Sweet red pepper, raw, ½ cup | 95 mg | 0.9 |
| Orange juice, ¾ cup | 93 mg | 1.0 |
| Orange, 1 medium | 70 mg | 1.3 |
| Broccoli, cooked, ½ cup | 51 mg | 1.8 |
| Baked potato, 1 medium | 17 mg | 5.3 |
| **Vitamin D, target 15 mcg** | | |
| Farmed rainbow trout, cooked, 3 oz | 16.2 mcg | 0.9 |
| Sockeye salmon, cooked, 3 oz | 14.2 mcg | 1.1 |
| 2% milk, fortified, 1 cup | 2.9 mcg | 5.2 |
| Fortified cereal, 1 serving | 2.0 mcg | 7.5 |
| Egg, scrambled, 1 large | 1.1 mcg | 13.6 |
| Canned light tuna, 3 oz | 1.0 mcg | 15.0 |

*Table: our calculation from ODS food values, January 2027. Servings = daily target divided by the amount per serving, rounded to one decimal.*

Even a plain baked potato gives you vitamin C. Vitamin D from food comes down to oily fish, mushrooms treated with UV light, and whatever has been fortified. If you don't eat those, food alone won't get you there.

## Who runs short of each

**Vitamin D.** From food and drink alone, 94% of people age 1 and older get less than the average requirement of 10 mcg. Blood levels look better, partly because skin makes vitamin D in sunlight: in a 2011 to 2014 U.S. survey, 5% were at risk of deficiency and another 18% at risk of inadequate levels.

ODS lists these groups as more likely to be low:

- older adults, and people who get little sun
- people with dark skin: 17.5% of non-Hispanic Black people were at risk of deficiency
- people with obesity, or with a condition that limits fat absorption, such as celiac or Crohn's disease
- breastfed infants

**Vitamin C.** ODS says most people in the United States get enough, and that scurvy is rare. The groups to watch are people who smoke, who need 35 mg more a day, people with a very limited diet, and people with severe malabsorption, some cancers or kidney failure treated with dialysis.

## Will either one stop a cold?

For vitamin C, mostly no. ODS reports that taking 200 mg or more every day didn't lower the number of colds in the general population. It did shorten them, by 8% in adults and 14% in children. On a seven-day cold, 8% is about half a day.

Two details matter. Starting vitamin C after symptoms began made no difference. And people under extreme physical stress, such as marathon runners, skiers and soldiers in the cold, had 50% fewer colds.

The ODS vitamin D sheet makes no claim about colds, so we don't either.

## Too much, and what survives cooking

| | Vitamin C | Vitamin D |
| --- | --- | --- |
| Upper limit, adults | 2,000 mg a day | 100 mcg (4,000 IU) a day |
| Upper limit vs daily target | 22 times | 7 times |
| Dissolves in | Water | Fat |
| Typical effect of too much | Diarrhea, nausea, cramps | High blood calcium |
| After cooking | Falls with heat and water | 70% to 99% kept in cooking oil |

*Table: ODS limits and a 2018 cooking study, January 2027. Multiples use 90 mg and 15 mcg.*

Your body passes unneeded vitamin C in urine. Vitamin D can reach toxic levels, and ODS says that nearly always comes from supplements. Severe cases can damage the kidneys.

Steaming or microwaving vegetables may save some of their vitamin C. For vitamin D, some fat in the meal helps you absorb it.

## Can you take them together?

ODS lists no interaction between the two. Medicines are a different matter. Ask your doctor or pharmacist before adding vitamin D if you take a thiazide diuretic, orlistat or steroids, and before high-dose vitamin C if you're in cancer treatment, have had kidney stones or have hemochromatosis. Do the same if you're pregnant or being treated for a deficiency.

## Which one deserves your attention

- **Look at vitamin D first if** you rarely eat oily fish or fortified foods, get little sun, or fall in a risk group.
- **Look at vitamin C first if** you smoke or eat almost no fruit and vegetables.
- **Probably neither if** you eat varied food and your vitamin D blood level is fine.

If you do choose vitamin D, the form matters a little: see [Vitamin D2 vs Vitamin D3](/compare/vitamin-d2-vs-vitamin-d3). For minerals, see [Magnesium Citrate vs Magnesium Glycinate](/compare/magnesium-citrate-vs-magnesium-glycinate). Browse [the other supplement comparisons](/hub/supplements).`;

const BUILT = buildEditorialComparison({
  slug: "vitamin-c-vs-vitamin-d",
  title: "Vitamin C vs Vitamin D",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "They do different jobs, so one can't replace the other. Vitamin D is the one to look at first for most people, because few foods supply it. Vitamin C is easy to get from one or two servings of fruit or vegetables.\n\nAsk your doctor about a blood test if you think you're low in vitamin D.",
  category: "health",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: C,
      slug: C,
      name: "Vitamin C",
      shortDesc: "A water-soluble vitamin your body can't make. It helps build collagen and is found in fruit and vegetables.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: ["One or two servings of produce cover a day", "Helps absorb iron from plant foods", "Excess mostly leaves in urine"],
      cons: ["Lost with long storage and cooking", "Doesn't prevent colds in most people", "High doses can cause diarrhea"],
      bestFor: "Smokers and people who eat little produce",
    },
    {
      id: D,
      slug: D,
      name: "Vitamin D",
      shortDesc: "A fat-soluble vitamin your skin makes in sunlight. It helps you absorb calcium and keep bones strong.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: ["Needed to absorb calcium", "Made by skin in sunlight", "Blood level can be tested"],
      cons: ["Few foods contain it naturally", "94% get less than the average requirement from food", "Too much from supplements can be toxic"],
      bestFor: "People with little sun or oily fish in their week",
    },
  ],
  keyDifferences: [
    { label: "Main job", entityAValue: "Collagen, antioxidant, iron absorption", entityBValue: "Calcium absorption, bone", winner: "tie" },
    { label: "Ease of getting it from food", entityAValue: "About one orange", entityBValue: "About five cups of fortified milk", winner: "tie" },
    { label: "Other source", entityAValue: "None, the body can't make it", entityBValue: "Skin makes it in sunlight", winner: "tie" },
    { label: "U.S. shortfall", entityAValue: "Most people get enough", entityBValue: "5% at risk of deficiency, 18% of inadequacy", winner: "tie" },
    { label: "Upper limit, adults", entityAValue: "2,000 mg a day", entityBValue: "100 mcg (4,000 IU) a day", winner: "tie" },
    { label: "Colds", entityAValue: "Shortened 8% in adults with daily use", entityBValue: "No claim by ODS", winner: "tie" },
  ],
  attributes: [
    textAttr("rda", "Recommended daily amount, adults", "Needs", C, D, "90 mg men, 75 mg women", "15 mcg (600 IU), 20 mcg (800 IU) over 70"),
    textAttr("ul", "Upper limit, adults", "Safety", C, D, "2,000 mg", "100 mcg (4,000 IU)"),
    textAttr("solubility", "Dissolves in", "Basics", C, D, "Water", "Fat"),
    textAttr("job", "Main job", "Basics", C, D, "Collagen, antioxidant", "Calcium absorption, bone"),
    textAttr("topfood", "Rich ordinary food", "Food", C, D, "Red pepper, ½ cup: 95 mg", "Rainbow trout, 3 oz: 16.2 mcg"),
    textAttr("everyday", "Everyday food", "Food", C, D, "Orange, 1 medium: 70 mg", "2% fortified milk, 1 cup: 2.9 mcg"),
    textAttr("sun", "Made in the body", "Basics", C, D, "No", "Yes, in skin exposed to sun"),
    textAttr("risk", "Groups more often low", "Needs", C, D, "Smokers, very limited diets", "Older adults, little sun, dark skin, obesity"),
    textAttr("excess", "Typical effect of too much", "Safety", C, D, "Diarrhea, nausea, cramps", "High blood calcium"),
  ],
  faqs: [
    {
      question: "Is it better to take vitamin C or vitamin D?",
      answer:
        "Neither replaces the other. Vitamin D is the likelier gap, because few foods contain it and 94% of Americans get less than the average requirement from food and drink. Most people already get enough vitamin C.",
    },
    {
      question: "Can I take vitamin C and vitamin D together?",
      answer:
        "The NIH fact sheets list no interaction between the two. Vitamin D absorbs better with some fat in the meal. Ask a pharmacist if you take thiazide diuretics, steroids or orlistat, or if you're having cancer treatment.",
    },
    {
      question: "Does vitamin C or vitamin D help with colds?",
      answer:
        "Daily vitamin C shortened colds by 8% in adults and 14% in children but didn't prevent them in the general population. Starting it after symptoms appeared didn't help. The NIH's vitamin D fact sheet makes no claim about colds.",
    },
    {
      question: "How do I know if I'm low in vitamin D?",
      answer:
        "A blood test measures 25-hydroxyvitamin D. Under 30 nmol/L (12 ng/mL) means a risk of deficiency, and 50 nmol/L (20 ng/mL) or more is enough for most people. Routine testing of healthy people isn't recommended, so ask your doctor whether you need it.",
    },
    {
      question: "How many eggs or glasses of milk give you enough vitamin D?",
      answer:
        "About 5.2 cups of fortified milk or 13.6 large eggs for the 15 mcg recommended for adults up to 70. One 3-ounce portion of salmon or trout gets you there or very close.",
    },
    {
      question: "Can you take too much vitamin C or vitamin D?",
      answer:
        "Yes. The U.S. adult upper limits are 2,000 mg a day for vitamin C and 100 mcg (4,000 IU) for vitamin D. Too much vitamin C usually means diarrhea. Too much vitamin D can raise blood calcium and, in severe cases, harm the kidneys.",
    },
  ],
  relatedComparisons: [
    { slug: "vitamin-d2-vs-vitamin-d3", title: "Vitamin D2 vs Vitamin D3", category: "health" },
    { slug: "magnesium-citrate-vs-magnesium-glycinate", title: "Magnesium Citrate vs Magnesium Glycinate", category: "health" },
    { slug: "creatine-hcl-vs-creatine-monohydrate", title: "Creatine HCl vs Creatine Monohydrate", category: "health" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Different jobs; vitamin D is the likelier shortfall because few foods supply it.",
    keyFact: "A day's vitamin C is about 1.3 oranges. A day's vitamin D is about 5.2 cups of fortified milk.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 38,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Vitamin C vs Vitamin D: Which Are You Short Of?",
});

BUILT.metadata.metaDescription =
  "A day's vitamin C is 1.3 oranges; a day's vitamin D is 5.2 cups of fortified milk. Compare needs, food sources, cold evidence, limits and risk groups.";

export const VITAMIN_C_VS_VITAMIN_D: EditorialComparison = BUILT;
