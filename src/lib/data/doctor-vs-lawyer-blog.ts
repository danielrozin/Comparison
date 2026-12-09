/**
 * Repo override for /blog/doctor-vs-lawyer-2026-salary-worklife-balance-which-career.
 * The URL stays; the repo copy replaces the DB row.
 *
 * Checked on 9 December 2026 against:
 * - BLS Occupational Outlook Handbook, Physicians and Surgeons and Lawyers
 *   (both last modified 27 Aug 2026; pay is OEWS May 2025 data; projections 2025-35).
 * - AAMC "Medical Student Education: Debt, Costs, and Loan Repayment Fact Card"
 *   (October 2024, Class of 2024 debt, Class of 2025 cost of attendance, 2024 stipend).
 * - NALP "Employment for the Class of 2025 — Selected Findings" press release (5 Aug 2026).
 * - LSAC LawHub tuition trends (2025 averages, from data schools report to the ABA).
 * - ACGME Common Program Requirement VI.F.1 (80-hour weekly limit), via ACGME newsroom.
 *
 * Corrected: physician median pay $236,000 (attributed to Medscape) -> BLS $275,930;
 * lawyer median $145,760 -> BLS $159,670; residency length 3-7 years -> 3-9 years;
 * average medical school debt $236,000 -> AAMC median $205,000 (indebted graduates);
 * residency pay $58K-$82K -> AAMC 2024 first post-MD median stipend $65,100 (preliminary);
 * public interest/government ranges -> NALP Class of 2025 medians ($75,000 / $81,000);
 * time to practice 11-15 years -> 11-17 years (BLS residency range).
 * Removed (no official source found): Medscape specialty pay table (e.g. neurosurgery
 * $788K), BigLaw partner pay, in-house counsel ranges, "$189,000 T14 law debt",
 * debt payoff timelines, weekly hour estimates by role, "7-on/7-off" claim, CEO/JD claim,
 * and the future-dated personal byline ("July 25, 2027").
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const DOCTOR_VS_LAWYER_BLOG_SLUG = "doctor-vs-lawyer-2026-salary-worklife-balance-which-career";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-07-19T04:38:59.647Z";
const UPDATED_AT = "2026-12-09T00:00:00Z";

const BLS_PHYSICIANS = "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm";
const BLS_LAWYERS = "https://www.bls.gov/ooh/legal/lawyers.htm";
const AAMC_DEBT_CARD = "https://students-residents.aamc.org/media/12846/download";
const NALP_2025 = "https://www.nalp.org/uploads/PressReleases/Classof2025SelectedFindings_PressRelease.pdf";
const LAWHUB_TUITION = "https://www.lawhub.org/trends/tuition";
const ACGME_HOURS = "https://www.acgme.org/newsroom/2019/1/well-being-and-work-hour-requirements";

export const DOCTOR_VS_LAWYER_FAQS = [
  {
    question: "Do doctors or lawyers make more money?",
    answer:
      "Doctors do, on average. The BLS reports a median annual wage of $275,930 for physicians and surgeons and $159,670 for lawyers in May 2025, so the typical physician earns about $116,000 more per year.",
  },
  {
    question: "What is the median salary for a lawyer vs a doctor?",
    answer:
      "In May 2025 the median was $275,930 for physicians and surgeons and $159,670 for lawyers, according to the Bureau of Labor Statistics Occupational Outlook Handbook.",
  },
  {
    question: "How many more years does it take to become a doctor than a lawyer?",
    answer:
      "About 4 to 10 more years. The BLS says lawyers usually need 7 years after high school (4 years of college and 3 of law school). Doctors need 4 years of college, 4 years of medical school and a 3- to 9-year residency, or 11 to 17 years.",
  },
  {
    question: "Is medical school or law school more expensive?",
    answer:
      "Medical school generally costs more. The AAMC puts the median 4-year cost of attendance for the class of 2025 at $286,454 at public schools and $390,848 at private schools. LSAC's LawHub puts 2025 average yearly law school tuition at $32,051 for public-school residents and $59,759 at private schools, before living costs.",
  },
  {
    question: "How much do new lawyers earn right out of law school?",
    answer:
      "NALP reports a national median starting salary of $100,000 for the Class of 2025. Medians ranged from $84,000 at firms of 1 to 10 lawyers to $225,000 at firms of more than 500 lawyers, with $81,000 in government and $75,000 in public interest jobs.",
  },
  {
    question: "How much do doctors earn during residency?",
    answer:
      "The AAMC reports a 2024 median stipend of $65,100 for first post-MD year residents (preliminary data). Full physician pay usually starts only after residency, which lasts 3 to 9 years depending on the specialty.",
  },
];

const FAQ_SECTION = DOCTOR_VS_LAWYER_FAQS.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** Doctors make more than lawyers on average. The Bureau of Labor Statistics (BLS) reports a median annual wage of $275,930 for physicians and surgeons and $159,670 for lawyers in May 2025. Lawyers, however, start earning years sooner: law takes about 7 years after high school, while medicine takes 11 to 17 years once residency is counted.

*General information, not career or financial advice. Pay, tuition and loan terms change; check the BLS, the AAMC and the schools you are considering for current figures.*

| | Doctor (physicians and surgeons) | Lawyer |
| --- | --- | --- |
| Median annual pay (BLS, May 2025) | $275,930 | $159,670 |
| Lowest 10% earned less than | $76,560 | $78,360 |
| Highest 10% earned more than | $488,320 | $351,600 |
| Jobs in 2025 (BLS) | 862,800 | 863,700 |
| Projected job growth, 2025-35 (BLS) | 4% | 5% |
| Training after high school | 4 yrs college + 4 yrs medical school + 3-9 yrs residency | 4 yrs college + 3 yrs law school |
| License | National exams plus state license | State license, usually by passing a bar exam |

*Table: Doctor vs lawyer pay, jobs and training, from the BLS Occupational Outlook Handbook (pay data May 2025, pages updated August 2026).*

For the full side-by-side, see the [doctor vs lawyer comparison](/compare/doctor-vs-lawyer).

## Do doctors or lawyers make more?

Doctors do at the median: $275,930 vs $159,670, a gap of about $116,000 a year in May 2025 BLS data. The top of the range is also higher in medicine. The BLS says the highest-paid 10% of physicians earned more than $488,320, compared with more than $351,600 for the highest-paid 10% of lawyers.

The bottom of the two ranges is close. The lowest-paid 10% earned less than $76,560 in medicine and less than $78,360 in law.

## How much do doctors make by specialty?

Physician pay depends heavily on specialty. These are BLS median annual wages for May 2025:

| Specialty (BLS occupation) | Median annual wage |
| --- | --- |
| Pediatric surgeons | $559,030 |
| Cardiologists | $496,010 |
| Radiologists | $420,860 |
| Anesthesiologists | $391,490 |
| Orthopedic surgeons, except pediatric | $358,550 |
| Emergency medicine physicians | $335,550 |
| Dermatologists | $328,730 |
| Psychiatrists | $281,870 |
| General internal medicine physicians | $256,560 |
| Family medicine physicians | $244,180 |
| Pediatricians, general | $210,040 |

*Table: Median annual wage by physician occupation, BLS Occupational Outlook Handbook, May 2025.*

## How much do lawyers make by employer?

Where a lawyer works matters as much as the degree. BLS median annual wages for lawyers in May 2025:

| Employer | Median annual wage |
| --- | --- |
| Federal government | $178,380 |
| Legal services (law firms) | $157,870 |
| Local government | $131,390 |
| State government | $115,330 |

*Table: Median annual wage for lawyers by industry, BLS Occupational Outlook Handbook, May 2025.*

New graduates show an even wider spread. NALP, which surveys law graduates about 10 months after graduation, reports a national median starting salary of $100,000 for the Class of 2025. Medians ranged from $84,000 at firms of 1 to 10 lawyers to $225,000 at firms of more than 500 lawyers. Government jobs had a median of $81,000 and public interest jobs $75,000.

## How long does it take to become a doctor vs a lawyer?

A lawyer usually needs 7 years of full-time study after high school: 4 years of college and 3 years of law school, then a state license that usually requires passing a bar exam.

A doctor needs a bachelor's degree, then 4 years of medical school for an M.D. or D.O., then a residency that the BLS says typically lasts 3 to 9 years depending on the specialty. Subspecialty fellowships add 1 to 3 years. That puts the total at roughly 11 to 17 years after high school before independent practice, and longer with a fellowship.

During residency, doctors are paid, but far less than practicing physicians. The AAMC reports a 2024 median stipend of $65,100 for first post-MD year residents (preliminary data).

## Is medical school or law school more expensive?

Medical school usually costs more, and it lasts a year longer. Here is what the AAMC and LSAC report:

| Cost measure | Medical school | Law school |
| --- | --- | --- |
| Typical length | 4 years | 3 years |
| Yearly tuition | First-year tuition and fees, 2023-24 median: $42,668 public (in-state), $72,689 private (AAMC) | 2025 average tuition: $32,051 public (residents), $59,759 private (LawHub) |
| Full program cost | 4-year cost of attendance, class of 2025 median: $286,454 public, $390,848 private (AAMC) | Not published as one national figure |

*Table: Medical vs law school cost, from the AAMC (October 2024 fact card) and LSAC LawHub (2025 averages from data schools report to the ABA). Medical school cost of attendance includes living costs; law tuition figures do not.*

On debt, the AAMC says 71% of the medical school class of 2024 graduated with education debt, and the median among those borrowers was $205,000 (including premedical debt). For a plain-language look at how degree cost and pay trade off in general, see [Ivy League vs state school](/compare/ivy-league-vs-state-school), and for budgeting and loan basics, the [personal finance guide](/guides/personal-finance).

## What about work hours and work-life balance?

Both careers often run past 40 hours. The BLS says most physicians work full time, some work more than 40 hours a week, and many work long shifts that may include irregular or overnight hours and being on call. For lawyers, the BLS says most work full time, some work more than 40 hours a week, and self-employed lawyers may have more control over their schedules.

Training has a formal cap in medicine. Under the ACGME Common Program Requirements, residents' clinical and educational work hours must be limited to no more than 80 hours per week, averaged over four weeks. There is no equivalent national cap for new lawyers.

## Is it better to be a doctor or a lawyer?

Neither is better in general; it depends on what you want to trade.

- **Choose medicine** if you want the higher median and top-end pay and are willing to spend 4 to 10 more years in training, including a residency on a stipend, to get there.
- **Choose law** if you want to start full pay sooner, a shorter and usually cheaper degree, and a wide choice of employers, from small firms to government to large firms.
- **Either way**, the employer or specialty you end up in can move your pay more than the degree itself. Family medicine and general pediatrics pay well below the physician median, and law graduates at the largest firms start far above the legal median.

Both are professional doctoral degrees (M.D./D.O. and J.D.), which differ from research doctorates; see [doctorate vs PhD](/compare/doctorate-vs-phd) for how they compare.

## Frequently asked questions

${FAQ_SECTION}

## Sources

- [U.S. Bureau of Labor Statistics: Occupational Outlook Handbook, Physicians and Surgeons](${BLS_PHYSICIANS})
- [U.S. Bureau of Labor Statistics: Occupational Outlook Handbook, Lawyers](${BLS_LAWYERS})
- [AAMC: Medical Student Education: Debt, Costs, and Loan Repayment Fact Card (October 2024, PDF)](${AAMC_DEBT_CARD})
- [ACGME: Well-Being and Work Hour Requirements](${ACGME_HOURS})
- [NALP: Employment for the Class of 2025, Selected Findings (August 2026, PDF)](${NALP_2025})
- [LSAC LawHub: Law school tuition trends](${LAWHUB_TUITION})
`;

export const DOCTOR_VS_LAWYER_ARTICLE: BlogArticle = {
  id: "blog-doctor-vs-lawyer",
  slug: DOCTOR_VS_LAWYER_BLOG_SLUG,
  title: "Doctor vs Lawyer Salary 2026: Who Makes More, Training Time and Debt",
  excerpt:
    "Doctors earn more: the BLS median is $275,930 for physicians vs $159,670 for lawyers (May 2025). Lawyers start sooner, after 7 years of school vs 11 to 17 for doctors.",
  content: CONTENT,
  category: "education",
  tags: [
    "doctor vs lawyer salary",
    "law vs medicine salary",
    "do doctors or lawyers make more",
    "medical school vs law school",
    "physician salary",
    "lawyer salary",
  ],
  metaTitle: "Doctor vs Lawyer Salary: Who Earns More?",
  metaDescription:
    "See who earns more: BLS median pay is $275,930 for doctors vs $159,670 for lawyers. Compare training years, school costs, debt and starting pay.",
  relatedComparisonSlugs: ["doctor-vs-lawyer", "doctorate-vs-phd", "ivy-league-vs-state-school"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
