/**
 * YMYL rewrite of /blog/normal-blood-pressure (top queries: "normal blood
 * pressure by age", "what is normal blood pressure by age").
 * The URL stays; the repo copy replaces the DB row.
 *
 * Checked on 8 December 2026 against:
 * - American Heart Association, "Understanding Blood Pressure Readings" and
 *   "Monitoring Your Blood Pressure at Home" (both last reviewed 14 Aug 2025).
 * - AHA newsroom and ACC press release for the 2025 AHA/ACC/multisociety
 *   high blood pressure guideline (14 Aug 2025), and ACC "New in Clinical
 *   Guidance" key points (1 Oct 2025). The full guideline text on
 *   ahajournals.org returned 403, so only the press/key-point wording is used.
 * - CDC "About High Blood Pressure" (last reviewed 13 Oct 2026).
 * - CDC/NCHS Data Brief No. 511 (Oct 2024, NHANES Aug 2021-Aug 2023):
 *   prevalence, awareness, treatment and control by age group.
 * - NHLBI "High Blood Pressure" (updated 25 Apr 2024).
 * - AAP 2017 pediatric guideline (Flynn et al., Pediatrics 2017; abstract via
 *   PubMed) and AAFP summaries of it (2018) for the pediatric definitions.
 *
 * Corrected: the old "normal by age" table (e.g. "Adults 40-60: under 130",
 * "Seniors: under 130-140 / 80-90") contradicts the AHA/ACC categories, which
 * do not change with adult age. It is replaced with the NHANES prevalence table
 * by age and an explicit statement that adult categories are age-independent.
 * The ">180/120" tier now uses AHA's current wording (severe hypertension vs
 * hypertensive emergency) and AHA's "wait 1 minute and retest, call 911 if
 * symptoms" instructions. The 46% prevalence line was garbled; replaced with
 * NCHS 47.7% (2021-2023) and AHA's 46.7%.
 * Removed (no primary source fetched supports them, or treatment advice):
 * the hypotension row, SPRINT trial claims and "most cardiologists use 130 for
 * over-65s", pulse-pressure and isolated-diastolic claims, the diurnal timing
 * table, white-coat 15-30% figure, cuff size 22-32 cm, the ranked lifestyle
 * mmHg reductions, the crisis symptom list (headache/nosebleed etc. not in
 * AHA's list), "silent killer", children's average ranges, and the byline.
 * No mean systolic/diastolic-by-age table from NHANES was found on a primary
 * CDC page, so none is shown.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const NORMAL_BLOOD_PRESSURE_BLOG_SLUG = "normal-blood-pressure";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-07-17T07:41:05.973Z";
const UPDATED_AT = "2026-12-08T00:00:00Z";

const AHA_READINGS = "https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings";
const AHA_HOME = "https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home";
const AHA_2025_NEWS = "https://newsroom.heart.org/news/new-high-blood-pressure-guideline-emphasizes-prevention-early-treatment-to-reduce-cvd-risk";
const ACC_2025_PRESS = "https://www.acc.org/About-ACC/Press-Releases/2025/08/13/20/03/New-high-blood-pressure-guideline-emphasizes-prevention-early-treatment-to-reduce-cvd-risk";
const ACC_KEY_POINTS = "https://www.acc.org/Latest-in-Cardiology/Articles/2025/10/01/01/New-in-Clinical-Guidance-HBP";
const CDC_ABOUT = "https://www.cdc.gov/high-blood-pressure/about/index.html";
const NCHS_DB511 = "https://www.cdc.gov/nchs/products/databriefs/db511.htm";
const NHLBI_HBP = "https://www.nhlbi.nih.gov/health/high-blood-pressure";
const AAP_2017 = "https://pubmed.ncbi.nlm.nih.gov/28827377/";
const AAFP_PEDS = "https://www.aafp.org/pubs/afp/issues/2018/1015/p486.html";
const AAFP_PEDS_GUIDE = "https://www.aafp.org/pubs/afp/issues/2018/0415/p543.html";

export const NORMAL_BLOOD_PRESSURE_FAQS = [
  {
    question: "What is normal blood pressure by age?",
    answer:
      "For adults of every age, normal blood pressure is below 120/80 mm Hg; the American Heart Association categories do not change as you get older. Children under 13 are judged against percentiles for their age, sex and height, and teens 13 and older use the adult cutoffs.",
  },
  {
    question: "Is 130/80 normal for a 60-year-old?",
    answer:
      "No. Under the AHA/ACC categories, a top number of 130 to 139 or a bottom number of 80 to 89 is stage 1 high blood pressure at any adult age. It is common, though: CDC data for 2021 to 2023 found 71.6% of adults 60 and older had high blood pressure. Ask your doctor what your goal should be.",
  },
  {
    question: "Did the 2025 blood pressure guideline change what is normal?",
    answer:
      "No. The 2025 AHA/ACC guideline kept the 2017 categories: normal below 120/80, elevated 120 to 129 with a bottom number below 80, stage 1 at 130 to 139 or 80 to 89, and stage 2 at 140 or higher or 90 or higher.",
  },
  {
    question: "What blood pressure is an emergency?",
    answer:
      "The AHA says that if a reading is higher than 180/120, wait one minute and take it again. If it is still that high and you have symptoms such as chest pain, shortness of breath, back pain, numbness, weakness, change in vision or difficulty speaking, call 911. Without symptoms, contact your healthcare professional.",
  },
  {
    question: "Which blood pressure number matters more?",
    answer:
      "Both count, and your category is set by whichever number is higher. The AHA says the top (systolic) number tells more about heart disease risk for people over 50.",
  },
  {
    question: "Can I tell if my blood pressure is high without measuring it?",
    answer:
      "Usually not. The CDC says high blood pressure usually has no signs or symptoms, and the AHA says measuring is the only way to know. Only a doctor or other medical professional can confirm the diagnosis.",
  },
];

const FAQ_SECTION = NORMAL_BLOOD_PRESSURE_FAQS.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** Normal blood pressure is below 120/80 mm Hg for adults of every age. The American Heart Association (AHA) and American College of Cardiology (ACC) use the same categories for a 25-year-old and an 80-year-old, and their 2025 guideline kept those numbers. Blood pressure does tend to rise with age, so high readings become more common, but the cutoffs for what counts as normal do not move.

*General information, not medical advice. Only a doctor or other medical professional can diagnose high blood pressure or tell you what your target should be.*

## Blood pressure chart for adults

| Category | Top number (systolic, mm Hg) | | Bottom number (diastolic, mm Hg) |
| --- | --- | --- | --- |
| Normal | Under 120 | and | Under 80 |
| Elevated | 120 to 129 | and | Under 80 |
| Stage 1 hypertension | 130 to 139 | or | 80 to 89 |
| Stage 2 hypertension | 140 or higher | or | 90 or higher |
| Severe hypertension (often called hypertensive crisis) | Higher than 180 | and/or | Higher than 120 |
| Hypertensive emergency | Higher than 180 | and/or | Higher than 120, with symptoms |

*Table: AHA blood pressure categories for adults 18 and older, as published by the AHA and CDC (checked December 2026).*

For normal and elevated, both numbers must be in range. For stage 1 and stage 2, either number is enough: 132/76 is stage 1 because of the top number.

## What is normal blood pressure by age?

For adults, the answer is the same at every age: below 120/80. The AHA notes that systolic pressure usually rises with age and that the top number tells more about heart disease risk for people over 50, but the categories above apply to all adults.

You may see charts online that list a higher "normal" for people in their 50s, 60s or 70s. Those ranges do not match the AHA/ACC categories. What does change with age is how many people have high blood pressure. CDC data from the National Health and Nutrition Examination Survey (NHANES) show the share of adults whose blood pressure is 130/80 or higher, or who take blood pressure medicine:

| Age group | Have high blood pressure | Of those, aware of it | Of those, blood pressure under control |
| --- | --- | --- | --- |
| 18 to 39 | 23.4% | 27.2% | 4.5% |
| 40 to 59 | 52.5% | 56.7% | 18.1% |
| 60 and older | 71.6% | 73.7% | 29.2% |
| All adults | 47.7% | 59.2% | 20.7% |

*Table: Hypertension prevalence, awareness and control by age, U.S. adults, August 2021 to August 2023 (CDC/NCHS Data Brief No. 511). "Control" means below 130/80.*

So a reading of 135/85 is common at 65, but it is still stage 1 high blood pressure, not "normal for your age." The 2025 guideline does allow for individual goals: the ACC describes the overall treatment goal as below 130/80 mm Hg for all adults, "with additional considerations." Your doctor sets your personal target.

## What is normal blood pressure for children and teens?

Children are not measured against the adult chart. Under the American Academy of Pediatrics 2017 guideline:

- **Under 13:** readings are compared with percentiles for the child's age, sex and height. Elevated blood pressure is at or above the 90th percentile, and hypertension is at or above the 95th percentile.
- **13 and older:** the cutoffs match adults. Elevated is 120 to 129 over less than 80, and hypertension is 130/80 or higher.

The AAP percentile tables are based on children of normal weight, and the guideline recommends checking blood pressure yearly from age 3. A pediatrician reads a child's numbers against those tables.

## What do the top and bottom numbers mean?

The NHLBI explains that blood pressure is written as two numbers, such as 120/80 mm Hg. The top number (systolic) is the pressure in your arteries when your heart beats. The bottom number (diastolic) is the pressure between beats. The NHLBI calls a systolic reading below 120 and a diastolic reading below 80 healthy.

## What did the 2025 AHA/ACC guideline change?

The categories stayed the same. The guideline, published on August 14, 2025 in *Circulation*, *Hypertension* and *JACC*, changed how doctors estimate risk and when they start treatment. According to the AHA and ACC announcements:

- The four adult categories from 2017 are unchanged.
- The goal for adults with high blood pressure is a top number below 130.
- Home blood pressure monitoring is recommended to help confirm an office diagnosis.
- Prevention advice includes keeping sodium under 2,300 mg a day, moving toward 1,500 mg, and ideally no alcohol.

The AHA puts high blood pressure at nearly half (46.7%) of U.S. adults. Whether you need medicine depends on your readings and your overall risk, which is a conversation for your doctor.

## When is blood pressure an emergency?

The AHA's steps for a reading higher than 180/120:

1. Wait one minute and take your blood pressure again.
2. If it is still that high and you have symptoms such as chest pain, shortness of breath, back pain, numbness, weakness, change in vision or difficulty speaking, **call 911**. The AHA calls this a hypertensive emergency.
3. If you have none of those symptoms or other new and concerning symptoms, the AHA says you likely have severe hypertension and should contact your healthcare professional.

## How do I get an accurate reading at home?

The AHA's home monitoring guidance:

- Use an automatic, cuff-style monitor that goes on the upper arm and has been validated. The AHA says wrist and finger monitors are not recommended, which matters if you are counting on a smartwatch (see our [Apple Watch vs Fitbit](/compare/apple-watch-vs-fitbit) comparison for what those devices are built for).
- Do not smoke, drink caffeinated drinks or exercise within 30 minutes before measuring, and empty your bladder first.
- Rest quietly for at least five minutes, without talking or looking at your phone.
- Put the cuff on bare skin, with your arm resting on a flat surface at heart level.
- Take two readings one minute apart, at the same time each day, and write them down.

Bring your log and your monitor to your next appointment so your care team can check it reads correctly.

## Why check if you feel fine?

The CDC says high blood pressure usually has no signs or symptoms, so many people do not know they have it. In the CDC's 2021 to 2023 data, only 59.2% of adults with high blood pressure were aware of it, and just 27.2% of those aged 18 to 39. The NHLBI recommends having your blood pressure checked at least once a year.

## Frequently asked questions

${FAQ_SECTION}

## Sources

- [American Heart Association: Understanding Blood Pressure Readings](${AHA_READINGS})
- [American Heart Association: Monitoring Your Blood Pressure at Home](${AHA_HOME})
- [American Heart Association: New high blood pressure guideline (Aug 14, 2025)](${AHA_2025_NEWS})
- [American College of Cardiology: 2025 guideline press release](${ACC_2025_PRESS})
- [American College of Cardiology: New in Clinical Guidance, High Blood Pressure (Oct 2025)](${ACC_KEY_POINTS})
- [CDC: About High Blood Pressure](${CDC_ABOUT})
- [CDC/NCHS Data Brief No. 511: Hypertension Prevalence, Awareness, Treatment, and Control Among Adults Age 18 and Older, 2021-2023](${NCHS_DB511})
- [NHLBI: High Blood Pressure](${NHLBI_HBP})
- [Flynn JT et al. Clinical Practice Guideline for Screening and Management of High Blood Pressure in Children and Adolescents. Pediatrics, 2017 (PubMed)](${AAP_2017})
- [American Family Physician: High Blood Pressure in Children and Adolescents (2018)](${AAFP_PEDS})
- [American Family Physician: AAP guideline summary (2018)](${AAFP_PEDS_GUIDE})
`;

export const NORMAL_BLOOD_PRESSURE_ARTICLE: BlogArticle = {
  id: "blog-normal-blood-pressure",
  slug: NORMAL_BLOOD_PRESSURE_BLOG_SLUG,
  title: "Normal Blood Pressure by Age: Adult and Child Charts",
  excerpt:
    "Normal blood pressure is below 120/80 mm Hg for adults of every age. See the AHA chart, CDC data by age group, how children's readings work, and when to call 911.",
  content: CONTENT,
  category: "health",
  tags: [
    "normal blood pressure",
    "blood pressure by age",
    "blood pressure chart",
    "high blood pressure",
    "hypertension",
    "AHA guideline",
  ],
  metaTitle: "Normal Blood Pressure by Age (Chart)",
  metaDescription:
    "Normal blood pressure is under 120/80 at every adult age. See the AHA chart, CDC data by age, kids' percentiles and when to call 911.",
  relatedComparisonSlugs: ["apple-watch-vs-fitbit"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
