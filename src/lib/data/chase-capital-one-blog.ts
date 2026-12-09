/**
 * YMYL rewrite of /blog/is-chase-owned-by-capital-one-the-relationship-explained.
 * The URL stays; the repo copy replaces the DB row.
 *
 * Checked on 8 December 2026 against:
 * - JPMorganChase 3Q26 earnings release (13 Oct 2026): $5.1T assets at 30 Sep 2026, 270 Park Avenue, New York;
 *   "J.P. Morgan and Chase brands".
 * - JPMorganChase 2025 Form 10-K (filed 13 Feb 2026): incorporated in Delaware in 1968; principal bank subsidiary
 *   JPMorgan Chase Bank, N.A.; branches in 48 states and D.C.; 5,083 branches at 31 Dec 2025.
 * - jpmorganchase.com About + Our History: Manhattan Company founded 1799; Chase Manhattan merged with J.P. Morgan & Co.
 *   in 2000; heritage firms incl. Bank One, Bear Stearns, Washington Mutual, First Republic (no dates on page);
 *   Consumer & Community Banking serves 80 million individuals, families and businesses.
 * - Capital One 3Q26 earnings release (SEC 8-K Ex. 99.1, 20 Oct 2026): $672.9B assets, $480.7B deposits at
 *   30 Sep 2026; headquartered in McLean, Virginia.
 * - Capital One 2025 Form 10-K (filed 19 Feb 2026): Delaware corporation established in 1994; Discover acquisition
 *   closed 18 May 2025 and Discover Bank merged into Capital One, N.A.; largest US credit card issuer by outstanding
 *   card loans at 31 Dec 2025; Richard D. Fairbank is Chair and CEO.
 * - Capital One newsroom press release (18 May 2025): "completed its acquisition of Discover Financial Services".
 * - capitalone.com/about: "more than 100 million customers".
 * - FDIC BankFind API (index of 4 Dec 2026): JPMorgan Chase Bank, N.A. (cert 628, main office Columbus OH, holding
 *   company JPMorgan Chase & Co, 5,205 domestic offices); Capital One, N.A. (cert 4297, McLean VA, holding company
 *   Capital One Financial Corp, 248 domestic offices); Discover Bank (cert 5649) inactive, merged into Capital One,
 *   N.A. on 18 May 2025.
 * - Federal Reserve Large Commercial Banks release (data as of 30 Jun 2026): JPMorgan Chase Bank N.A. rank 1,
 *   Capital One N.A. rank 7 by consolidated assets.
 *
 * Corrected vs the old post: JPMorgan assets ~$3.9T -> $5.1T; Capital One assets ~$480B -> $672.9B; Capital One
 * "10th-largest US bank" -> 7th-largest commercial bank (Fed list); Discover deal "pending" -> completed 18 May 2025;
 * Capital One "founded 1994" kept but sourced to the 10-K wording ("established in 1994").
 * Removed (no official source today, or stale and outside the ownership question): Signet/Nigel Morris spin-off
 * story, "top five issuers by purchase volume", phone/IVR confusion claim, the whole credit card and banking
 * comparison tables (card fees, multipliers, transfer partners, savings APYs, ATM and branch counts), the "Chase
 * wins / Capital One wins" verdicts, Bank One 2004 and WaMu 2008 dates (history page names the firms but gives no
 * dates), "over 80 million customers" for the whole firm (the page gives 80 million for the consumer segment only).
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const CHASE_CAPITAL_ONE_BLOG_SLUG = "is-chase-owned-by-capital-one-the-relationship-explained";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-06-25T05:48:03.857Z";
const UPDATED_AT = "2026-12-08T00:00:00Z";

const JPM_3Q26 =
  "https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/quarterly-earnings/2026/3rd-quarter/6c1f8114-1be4-4174-8292-f75bbb59bc21.pdf";
const JPM_10K = "https://www.sec.gov/Archives/edgar/data/19617/000162828026008131/jpm-20251231.htm";
const JPM_ABOUT = "https://www.jpmorganchase.com/about";
const JPM_HISTORY = "https://www.jpmorganchase.com/about/our-history";
const COF_3Q26 = "https://www.sec.gov/Archives/edgar/data/927628/000092762826000142/ex991q32026earningsrelease.htm";
const COF_10K = "https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm";
const COF_DISCOVER = "https://www.capitalone.com/about/newsroom/capital-one-completes-acquisition-of-discover/";
const COF_ABOUT = "https://www.capitalone.com/about/";
const FDIC_BANKFIND = "https://banks.data.fdic.gov/bankfind-suite/bankfind";
const FED_LBR = "https://www.federalreserve.gov/releases/lbr/current/default.htm";

export const CHASE_CAPITAL_ONE_FAQS = [
  {
    question: "Does Chase own Capital One?",
    answer:
      "No. Chase is part of JPMorgan Chase & Co. (NYSE: JPM), and Capital One is part of Capital One Financial Corporation (NYSE: COF). They are separate public companies, and neither owns any part of the other.",
  },
  {
    question: "Is Capital One part of Chase?",
    answer:
      "No. Capital One is an independent company headquartered in McLean, Virginia. Its bank, Capital One, N.A., is owned by Capital One Financial Corporation, not by JPMorgan Chase.",
  },
  {
    question: "Are Chase and Capital One affiliated?",
    answer:
      "No. They have no ownership ties, partnership or shared parent. Chase belongs to JPMorgan Chase & Co. and Capital One to Capital One Financial Corporation, and they compete for the same credit card and banking customers.",
  },
  {
    question: "What is Chase?",
    answer:
      "Chase is the consumer and commercial banking brand of JPMorgan Chase & Co., a financial services firm based in New York. The firm uses two brands: Chase and J.P. Morgan. Its main bank is JPMorgan Chase Bank, N.A.",
  },
  {
    question: "Who owns Discover now?",
    answer:
      "Capital One. Capital One completed its acquisition of Discover Financial Services on May 18, 2025, and Discover Bank merged into Capital One, N.A. the same day. The deal has no connection to Chase.",
  },
  {
    question: "Which is bigger, Chase or Capital One?",
    answer:
      "JPMorgan Chase is much bigger. It reported $5.1 trillion in assets at September 30, 2026, versus $672.9 billion for Capital One on the same date.",
  },
  {
    question: "Is J.P. Morgan the same company as Chase?",
    answer:
      "Yes. J.P. Morgan and Chase are both brands of JPMorgan Chase & Co. The firm formed in 2000 when Chase Manhattan merged with J.P. Morgan & Co.",
  },
];

const FAQ_SECTION = CHASE_CAPITAL_ONE_FAQS.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** No, Chase does not own Capital One, and Capital One does not own Chase. Chase is a brand of JPMorgan Chase & Co. (NYSE: JPM), based in New York, while Capital One belongs to Capital One Financial Corporation (NYSE: COF), based in McLean, Virginia. They are separate, publicly traded companies that compete for many of the same banking and credit card customers.

| | Chase | Capital One |
| --- | --- | --- |
| Parent company | JPMorgan Chase & Co. | Capital One Financial Corporation |
| Stock ticker | NYSE: JPM | NYSE: COF |
| Headquarters | 270 Park Avenue, New York, NY | McLean, Virginia |
| Roots | Manhattan Company, founded 1799; holding company incorporated 1968 | Holding company established 1994 |
| Main bank (FDIC) | JPMorgan Chase Bank, N.A. (FDIC cert 628) | Capital One, N.A. (FDIC cert 4297) |
| Total assets, Sept 30, 2026 | $5.1 trillion | $672.9 billion |
| Rank among US commercial banks by assets (Fed, June 30, 2026) | 1 | 7 |
| Owns Discover? | No | Yes, since May 18, 2025 |

*Table: who owns Chase and Capital One, with headquarters, size and FDIC details, from company filings, FDIC BankFind and the Federal Reserve, checked December 2026.*

*This page is general information, not financial advice. For account terms, rates and fees, check each bank's own website or ask the bank directly.*

## Does Chase own Capital One?

No. The two companies have different owners, different boards and different stock listings. JPMorgan Chase & Co.'s main bank is JPMorgan Chase Bank, N.A. Capital One Financial Corporation's main bank is Capital One, N.A. In the FDIC's BankFind database, each bank lists its own parent as the holding company, and neither parent appears on the other's record.

If you want a side-by-side of their accounts and cards, see [Capital One vs Chase](/compare/capital-one-vs-chase).

## What is Chase?

Chase is the consumer and commercial banking brand of JPMorgan Chase & Co. The firm describes itself as a leading financial services firm based in the United States with operations worldwide, serving customers "under the J.P. Morgan and Chase brands."

- **Chase** is the name on checking and savings accounts, credit cards, mortgages, auto loans and branches. The firm says its Consumer & Community Banking business serves 80 million individuals, families and businesses.
- **J.P. Morgan** is the name used for investment banking, asset and wealth management and services for large companies.

According to its 2025 annual report on Form 10-K, JPMorgan Chase Bank, N.A. has branches in 48 states and Washington, D.C., and the firm had 5,083 branches at the end of 2025. The bank's main office on file with the FDIC is in Columbus, Ohio, while the parent company's headquarters is in New York.

## Who owns Chase?

Chase is owned by JPMorgan Chase & Co., a public company owned by its shareholders and traded on the New York Stock Exchange under JPM. The firm traces its oldest predecessor to the Manhattan Company, founded in 1799. Today's company was formed in 2000, when Chase Manhattan merged with J.P. Morgan & Co. Bank One, Bear Stearns, Washington Mutual and First Republic are among the heritage firms the company lists in its history.

JPMorgan Chase also competes with Goldman Sachs in investment banking; see [Goldman Sachs vs JPMorgan](/compare/goldman-sachs-vs-jpmorgan).

## Who owns Capital One?

Capital One is owned by Capital One Financial Corporation, a public company traded on the New York Stock Exchange under COF. Its 10-K describes it as a Delaware corporation established in 1994 and headquartered in McLean, Virginia. Richard D. Fairbank is its Chair and Chief Executive Officer.

Capital One says it serves more than 100 million customers. Its 10-K says it was the largest credit card issuer in the US based on outstanding credit card loans at December 31, 2025.

## Did Capital One buy Discover?

Yes. Capital One completed its acquisition of Discover Financial Services on May 18, 2025. On that date Discover merged into Capital One and Discover Bank merged into Capital One, N.A., according to Capital One's 10-K and the FDIC's records. Capital One now owns the Discover card brand and the Discover network.

The deal made Capital One larger, but it did not create any link with Chase. For a side-by-side of the two brands, see [Capital One vs Discover](/compare/capital-one-vs-discover).

## Why do people think Chase and Capital One are related?

Both are among the biggest US banks, both are major credit card issuers, and both sell checking accounts, savings accounts and cards nationwide. Seeing their cards side by side in ads and comparison lists leads some people to assume one company owns the other. Corporate filings show they do not.

Some people also mix up Chase with other large banks. If that is what you are sorting out, see [Bank of America vs Chase](/compare/bank-of-america-vs-chase).

## Which is bigger, Chase or Capital One?

JPMorgan Chase is much larger. It reported $5.1 trillion in total assets at September 30, 2026, compared with $672.9 billion for Capital One on the same date. In the Federal Reserve's list of large commercial banks (data as of June 30, 2026), JPMorgan Chase Bank, N.A. ranked first by consolidated assets and Capital One, N.A. ranked seventh.

## Can I bank with both Chase and Capital One?

Yes. Because they are unrelated companies, you can hold accounts at both. Each bank sets its own account terms, and deposits at each are insured separately by the FDIC because they are different FDIC-insured banks. You can confirm any bank's FDIC status in the FDIC's BankFind tool.

Moving money between the two? See [Does Capital One have Zelle?](/blog/does-capital-one-have-zelle).

## Frequently asked questions

${FAQ_SECTION}

## Sources

- [JPMorganChase: Third-quarter 2026 earnings release (PDF, Oct 13, 2026)](${JPM_3Q26})
- [JPMorgan Chase & Co.: 2025 Form 10-K (SEC)](${JPM_10K})
- [JPMorganChase: About us](${JPM_ABOUT})
- [JPMorganChase: Our history](${JPM_HISTORY})
- [Capital One: Third-quarter 2026 earnings release (SEC Form 8-K, Ex. 99.1)](${COF_3Q26})
- [Capital One Financial Corporation: 2025 Form 10-K (SEC)](${COF_10K})
- [Capital One: Capital One completes acquisition of Discover (May 18, 2025)](${COF_DISCOVER})
- [Capital One: About us](${COF_ABOUT})
- [FDIC BankFind Suite](${FDIC_BANKFIND})
- [Federal Reserve: Large Commercial Banks](${FED_LBR})
`;

export const CHASE_CAPITAL_ONE_ARTICLE: BlogArticle = {
  id: "blog-chase-capital-one",
  slug: CHASE_CAPITAL_ONE_BLOG_SLUG,
  title: "Does Chase Own Capital One? No. Who Owns Each Bank",
  excerpt:
    "No. Chase belongs to JPMorgan Chase & Co. and Capital One to Capital One Financial Corporation: separate public companies. Owners, size and the Discover deal.",
  content: CONTENT,
  category: "business",
  tags: ["chase", "capital one", "jpmorgan chase", "discover", "bank ownership", "banking"],
  metaTitle: "Does Chase Own Capital One? Who Owns Each",
  metaDescription:
    "No, Chase and Capital One are separate public companies. See who owns each bank, how big they are, and who owns Discover now, from official filings.",
  relatedComparisonSlugs: ["capital-one-vs-chase", "capital-one-vs-discover", "bank-of-america-vs-chase", "goldman-sachs-vs-jpmorgan"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
