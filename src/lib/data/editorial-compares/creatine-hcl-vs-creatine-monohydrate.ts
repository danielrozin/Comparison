import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Creatine HCl vs Creatine Monohydrate, rebuilt 1 January 2027.
 * Sources, read 1 January 2027:
 * - J Int Soc Sports Nutr 2025 (PMC12291177): 31 handball and softball players, 5 g/day of either form or
 *   placebo, 8 weeks. Two authors sit on an advisory board sponsored by a creatine maker.
 * - Physiological Research 2024 (PMC11629957): 40 beginners, 0.03 g/kg of either form, 8 weeks; HCl about
 *   78% creatine and 37.9 times more soluble in water at 25 C.
 * - J Int Soc Sports Nutr 2021 (PMC7871530): monohydrate 87.9% creatine, about 99% taken up or excreted,
 *   solubility does not affect uptake, kidney, water and hair questions. Has no mention of HCl.
 * - Heliyon 2022 (PMC9761713): HCl evidence rating.
 * - NIH ODS Exercise and Athletic Performance: dosing protocols used in studies, safety.
 * - MedlinePlus creatinine test: creatine supplements can affect results.
 * - FDA GRAS Notice 931: monohydrate 149.1 g/mol, 14 g/L at 20 C. CIAAW atomic weights.
 * Own calculation: creatine 131.14, plus H2O 149.15 (87.9%), plus HCl 167.59 (78.2%).
 * Not readable today: the 2017 ISSN position stand (fetch cap at PMC, refused at the publisher).
 * winnerName null.
 */

const PUBLISHED = "2026-08-28T19:01:43.492Z";
const UPDATED = "2027-01-01T00:00:00Z";

const HCL = "creatine-hcl-hydrochloride";
const MONO = "creatine-monohydrate";

const SOURCES = [
  {
    name: "Creatine monohydrate versus creatine hydrochloride in elite team-sport athletes, JISSN, 2025",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12291177/",
    description: "Eight-week placebo-controlled trial in 31 athletes at 5 g a day of either form.",
  },
  {
    name: "Creatine hydrochloride or monohydrate with resistance training, Physiological Research, 2024",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11629957/",
    description: "Eight-week trial in 40 beginners; creatine content and solubility of the HCl form.",
  },
  {
    name: "Common questions and misconceptions about creatine supplementation, JISSN, 2021",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7871530",
    description: "Review of creatine forms, uptake, water retention, kidney function and hair loss.",
  },
  {
    name: "Alternative forms of creatine: efficacy, safety and cost, Heliyon, 2022",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9761713",
    description: "Evidence rating for creatine hydrochloride and other alternatives to monohydrate.",
  },
  {
    name: "NIH Office of Dietary Supplements: Exercise and Athletic Performance",
    url: "https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/",
    description: "Creatine protocols used in studies, effects, weight gain and safety.",
  },
  {
    name: "FDA: GRAS Notice 931, Creatine Monohydrate",
    url: "https://www.fda.gov/media/143525/download",
    description: "Molecular weight and water solubility of creatine monohydrate.",
  },
  {
    name: "MedlinePlus: Creatinine Test",
    url: "https://medlineplus.gov/lab-tests/creatinine-test/",
    description: "Supplements, including creatine, that can affect a kidney blood test.",
  },
  {
    name: "CIAAW: Abridged standard atomic weights",
    url: "https://www.ciaaw.org/abridged-atomic-weights.htm",
    description: "Atomic weights behind the creatine content calculation.",
  },
];

const SHORT_ANSWER =
  "Pick creatine monohydrate. In two eight-week trials, creatine HCl did no better for strength or body composition, and monohydrate carries more creatine per gram: 87.9% against 78.2%. Pick creatine HCl only if gritty powder puts you off, because it dissolves far more easily in water. That's its one proven advantage.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Two small trials, 71 people in all, put the two forms side by side. Neither found HCl better.
- You need about 5.6 g of HCl to get the creatine in 5 g of monohydrate. So the "smaller dose" claim runs against the chemistry.
- HCl is about 38 times more soluble in water. That changes the drink, not how much creatine reaches your muscles.
- Monohydrate has been studied over several years of use. We found very little safety research on HCl itself.
- Ask a doctor before using either if you have kidney disease, take medicines that affect the kidneys, or are pregnant.

## How much creatine is in each powder

Both powders contain creatine plus something else. In monohydrate it's a water molecule. In HCl it's hydrochloric acid, which weighs about twice as much. We calculated the creatine share from standard atomic weights.

| | Creatine HCl | Creatine monohydrate |
| --- | --- | --- |
| Creatine | 131.14 | 131.14 |
| Attached part | 36.46 (HCl) | 18.02 (water) |
| Total molecular weight | 167.59 | 149.15 |
| Creatine share | 78.2% | 87.9% |
| Creatine in 5 g of powder | 3.9 g | 4.4 g |
| Powder that matches 3 g of monohydrate | 3.4 g | 3 g |
| Powder that matches 5 g of monohydrate | 5.6 g | 5 g |

*Table: our calculation for pure powders, January 2027, in grams per mole unless marked. Share = creatine weight divided by total weight.*

The published figures agree: a 2021 review gives 87.9% for monohydrate, and a 2024 paper gives about 78% for HCl.

## What happened when they were tested together

| | 2025 athlete trial | 2024 beginner trial |
| --- | --- | --- |
| People | 31 handball and softball players | 40 new lifters |
| Length | 8 weeks | 8 weeks |
| Daily amount, both forms | 5 g | 0.03 g per kg of body weight |
| Strength, HCl vs monohydrate | No significant difference | No significant difference |
| Body composition | No significant difference | No significant difference |

*Table: randomized trials with a placebo group, published in 2024 and 2025. In the 2024 trial, one of the two monohydrate groups took a five-day loading phase first.*

Look at the doses again. Both trials matched the weight of powder, not the creatine in it, so the HCl groups took about 11% less creatine. They still kept pace. That could mean a slightly lower amount is enough, or that groups of about 10 people are too small to reveal a modest gap. These trials can't tell you which.

They do rule out the headline claim that HCl clearly works better. The 2025 authors call it "unfounded and misleading." Two of them also sit on a scientific advisory board sponsored by a creatine producer, which is worth knowing. The 2024 authors, who declared no conflicts, reached the same conclusion.

## Does better solubility matter?

Monohydrate dissolves poorly: about 14 g per liter of water at 68°F. By that figure, 5 g needs roughly 360 ml, or 12 fluid ounces, to dissolve fully. In a small glass you get grit at the bottom. HCl avoids that.

But absorption isn't where monohydrate falls short. The 2021 review says about 99% of swallowed monohydrate is taken up by tissue or passed in urine, and that solubility doesn't affect how much tissue takes up. A 2022 review found no evidence that HCl is absorbed better in people or works at lower amounts.

Many people switch to HCl hoping for less bloating or stomach upset. We found no trial that shows it. If monohydrate bothers you, that's your own experience to go by, not a studied difference.

## Amounts used in research, and safety

The NIH's Office of Dietary Supplements describes the usual study protocol for monohydrate: 20 g a day for five to seven days, split into four portions, then 3 to 5 g a day. Some studies skip loading and use 3 to 6 g a day. It gives no protocol for HCl.

The same office says creatine is considered safe for healthy adults in short-term use, and that evidence supports use over several years. Weight gain is common, because creatine makes the body hold more water. Creatine helps with short, intense efforts such as lifting and sprints, and does little for endurance.

Your body turns creatine into creatinine, which the kidneys remove. MedlinePlus lists creatine supplements among the things that can affect a creatinine test, so mention yours before a kidney blood test.

## Who should pick which

- **Pick monohydrate if** you want the form that most of the research used. That's most people.
- **Pick HCl if** you can't stand gritty drinks and accept a thinner evidence base.
- **Skip both for now if** you have kidney disease and haven't talked to your doctor.

See also [Magnesium Citrate vs Magnesium Glycinate](/compare/magnesium-citrate-vs-magnesium-glycinate) and [Vitamin C vs Vitamin D](/compare/vitamin-c-vs-vitamin-d). Browse [the other supplement comparisons](/hub/supplements).`;

const BUILT = buildEditorialComparison({
  slug: "creatine-hcl-vs-creatine-monohydrate",
  title: "Creatine HCl vs Creatine Monohydrate",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Creatine monohydrate is the better pick for almost everyone. It has more creatine per gram, far more research, and matched creatine HCl in two head-to-head trials. HCl's advantage is that it dissolves easily.\n\nIf you have kidney disease, ask your doctor before taking either.",
  category: "health",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: HCL,
      slug: HCL,
      name: "Creatine HCl",
      shortDesc: "Creatine bound to hydrochloric acid. 78.2% creatine by weight and very soluble in water.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: ["Dissolves easily, with no grit", "Matched monohydrate in two eight-week trials"],
      cons: ["Less creatine per gram", "No evidence it works at lower amounts", "Little safety research of its own found"],
      bestFor: "People who dislike gritty powder",
    },
    {
      id: MONO,
      slug: MONO,
      name: "Creatine Monohydrate",
      shortDesc: "Creatine with one water molecule. 87.9% creatine by weight and the most studied form.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: ["Most creatine per gram of the two", "The form used in most creatine research", "About 99% is taken up or passed in urine"],
      cons: ["Dissolves poorly in cold or small drinks", "Often adds water weight"],
      bestFor: "Strength and power training",
    },
  ],
  keyDifferences: [
    { label: "Creatine by weight", entityAValue: "78.2%", entityBValue: "87.9%", winner: "b" },
    { label: "Powder for the same creatine", entityAValue: "5.6 g", entityBValue: "5 g", winner: "b" },
    { label: "Strength in head-to-head trials", entityAValue: "No significant difference", entityBValue: "No significant difference", winner: "tie" },
    { label: "Solubility in water", entityAValue: "About 38 times higher", entityBValue: "About 14 g per liter at 68°F", winner: "a" },
    { label: "Research base", entityAValue: "A few small trials", entityBValue: "Most studied form", winner: "b" },
  ],
  attributes: [
    textAttr("attached", "What the creatine is bound to", "Composition", HCL, MONO, "Hydrochloric acid", "Water"),
    textAttr("weight", "Molecular weight", "Composition", HCL, MONO, "167.59", "149.15"),
    textAttr("share", "Creatine by weight", "Composition", HCL, MONO, "78.2%", "87.9%"),
    textAttr("per5", "Creatine in 5 g of powder", "Composition", HCL, MONO, "3.9 g", "4.4 g"),
    textAttr("solubility", "Solubility", "Mixing", HCL, MONO, "About 38 times higher", "14 g per liter at 68°F"),
    textAttr("trial25", "2025 trial, 31 athletes", "Evidence", HCL, MONO, "5 g a day, similar results", "5 g a day, similar results"),
    textAttr("trial24", "2024 trial, 40 beginners", "Evidence", HCL, MONO, "0.03 g per kg, similar results", "0.03 g per kg, similar results"),
    textAttr("protocol", "Study protocol described by the NIH", "Evidence", HCL, MONO, "None given", "20 g a day for 5 to 7 days, then 3 to 5 g"),
    textAttr("safety", "Long-term safety data", "Safety", HCL, MONO, "Very little", "Several years of use studied"),
    textAttr("kidney", "Kidney disease", "Safety", HCL, MONO, "Ask a doctor first", "Ask a doctor first"),
  ],
  faqs: [
    {
      question: "Is creatine HCl better than monohydrate?",
      answer:
        "No trial shows that it is. Two eight-week studies, one in 31 athletes and one in 40 beginners, found no significant difference in strength or body composition. HCl does dissolve more easily.",
    },
    {
      question: "Can you take less creatine HCl than monohydrate?",
      answer:
        "Gram for gram you'd need more, not less. HCl is 78.2% creatine and monohydrate is 87.9%, so 5.6 g of HCl matches 5 g of monohydrate. A 2022 review found no evidence that HCl works at lower amounts.",
    },
    {
      question: "Does creatine HCl cause less bloating?",
      answer:
        "We found no trial that shows it. Creatine often adds water weight, whatever the form. A 2021 review says water retention doesn't always happen.",
    },
    {
      question: "Is creatine bad for your kidneys?",
      answer:
        "The 2021 review found no kidney damage in healthy people at recommended amounts. That doesn't cover people who already have kidney disease, who should ask a doctor first. Mention creatine before a kidney blood test too.",
    },
    {
      question: "Does creatine cause hair loss?",
      answer:
        "The evidence doesn't support a link, in the view of a 2021 review by sports nutrition researchers. That review covers creatine in general and doesn't discuss the HCl form.",
    },
    {
      question: "Do you need to load creatine?",
      answer:
        "Not necessarily. In the 2024 trial, a monohydrate group that loaded for five days ended up with results similar to a group that didn't. Loading is a common study protocol, not a requirement.",
    },
  ],
  relatedComparisons: [
    { slug: "magnesium-citrate-vs-magnesium-glycinate", title: "Magnesium Citrate vs Magnesium Glycinate", category: "health" },
    { slug: "vitamin-c-vs-vitamin-d", title: "Vitamin C vs Vitamin D", category: "health" },
    { slug: "vitamin-d2-vs-vitamin-d3", title: "Vitamin D2 vs Vitamin D3", category: "health" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Monohydrate for creatine content and research; HCl only for easy mixing.",
    keyFact: "It takes 5.6 g of creatine HCl to match the creatine in 5 g of monohydrate.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 28,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Creatine HCl vs Monohydrate: What Trials Found",
});

BUILT.metadata.metaDescription =
  "Creatine HCl is 78.2% creatine, monohydrate 87.9%. Two eight-week trials found no edge for HCl. See the matching amounts, mixing and safety notes.";

export const CREATINE_HCL_VS_CREATINE_MONOHYDRATE: EditorialComparison = BUILT;
