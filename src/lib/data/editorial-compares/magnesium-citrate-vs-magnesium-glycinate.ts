import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Magnesium Citrate vs Magnesium Glycinate, rebuilt 1 January 2027.
 * The old page gave bioavailability and side-effect percentages with no source; none is reused.
 * Sources, read 1 January 2027:
 * - NIH ODS magnesium fact sheet (January 6, 2026): RDA, 350 mg supplemental UL, citrate among the forms
 *   absorbed more completely, forms linked to diarrhea, kidney and antibiotic warnings. No glycinate entry.
 * - FDA labeling guide, chapter IV: the label lists the mineral's weight, not the compound's.
 * - PubChem CID 84645: magnesium glycinate C4H8MgN2O4, 172.42. ChEBI 131391: trimagnesium dicitrate,
 *   2C6H5O7.3Mg, 451.113. CIAAW: magnesium 24.305.
 * - Schuchardt and Hahn 2017 (PMC5652077): review, 60-day trial of citrate, amino acid chelate and oxide.
 * - 2025 bisglycinate sleep trial (PMC12412596). MedlinePlus magnesium citrate (laxative).
 * Own calculation: 3 x 24.305 / 451.113 = 16.2%; 24.305 / 172.42 = 14.1%.
 * Not readable today: the PubMed abstracts of the 1994 diglycinate trial in ileal resection and the 2003
 * citrate trial, so neither is cited. winnerName null.
 */

const PUBLISHED = "2026-08-28T19:09:14.921Z";
const UPDATED = "2027-01-01T00:00:00Z";

const CITRATE = "magnesium-citrate";
const GLYCINATE = "magnesium-glycinate";

const SOURCES = [
  {
    name: "NIH Office of Dietary Supplements: Magnesium, health professional fact sheet",
    url: "https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/",
    description: "Recommended amounts, supplement upper limit, absorption by form, diarrhea, kidney and medicine warnings, January 6, 2026.",
  },
  {
    name: "FDA: Dietary Supplement Labeling Guide, Chapter IV",
    url: "https://www.fda.gov/food/dietary-supplements-guidance-documents-regulatory-information/dietary-supplement-labeling-guide-chapter-iv-nutrition-labeling",
    description: "Supplement Facts must give the weight of the mineral, not of the compound that carries it.",
  },
  {
    name: "PubChem: Magnesium glycinate",
    url: "https://pubchem.ncbi.nlm.nih.gov/compound/84645",
    description: "Formula C4H8MgN2O4 and molecular weight 172.42.",
  },
  {
    name: "ChEBI: Trimagnesium dicitrate",
    url: "https://www.ebi.ac.uk/chebi/CHEBI:131391",
    description: "Three magnesium atoms to two citrates, average mass 451.113.",
  },
  {
    name: "Schuchardt and Hahn, Current Nutrition and Food Science, 2017",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5652077",
    description: "Review of magnesium absorption studies by form and dose.",
  },
  {
    name: "Magnesium bisglycinate and poor sleep, Nature and Science of Sleep, 2025",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12412596",
    description: "Placebo-controlled trial in 155 adults: 250 mg of magnesium a day for four weeks.",
  },
  {
    name: "MedlinePlus: Magnesium Citrate",
    url: "https://medlineplus.gov/druginfo/meds/a619019.html",
    description: "Magnesium citrate as a saline laxative: use, timing and warnings.",
  },
];

const SHORT_ANSWER =
  "Pick magnesium citrate for everyday topping up: it has more human absorption evidence and holds slightly more magnesium, 16.2% of its weight against 14.1%. Pick magnesium glycinate if citrate loosens your stools, since citrate is also sold as a laxative. Whether glycinate is really gentler hasn't been well tested.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Glycinate and bisglycinate are the same thing: one magnesium atom held by two glycine molecules.
- 500 mg of the pure compound gives 81 mg of magnesium as citrate and 70 mg as glycinate.
- A U.S. label has to state the magnesium itself, so compare that line and ignore the big number on the front.
- The NIH's Office of Dietary Supplements (ODS) names citrate as one of the better absorbed forms. It says nothing about glycinate.
- If you have kidney disease, ask your doctor before taking either one.

## How much magnesium is in each compound

Neither powder is pure magnesium. Most of the weight is the citrate or glycine attached to it. We worked out the magnesium share from each compound's molecular weight.

| | Magnesium citrate | Magnesium glycinate |
| --- | --- | --- |
| Compound | Trimagnesium dicitrate | Magnesium bisglycinate |
| Molecular weight | 451.11 | 172.42 |
| Magnesium atoms | 3 | 1 |
| Weight of that magnesium | 72.92 | 24.31 |
| Magnesium share | 16.2% | 14.1% |
| Magnesium in 500 mg of compound | 81 mg | 70 mg |
| Compound needed for 100 mg of magnesium | 619 mg | 709 mg |

*Table: our calculation for the dry, pure compounds, January 2027. Share = magnesium atoms x 24.305, divided by molecular weight. Products that hold water or are mixed with magnesium oxide will differ.*

So citrate carries about 15% more magnesium per gram. In practice that means a slightly smaller capsule, and little else.

## Read the elemental line on the label

The FDA tells makers to list the weight of the mineral, not the weight of the compound that supplies it. ODS says the same of magnesium: the Supplement Facts panel gives elemental magnesium.

That makes shopping simpler. If two bottles both say 100 mg of magnesium in Supplement Facts, they hold the same amount of magnesium, whatever the form. If the front says "500 mg magnesium glycinate" and the panel says 70 mg, both can be true.

## Which one absorbs better?

Citrate has more evidence behind it, but less than you'd guess from the marketing.

- **Citrate:** ODS says small studies found the aspartate, citrate, lactate and chloride forms are absorbed more completely than oxide and sulfate.
- **Glycinate:** the closest human comparison in a 2017 review is a 60-day trial in 46 healthy adults. It tested citrate, an amino acid chelate (the family glycinate belongs to) and oxide. Citrate and the chelate both beat oxide. The review reports no result for citrate against the chelate.

That review's authors conclude that the type of magnesium salt "appears less relevant than is often thought." Dose matters more: one study they cite measured 65% absorption at 36 mg a day and 11% at 973 mg.

Be wary of any chart that gives an exact absorption percentage for glycinate and another for citrate. We found no human trial that measured the two side by side and supports one.

## Stomach effects and sleep

Magnesium citrate in larger amounts is a medicine for short-term constipation. MedlinePlus says it usually works within 30 minutes to 6 hours. That's useful if you want it and a nuisance if you don't.

ODS lists carbonate, chloride, gluconate and oxide as the forms most often reported to cause diarrhea. Citrate isn't on that list, and glycinate isn't either. Any form can do it at a high dose.

Glycinate is often sold for sleep. In a 2025 trial, 155 adults with poor sleep took 250 mg of magnesium a day as bisglycinate, or a placebo, for four weeks. Insomnia scores fell by 3.9 points against 2.3 on placebo. The authors call the effect small, and it only just passed the usual statistical test. Nobody has run the same trial with citrate beside it, so it doesn't show that glycinate beats citrate for sleep.

## Limits and who should ask first

ODS gives a recommended intake of 400 to 420 mg a day for men and 310 to 320 mg for women, from food and supplements together. The upper limit for adults from supplements and medicines alone is 350 mg.

Talk to a doctor or pharmacist before you start if you:

- have kidney disease, because the kidneys clear extra magnesium and the risk of toxicity rises when they can't
- take tetracycline or quinolone antibiotics, or oral bisphosphonates for bone loss, because magnesium can interfere with them
- are pregnant or breastfeeding, or have been told you're low in magnesium

## Who should pick which

- **Pick citrate if** you want the form with more absorption data, or you also tend toward constipation.
- **Pick glycinate if** citrate has given you loose stools, or you prefer a form that isn't used as a laxative.
- **Pick neither for now if** you have kidney disease and haven't asked your doctor.

See also [Magnesium Glycinate vs Magnesium L-Threonate](/compare/magnesium-glycinate-vs-magnesium-l-threonate), [Vitamin D2 vs Vitamin D3](/compare/vitamin-d2-vs-vitamin-d3) and [Creatine HCl vs Creatine Monohydrate](/compare/creatine-hcl-vs-creatine-monohydrate). Browse [the other supplement comparisons](/hub/supplements).`;

const BUILT = buildEditorialComparison({
  slug: "magnesium-citrate-vs-magnesium-glycinate",
  title: "Magnesium Citrate vs Magnesium Glycinate",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Magnesium citrate is the better first choice for topping up, because it has more human absorption evidence and a little more magnesium per gram. Magnesium glycinate is the one to try if citrate loosens your stools.\n\nAsk a doctor or pharmacist first if you have kidney disease or take regular medicines.",
  category: "health",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: CITRATE,
      slug: CITRATE,
      name: "Magnesium Citrate",
      shortDesc: "Magnesium bound to citric acid. The pure compound is 16.2% magnesium by weight. Also used as a short-term laxative.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: ["Named by the NIH among the better absorbed forms", "81 mg of magnesium in 500 mg of compound", "Can ease occasional constipation"],
      cons: ["Laxative effect you may not want", "Interacts with some antibiotics and bone medicines"],
      bestFor: "Everyday topping up",
    },
    {
      id: GLYCINATE,
      slug: GLYCINATE,
      name: "Magnesium Glycinate",
      shortDesc: "Magnesium bound to two glycine molecules, also sold as bisglycinate. The pure compound is 14.1% magnesium by weight.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: ["Not used as a laxative", "One placebo-controlled sleep trial in 155 adults", "Supplies glycine too"],
      cons: ["Little human absorption data", "Needs more compound for the same magnesium", "Interacts with some antibiotics and bone medicines"],
      bestFor: "People who get loose stools from citrate",
    },
  ],
  keyDifferences: [
    { label: "Magnesium by weight", entityAValue: "16.2%", entityBValue: "14.1%", winner: "a" },
    { label: "Magnesium in 500 mg of compound", entityAValue: "81 mg", entityBValue: "70 mg", winner: "a" },
    { label: "Absorption evidence", entityAValue: "Several small human studies", entityBValue: "Very little", winner: "a" },
    { label: "Laxative use", entityAValue: "Yes, for short-term constipation", entityBValue: "No", winner: "tie" },
    { label: "Sleep evidence", entityAValue: "No matching trial found", entityBValue: "One trial, small effect", winner: "b" },
    { label: "Supplement upper limit, adults", entityAValue: "350 mg of magnesium a day", entityBValue: "350 mg of magnesium a day", winner: "tie" },
  ],
  attributes: [
    textAttr("compound", "Chemical name", "Composition", CITRATE, GLYCINATE, "Trimagnesium dicitrate", "Magnesium bisglycinate"),
    textAttr("weight", "Molecular weight", "Composition", CITRATE, GLYCINATE, "451.11", "172.42"),
    textAttr("share", "Magnesium by weight", "Composition", CITRATE, GLYCINATE, "16.2%", "14.1%"),
    textAttr("per500", "Magnesium in 500 mg of compound", "Composition", CITRATE, GLYCINATE, "81 mg", "70 mg"),
    textAttr("per100", "Compound for 100 mg of magnesium", "Composition", CITRATE, GLYCINATE, "619 mg", "709 mg"),
    textAttr("absorption", "NIH on absorption", "Evidence", CITRATE, GLYCINATE, "Among the better absorbed forms", "Not covered"),
    textAttr("sleep", "Sleep trial", "Evidence", CITRATE, GLYCINATE, "None found", "155 adults, four weeks, small effect"),
    textAttr("laxative", "Laxative use", "Side effects", CITRATE, GLYCINATE, "Works in 30 minutes to 6 hours", "Not used as one"),
    textAttr("limit", "Upper limit from supplements, adults", "Safety", CITRATE, GLYCINATE, "350 mg of magnesium", "350 mg of magnesium"),
    textAttr("kidney", "Kidney disease", "Safety", CITRATE, GLYCINATE, "Ask a doctor first", "Ask a doctor first"),
  ],
  faqs: [
    {
      question: "Is magnesium bisglycinate the same as magnesium glycinate?",
      answer:
        "Yes. Each magnesium atom is bound to two glycine molecules, which is where the \"bis\" comes from. Labels use both names, and sometimes diglycinate. Compare the elemental magnesium in the Supplement Facts panel, not the name.",
    },
    {
      question: "Which is better for sleep, magnesium citrate or glycinate?",
      answer:
        "Glycinate has the trial, but the effect was small. Over four weeks, insomnia scores fell 3.9 points with bisglycinate and 2.3 points with placebo in a study of 155 adults. We found no trial that tested citrate and glycinate side by side for sleep.",
    },
    {
      question: "Does magnesium citrate make you poop more than glycinate?",
      answer:
        "It can. Magnesium citrate is sold as a saline laxative for occasional constipation and usually works within 30 minutes to 6 hours at laxative doses. Glycinate isn't used that way. High doses of any magnesium supplement can cause diarrhea.",
    },
    {
      question: "How much elemental magnesium is in 500 mg of magnesium glycinate?",
      answer:
        "About 70 mg if the 500 mg is pure magnesium bisglycinate, because the compound is 14.1% magnesium. The same weight of magnesium citrate holds about 81 mg. Check the Supplement Facts panel, which has to list the magnesium itself.",
    },
    {
      question: "How much magnesium is too much from supplements?",
      answer:
        "The U.S. upper limit for adults is 350 mg a day from supplements and medicines, not counting food. The form doesn't change it. People with kidney disease face a higher risk and should ask a doctor first.",
    },
    {
      question: "Can I take magnesium with antibiotics?",
      answer:
        "Ask your pharmacist. Magnesium can bind to tetracycline antibiotics and interacts with quinolones too. The NIH says to take those antibiotics at least 2 hours before, or 4 to 6 hours after, a magnesium supplement.",
    },
  ],
  relatedComparisons: [
    { slug: "magnesium-glycinate-vs-magnesium-l-threonate", title: "Magnesium Glycinate vs Magnesium L-Threonate", category: "health" },
    { slug: "vitamin-d2-vs-vitamin-d3", title: "Vitamin D2 vs Vitamin D3", category: "health" },
    { slug: "vitamin-c-vs-vitamin-d", title: "Vitamin C vs Vitamin D", category: "health" },
    { slug: "creatine-hcl-vs-creatine-monohydrate", title: "Creatine HCl vs Creatine Monohydrate", category: "health" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Citrate for absorption evidence and magnesium per gram; glycinate if citrate loosens your stools.",
    keyFact: "500 mg of pure compound holds 81 mg of magnesium as citrate and 70 mg as glycinate.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 24,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Magnesium Citrate vs Glycinate: Which to Take",
});

BUILT.metadata.metaDescription =
  "Magnesium citrate is 16.2% magnesium by weight, glycinate 14.1%. See what 500 mg really holds, what absorption studies found and who should ask first.";

export const MAGNESIUM_CITRATE_VS_MAGNESIUM_GLYCINATE: EditorialComparison = BUILT;
