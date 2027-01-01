import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Vitamin D2 vs Vitamin D3, new 1 January 2027.
 * Sources, read 1 January 2027:
 * - Advances in Nutrition 2023 (PMC10831883): 12 daily-dose comparisons, D2 10.39 nmol/L (40%) lower than D3
 *   (95% CI 6.16 to 14.62); no difference at BMI over 25. One author works for a mushroom company.
 * - AJCN 2012 (PMC3349454): bolus difference 34.10, daily 4.83 (not significant).
 * - Four trials with open full text and group means: Holick (PMC2266966), Biancuzzo 2010 orange juice arms
 *   (PMC2869510), Martineau 2019 (PMC6797055), Shieh 2016 (PMC4971338).
 *   Biancuzzo's capsule arms look like the same people as Holick's, so they are counted once.
 * - NIH ODS vitamin D fact sheet; DailyMed ergocalciferol 50,000 IU label; DTU cooking study 2018.
 * Own calculation: D3 rise divided by D2 rise in each trial, ng/mL x 2.5 = nmol/L (ODS factor).
 * Martineau's own between-group difference was 13.0 nmol/L, P = 0.06, so that ratio is stated with that caution.
 * Not readable today: Tripkovic 2017 and Logan 2013, so neither is cited. winnerName null.
 */

const PUBLISHED = "2027-01-01T00:00:00Z";
const UPDATED = "2027-01-01T00:00:00Z";

const D2 = "vitamin-d2";
const D3 = "vitamin-d3";

const SOURCES = [
  {
    name: "Daily vitamin D2 and D3 and serum 25(OH)D: meta-analysis, Advances in Nutrition, 2023",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10831883",
    description: "Pooled difference between D2 and D3 in daily-dose trials, and the effect of body mass index.",
  },
  {
    name: "Vitamin D2 and D3 in raising 25(OH)D status: meta-analysis, AJCN, 2012",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3349454/",
    description: "Separate results for large single doses and for daily doses.",
  },
  {
    name: "Vitamin D2 is as effective as vitamin D3, J Clin Endocrinol Metab, 2008",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2266966/",
    description: "1,000 IU a day for 11 weeks.",
  },
  {
    name: "Orange juice fortified with vitamin D2 or D3, AJCN, 2010",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2869510",
    description: "1,000 IU a day in juice for 11 weeks.",
  },
  {
    name: "Oral boluses of vitamin D2 vs D3, J Clin Endocrinol Metab, 2019",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6797055/",
    description: "Four doses of 2.5 mg over four months in 52 adults.",
  },
  {
    name: "High-dose vitamin D2 vs D3, J Clin Endocrinol Metab, 2016",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4971338/",
    description: "50,000 IU twice a week for five weeks in 38 adults.",
  },
  {
    name: "NIH Office of Dietary Supplements: Vitamin D, health professional fact sheet",
    url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/",
    description: "Sources of each form, units, recommended amounts and upper limit.",
  },
  {
    name: "DailyMed: Ergocalciferol capsules label",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e58cfb46-f8a7-4327-bbe8-da4d4be2bd1d",
    description: "Prescription vitamin D2, 50,000 IU: approved uses and contraindications.",
  },
  {
    name: "Stability of vitamin D3 and vitamin D2 after household cooking, Food Chemistry, 2018",
    url: "https://orbit.dtu.dk/en/publications/stability-of-vitamin-dsub3sub-and-vitamin-dsub2sub-in-oil-fish-an/",
    description: "How much of each form stays in food after cooking.",
  },
];

const SHORT_ANSWER =
  "Pick vitamin D3 if you're choosing a supplement yourself. In pooled daily-dose trials it raised blood levels more: D2 came out 10.39 nmol/L, or 40%, lower. Pick D2 if you want a form that never starts from an animal, or if it's what your doctor prescribed. Both work.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- D3 raises and holds blood vitamin D better in most studies. At small daily amounts the gap can vanish.
- In the four trials we compared, D3's rise was between 0.9 and 2.3 times D2's.
- D2 comes from yeast and mushrooms. Most D3 comes from sheep's wool, but a lichen version exists for vegans.
- The units are the same for both: 1 mcg equals 40 IU.
- Don't swap a prescription for a store-bought form without asking whoever prescribed it.

## What the pooled trials say

Blood levels are measured as 25(OH)D, the form that doctors test. Two meta-analyses matter here.

**2023, Advances in Nutrition.** Across 12 comparisons with daily doses, total 25(OH)D rose 10.39 nmol/L less with D2 than with D3, which the authors put at 40%. The likely range is 6.16 to 14.62. One surprise: in people with a body mass index over 25, the difference disappeared.

**2012, American Journal of Clinical Nutrition.** D3 was clearly ahead when given as large, spaced-out doses. With daily doses, the gap was 4.83 nmol/L and could have been chance.

So the direction is consistent, and the size depends on how it's taken and who takes it. For scale, 50 nmol/L is the level ODS, the NIH's Office of Dietary Supplements, calls sufficient for most people.

## Four trials side by side

Pooled numbers hide how much single studies differ. We took four randomized trials that report average blood levels before and after, and divided D3's rise by D2's.

| Trial | Dose | D2 rise | D3 rise | D3 ÷ D2 |
| --- | --- | --- | --- | --- |
| 2008, 36 adults | 1,000 IU a day, 11 weeks | 24.8 | 23.3 | 0.9 |
| 2010, 35 adults, in orange juice | 1,000 IU a day, 11 weeks | 26.5 | 32.0 | 1.2 |
| 2019, 52 adults | 100,000 IU, four times in four months | 31.3 | 46.4 | 1.5 |
| 2016, 38 adults | 50,000 IU twice a week, 5 weeks | 30.5 | 69.0 | 2.3 |

*Table: our calculation. Rise in total 25(OH)D in nmol/L, last measurement minus baseline. Results given in ng/mL were multiplied by 2.5. Participants counted are those in the D2 and D3 groups only.*

The pattern is easy to see: a near tie at 1,000 IU a day, and a growing D3 lead at very large doses. Four trials can't prove that dose is the reason, and the 2019 gap fell just short of statistical significance. The 2008 and 2010 studies also came from the same research group, and a drinks company's institute paid for the 2010 one. Those big doses belonged to supervised trials and aren't something to copy.

## Where each form comes from

| | Vitamin D2 | Vitamin D3 |
| --- | --- | --- |
| Chemical name | Ergocalciferol | Cholecalciferol |
| Made from | Yeast treated with UV light | Usually lanolin from sheep's wool |
| Also found in | Mushrooms | Fish, egg, and skin in sunlight |
| Suits vegans | Yes | Only if made from lichen |
| U.S. milk | Not the usual form | Usually the form used |

*Table: ODS fact sheet, January 2027.*

A label that says only "vitamin D" doesn't tell you the form. Look for D2, D3 or the chemical name in Supplement Facts. If you're vegan and want D3, look for the word lichen. Capsule shells can contain gelatin, so read the ingredient list for either form.

Cooking treats the two alike in oil: 70% to 99% of either survived in a 2018 test. D2 in mushrooms held up less well, at 62% to 88%.

## When D2 is prescribed

Vitamin D2 is also a prescription medicine in the United States, as a 50,000 IU (1.25 mg) capsule. The label approves it for hypoparathyroidism, for rickets that doesn't respond to ordinary vitamin D, and for familial hypophosphatemia, an inherited condition that lowers phosphate. It isn't for people with high blood calcium or malabsorption syndrome.

That strength is 83 times the 600 IU recommended for most adults each day. It's for use under a doctor's care only.

## Amounts and safety

The recommended amount is the same for either form: 15 mcg (600 IU) a day for adults up to 70, and 20 mcg (800 IU) after that. The adult upper limit is 100 mcg (4,000 IU) a day.

Ask a doctor or pharmacist first if you have kidney disease or high calcium, take a thiazide diuretic, orlistat or steroids, are pregnant, or are being treated for a deficiency.

## Who should pick which

- **Pick D3 if** you're buying your own supplement and have no dietary objection to it.
- **Pick D2 if** you avoid animal products and can't find lichen D3.
- **Stay with what you were prescribed if** a doctor is treating you, and ask before changing.

If you already take D2 daily and your blood level is fine, these trials give you no reason to switch. Not sure vitamin D is your gap at all? See [Vitamin C vs Vitamin D](/compare/vitamin-c-vs-vitamin-d). On choosing between forms of a mineral, see [Magnesium Citrate vs Magnesium Glycinate](/compare/magnesium-citrate-vs-magnesium-glycinate). Browse [the other supplement comparisons](/hub/supplements).`;

const BUILT = buildEditorialComparison({
  slug: "vitamin-d2-vs-vitamin-d3",
  title: "Vitamin D2 vs Vitamin D3",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Vitamin D3 is the better default for a supplement you choose yourself, because it raises blood levels more in most trials. Vitamin D2 is a sound choice if you avoid animal products, and at 1,000 IU a day two trials found little difference.\n\nIf a doctor prescribed D2, don't swap it without asking.",
  category: "health",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: D2,
      slug: D2,
      name: "Vitamin D2 (Ergocalciferol)",
      shortDesc: "The form of vitamin D made from yeast and found in mushrooms. Also sold as a 50,000 IU prescription capsule.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: ["Made from yeast, not animals", "Close to D3 at 1,000 IU a day in two trials", "Available by prescription"],
      cons: ["Raises blood levels less in pooled trials", "Levels don't hold as long"],
      bestFor: "Vegans and people prescribed it",
    },
    {
      id: D3,
      slug: D3,
      name: "Vitamin D3 (Cholecalciferol)",
      shortDesc: "The form your skin makes in sunlight, also found in fish and egg. Most supplements of it start from lanolin.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: ["Raises blood levels more in most trials", "Keeps levels up longer", "Lichen version for vegans"],
      cons: ["Usually made from sheep's wool", "Advantage not seen at a BMI over 25 in one analysis"],
      bestFor: "Most people choosing a supplement",
    },
  ],
  keyDifferences: [
    { label: "Rise in blood vitamin D, daily doses", entityAValue: "10.39 nmol/L lower", entityBValue: "Higher", winner: "b" },
    { label: "How long levels last", entityAValue: "Shorter", entityBValue: "Longer", winner: "b" },
    { label: "Source", entityAValue: "Yeast, mushrooms", entityBValue: "Lanolin, fish, egg, skin, lichen", winner: "tie" },
    { label: "Vegan", entityAValue: "Yes", entityBValue: "Only from lichen", winner: "a" },
    { label: "Treating rickets", entityAValue: "Works", entityBValue: "Seems to work equally well", winner: "tie" },
    { label: "Units", entityAValue: "1 mcg = 40 IU", entityBValue: "1 mcg = 40 IU", winner: "tie" },
  ],
  attributes: [
    textAttr("name", "Chemical name", "Basics", D2, D3, "Ergocalciferol", "Cholecalciferol"),
    textAttr("source", "Usual source in supplements", "Basics", D2, D3, "Yeast treated with UV light", "Lanolin from sheep's wool"),
    textAttr("vegan", "Suits vegans", "Basics", D2, D3, "Yes", "Only if made from lichen"),
    textAttr("pooled", "Pooled daily-dose trials, 2023", "Evidence", D2, D3, "10.39 nmol/L (40%) lower", "Higher"),
    textAttr("t2008", "2008 trial, 1,000 IU a day", "Evidence", D2, D3, "Up 24.8 nmol/L", "Up 23.3 nmol/L"),
    textAttr("t2010", "2010 trial, 1,000 IU a day", "Evidence", D2, D3, "Up 26.5 nmol/L", "Up 32.0 nmol/L"),
    textAttr("t2016", "2016 trial, 50,000 IU twice a week", "Evidence", D2, D3, "Up 30.5 nmol/L", "Up 69.0 nmol/L"),
    textAttr("units", "Unit conversion", "Dosage facts", D2, D3, "1 mcg = 40 IU", "1 mcg = 40 IU"),
    textAttr("rda", "Recommended amount, adults to 70", "Dosage facts", D2, D3, "15 mcg (600 IU)", "15 mcg (600 IU)"),
    textAttr("ul", "Upper limit, adults", "Dosage facts", D2, D3, "100 mcg (4,000 IU)", "100 mcg (4,000 IU)"),
  ],
  faqs: [
    {
      question: "Is vitamin D3 better than D2?",
      answer:
        "For raising blood levels, usually yes. A 2023 analysis of daily-dose trials found D2 raised levels 10.39 nmol/L, or 40%, less. At 1,000 IU a day, two of the trials we compared found little difference.",
    },
    {
      question: "Why do doctors prescribe D2 instead of D3?",
      answer:
        "D2 is sold as a prescription product, a 50,000 IU capsule. The label covers hypoparathyroidism, resistant rickets and familial hypophosphatemia. Your doctor may have other reasons, so ask before changing to a store-bought D3.",
    },
    {
      question: "Is vitamin D3 vegan?",
      answer:
        "Usually not. Most D3 is made from lanolin, which comes from sheep's wool. An animal-free D3 made from lichen is sold too, and it says so on the label. Vitamin D2 is made from yeast.",
    },
    {
      question: "How many IU is 25 mcg of vitamin D?",
      answer:
        "1,000 IU. Multiply micrograms by 40 to get IU. The sum is the same for D2 and D3: 15 mcg is 600 IU, 20 mcg is 800 IU and 100 mcg is 4,000 IU.",
    },
    {
      question: "Can I take D2 and D3 together?",
      answer:
        "People have: one trial group took 500 IU of each daily for 11 weeks and ended near the groups on 1,000 IU of one form. Count them as one total against the 4,000 IU adult limit, and tell your doctor if one is prescribed.",
    },
    {
      question: "Should I take vitamin D with food?",
      answer:
        "Food with some fat helps. The NIH says fat in the gut improves vitamin D absorption, though some is absorbed without it. That goes for both D2 and D3.",
    },
  ],
  relatedComparisons: [
    { slug: "vitamin-c-vs-vitamin-d", title: "Vitamin C vs Vitamin D", category: "health" },
    { slug: "magnesium-citrate-vs-magnesium-glycinate", title: "Magnesium Citrate vs Magnesium Glycinate", category: "health" },
    { slug: "creatine-hcl-vs-creatine-monohydrate", title: "Creatine HCl vs Creatine Monohydrate", category: "health" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "D3 for raising blood levels; D2 for an animal-free source or a prescription.",
    keyFact: "D3's rise was 0.9 to 2.3 times D2's across four trials, with the smallest gaps at 1,000 IU a day.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 34,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Vitamin D2 vs D3: Which Raises Levels More?",
});

BUILT.metadata.metaDescription =
  "In daily-dose trials vitamin D2 raised blood levels 10.39 nmol/L less than D3. See four trials side by side, vegan sources, units and prescription use.";

export const VITAMIN_D2_VS_VITAMIN_D3: EditorialComparison = BUILT;
