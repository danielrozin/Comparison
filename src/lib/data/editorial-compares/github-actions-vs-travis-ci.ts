import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * GitHub Actions vs Travis CI, refreshed 2 January 2027 (daily build; trend log Jan 2 pick 2).
 * The live page had no word of Travis CI's reported shutdown, a "78% adoption" figure with no
 * source, and counted GitHub's included minutes as fixed minutes.
 * Sources, read 2 January 2027:
 * - news.ycombinator.com/item?id=51150413 (Jan 1, 2027): a customer quotes a notice signed "The
 *   Travis CI team": "The Travis CI online platform will no longer be available after June 30,
 *   2027." NOT on travis-ci.com, its blog or docs (newest blog post June 2, 2025); changelog
 *   refused our reader. So the page calls it reported, and says Travis hasn't posted it itself.
 * - travis-ci.com/pricing: Usage Based $15 a month (35,000 Linux credits, 80 concurrent jobs),
 *   $13.75 a month yearly; Unlimited from $78 a month ($72 yearly); Server $34 a month.
 * - docs.travis-ci.com/user/billing-overview: Linux 10 credits a minute, Windows 20; "Free Trial
 *   Plans are currently unavailable"; OSS credits "may be granted".
 * - docs.github.com Actions billing: included compute as a dollar amount, Free $12, Pro $18,
 *   Team $18, Enterprise Cloud $300; Linux 2-core $0.006 a minute, Windows $0.010, macOS $0.062;
 *   standard runners free in public repositories; self-hosted runners free.
 * - github.com/pricing: Free 2,000, Team 3,000, Enterprise 50,000 CI/CD minutes a month.
 * - docs.github.com Actions limits: 20 concurrent jobs on Free, 5 of them macOS; 6 hours a job.
 * Own arithmetic: 35,000 credits / 10 = 3,500 Linux minutes; $12 / $0.006 = 2,000 minutes.
 * winnerName null.
 */

const PUBLISHED = "2026-06-23T15:16:43.231Z";
const UPDATED = "2027-01-02T00:00:00Z";

const GHA = "github-actions-repositories";
const TRAVIS = "travis-ci-configuration";

const SOURCES = [
  {
    name: "GitHub Docs: billing for GitHub Actions",
    url: "https://docs.github.com/en/billing/concepts/product-billing/github-actions",
    description: "Included usage by plan, per-minute runner prices, and what stays free.",
  },
  {
    name: "GitHub: pricing",
    url: "https://github.com/pricing",
    description: "CI/CD minutes included with the Free, Team and Enterprise plans.",
  },
  {
    name: "GitHub Docs: Actions limits",
    url: "https://docs.github.com/en/actions/reference/limits",
    description: "Concurrent jobs and job length on each plan.",
  },
  {
    name: "Travis CI: pricing",
    url: "https://www.travis-ci.com/pricing/",
    description: "Usage Based, Unlimited and Server plans, monthly and yearly.",
  },
  {
    name: "Travis CI Docs: billing overview",
    url: "https://docs.travis-ci.com/user/billing-overview/",
    description: "Credits per build minute, the paused free trial and open-source credits.",
  },
  {
    name: "Hacker News: Travis CI shutdown notice, as shared by a customer",
    url: "https://news.ycombinator.com/item?id=51150413",
    description: "A customer's copy of a notice that the online platform ends after June 30, 2027, January 1, 2027.",
  },
  {
    name: "GitHub: 2026 pricing changes for GitHub Actions",
    url: "https://github.com/resources/insights/2026-pricing-changes-for-github-actions",
    description: "Lower hosted runner prices from January 1, 2026, and the postponed charge for self-hosted runners.",
  },
];

const SHORT_ANSWER =
  "Pick GitHub Actions for new work: it's free on public repositories and includes 2,000 Linux minutes a month on GitHub's free plan. A Travis CI customer shared a notice on January 1, 2027 saying its online platform ends after June 30, 2027. Travis CI hasn't posted it on its own site, but if you run builds there, plan a move before summer.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- GitHub Actions is free on public repositories with standard runners. Private repositories get $12 of compute a month on GitHub Free, about 2,000 Linux minutes.
- Travis CI's cheapest plan is $15 a month for 35,000 credits, about 3,500 Linux minutes. Its free trial is paused.
- The reported Travis CI notice says service carries on as normal until June 30, 2027.
- GitHub Actions runs inside GitHub, so there's no separate account or service to connect.

## Is Travis CI shutting down?

On January 1, 2027, a Travis CI customer shared a notice signed "The Travis CI team" on Hacker News. It says the online platform "will no longer be available after June 30, 2027" and that service "continues as normal until then."

As of January 2, 2027, Travis CI's own site, blog and documentation don't mention it, and its pricing page still sells plans. The notice doesn't say what happens to Travis CI Enterprise, which runs on your own servers. Until Travis CI confirms it, treat the date as reported, but don't start new projects on the online platform.

## What each one costs

| | GitHub Actions | Travis CI |
| --- | --- | --- |
| Public repositories | Free on standard runners | Open-source credits may be granted |
| Free allowance, private | $12 of compute a month, about 2,000 Linux minutes | None; free trial paused |
| Cheapest paid option | Team plan, $4 a user, 3,000 minutes | Usage Based, $15 a month, about 3,500 Linux minutes |
| Unlimited builds | Pay per minute | Unlimited plan, from $78 a month |
| Linux minute | $0.006 | 10 credits |
| Windows minute | $0.010 | 20 credits |
| macOS minute | $0.062 | Not listed |

*Table: U.S. list prices, January 2, 2027. Travis CI's yearly billing lowers Usage Based to $13.75 and Unlimited to $72 a month.*

## Running your own machines

GitHub Actions doesn't charge for self-hosted runners, and they don't use up the included allowance. Travis CI sells a Server plan for your own servers or private cloud at $34 a month.

## Limits

GitHub Actions allows 20 jobs at once on the free plan, 5 of them on macOS, and up to 6 hours a job. Travis CI's Usage Based plan allows 80 jobs at once, and Unlimited from 1 to 300.

## Who should pick which

- **Pick GitHub Actions if** your code is on GitHub, whether you're starting a project or moving off Travis CI.
- **Stay on Travis CI for now if** your builds work and you need time: the notice says service continues until June 30, 2027.
- **Look at Travis CI Server if** you must keep builds on your own machines, and ask Travis CI what the notice means for it.

See also [GitHub Actions vs Jenkins](/compare/github-actions-vs-jenkins).`;

const BUILT = buildEditorialComparison({
  slug: "github-actions-vs-travis-ci",
  title: "GitHub Actions vs Travis CI",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "GitHub Actions is the better pick for new work: it's free on public repositories, built into GitHub, and includes about 2,000 Linux minutes a month on the free plan. Travis CI still works, but a notice a customer shared says the online platform ends after June 30, 2027, so plan a move.\n\nPrices as of January 2, 2027.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: GHA,
      slug: GHA,
      name: "GitHub Actions",
      shortDesc: "GitHub's built-in CI/CD: free on public repositories, with $12 of compute a month on GitHub Free.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: ["Free on public repositories", "Built into GitHub", "Self-hosted runners cost nothing"],
      cons: ["macOS minutes cost $0.062", "Only 5 macOS jobs at once on Free", "Usage past the allowance is billed per minute"],
      bestFor: "Any project hosted on GitHub",
    },
    {
      id: TRAVIS,
      slug: TRAVIS,
      name: "Travis CI",
      shortDesc: "Hosted CI service from $15 a month; a customer-shared notice says its online platform ends after June 30, 2027.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: ["80 jobs at once on the $15 plan", "Unlimited builds from $78 a month", "Server plan for your own machines"],
      cons: ["Reported end of the online platform after June 30, 2027", "Free trial paused", "Separate service to connect"],
      bestFor: "Teams with working builds who need time to move",
    },
  ],
  keyDifferences: [
    { label: "Public repositories", entityAValue: "Free on standard runners", entityBValue: "Open-source credits may be granted", winner: "a" },
    { label: "Free allowance, private", entityAValue: "About 2,000 Linux minutes", entityBValue: "None", winner: "a" },
    { label: "Cheapest paid plan", entityAValue: "$4 a user, Team", entityBValue: "$15 a month", winner: "tie" },
    { label: "Future", entityAValue: "Part of GitHub", entityBValue: "Reported to end after June 30, 2027", winner: "a" },
    { label: "Jobs at once", entityAValue: "20 on Free", entityBValue: "80 on Usage Based", winner: "b" },
  ],
  attributes: [
    textAttr("public", "Public repositories", "Price", GHA, TRAVIS, "Free on standard runners", "Open-source credits may be granted"),
    textAttr("free", "Free allowance, private", "Price", GHA, TRAVIS, "$12 a month, about 2,000 Linux minutes", "None, trial paused"),
    textAttr("paid", "Entry paid plan", "Price", GHA, TRAVIS, "Team, $4 a user, 3,000 minutes", "Usage Based, $15, about 3,500 Linux minutes"),
    textAttr("linux", "Linux minute", "Price", GHA, TRAVIS, "$0.006", "10 credits"),
    textAttr("selfhosted", "Your own machines", "Features", GHA, TRAVIS, "Self-hosted runners, free", "Server plan, $34 a month"),
    textAttr("jobs", "Jobs at once", "Limits", GHA, TRAVIS, "20 on Free, 5 macOS", "80 on Usage Based"),
    textAttr("future", "Status", "Status", GHA, TRAVIS, "Part of GitHub", "Online platform reported to end after June 30, 2027"),
  ],
  faqs: [
    {
      question: "Is Travis CI shutting down?",
      answer:
        "A notice a Travis CI customer shared on January 1, 2027 says the online platform will no longer be available after June 30, 2027. Travis CI's own site hadn't posted it as of January 2, 2027.",
    },
    {
      question: "Is GitHub Actions free?",
      answer:
        "Yes on public repositories with standard runners. For private repositories, GitHub Free includes $12 of compute a month, about 2,000 minutes on a standard Linux runner.",
    },
    {
      question: "How much does Travis CI cost?",
      answer:
        "Usage Based is $15 a month for 35,000 credits, or $13.75 a month billed yearly. Unlimited starts at $78 a month. A Linux build minute uses 10 credits.",
    },
    {
      question: "Does GitHub charge for self-hosted runners?",
      answer:
        "No. Self-hosted runners are free and don't use up the included allowance. GitHub planned a charge for 2026 and postponed it.",
    },
    {
      question: "How many jobs can GitHub Actions run at once?",
      answer: "20 on the free plan, up to 5 of them on macOS. Each job can run for up to 6 hours.",
    },
  ],
  relatedComparisons: [{ slug: "github-actions-vs-jenkins", title: "GitHub Actions vs Jenkins", category: "software" }],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "GitHub Actions for new work and a free allowance; Travis CI only while you plan a move.",
    keyFact: "GitHub Actions: free on public repositories, $12 of compute on Free. Travis CI: from $15 a month, end reported after June 30, 2027.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 28,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-02",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "GitHub Actions vs Travis CI (2027)",
});

BUILT.metadata.metaDescription =
  "Travis CI's online platform is reported to end after June 30, 2027. Compare GitHub Actions and Travis CI prices, free minutes, limits and when to move.";

export const GITHUB_ACTIONS_VS_TRAVIS_CI: EditorialComparison = BUILT;
