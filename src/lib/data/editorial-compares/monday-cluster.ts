import type { ComparisonEntityData, FAQData, KeyDifference } from "@/types";
import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Shared facts for the Monday.com comparisons (Asana, ClickUp, Jira, Linear,
 * Notion, Smartsheet, Trello) and for /alternatives/monday.
 *
 * Makers' own pages, read 27 December 2026 (stored copies dated 23 to 27 December
 * unless noted) and read again on 30 December, the day of publishing: no change.
 * - monday.com/pricing (copy of 27 October) and monday.com's cost guide (updated
 *   December 2026): Free 2 seats, 3 boards, 3 docs. Basic $9, Standard $12, Pro $19
 *   per seat a month billed yearly; yearly is 18% off monthly billing, whose prices
 *   are not listed. Paid plans start at 3 seats, then 5, 10, 15 and up. Automation
 *   and integration actions: none on Free or Basic, 250 each a month on Standard,
 *   25,000 each on Pro. Timeline, Gantt, calendar and guests from Standard; time
 *   tracking and private boards from Pro.
 * - monday.com/dev/pricing (copy of 26 October): monday dev is its own product,
 *   Basic $9, Standard $12, Pro $20, from 3 seats. Sprint management and GitHub sync
 *   from Standard.
 * - asana.com/pricing and the Personal plan help article: Personal free, 2 seats;
 *   Starter $10.99 yearly / $13.49 monthly; Advanced $24.99 / $30.49.
 * - clickup.com/pricing: Core $9 and Business $17 billed yearly (regular $12 and
 *   $25). Help Center: older workspaces are being moved to the new plans, price
 *   changes no earlier than January 2027.
 * - trello.com/pricing: Free up to 10 collaborators and 10 boards; Standard $5 / $6;
 *   Premium $10 / $12.50.
 * - notion.com/pricing: Plus $10, Business $20 per seat a month billed yearly; $12 and $24 monthly.
 * - atlassian.com Jira pricing: Free to 10 users; Standard $9.70, Premium $19.60 for 15 to 100 users billed monthly ($8.48, $15.56 at 300);
 *   annual saves up to 17%, and the rate moves with team size.
 * - linear.app/pricing: Free 250 issues and 2 teams; Basic $10, Business $16, yearly.
 * - smartsheet.com/pricing and seat types: Pro $9 / $12, 1 to 10 members; Business
 *   $19 / $24, from 3 members.
 *
 * Team costs are our arithmetic. No affiliate links. winnerName is null.
 */

export const MONDAY_CLUSTER_UPDATED = "2026-12-30T00:00:00Z";

export interface ClusterSource {
  name: string;
  url: string;
  description: string;
}

export const SOURCES = {
  monday: {
    name: "monday.com: Pricing",
    url: "https://monday.com/pricing",
    description: "Free for 2 seats; Basic $9, Standard $12, Pro $19 per seat a month billed yearly, with the features of each plan.",
  },
  mondayCost: {
    name: "monday.com: How much does monday.com cost?",
    url: "https://monday.com/blog/updates/how-much-does-monday-com-cost/",
    description: "Seats start at 3, then 5, 10 and 15; automation limits by plan; 18% off for yearly billing.",
  },
  mondayDev: {
    name: "monday dev: Pricing",
    url: "https://monday.com/dev/pricing",
    description: "monday dev Basic $9, Standard $12, Pro $20 per seat; sprint management and GitHub sync from Standard.",
  },
  asana: {
    name: "Asana: Pricing",
    url: "https://asana.com/pricing",
    description: "Personal free for 2 people; Starter $10.99 yearly or $13.49 monthly; Advanced $24.99 or $30.49.",
  },
  asanaPersonal: {
    name: "Asana Help: Personal plan features and limits",
    url: "https://help.asana.com/s/article/asana-personal-plan-details?language=en_US",
    description: "Personal has 2 seats; the older 10-seat version is being phased out.",
  },
  clickup: {
    name: "ClickUp: Pricing and plans",
    url: "https://clickup.com/pricing",
    description: "Free Forever; Core $9 and Business $17 per user a month billed yearly; limits by plan.",
  },
  clickupPricingIntro: {
    name: "ClickUp Help: Intro to pricing",
    url: "https://help.clickup.com/hc/en-us/articles/10129535087383-Intro-to-pricing",
    description: "Older workspaces are being moved to the new plans; price changes start no earlier than January 2027.",
  },
  trello: {
    name: "Trello: Pricing",
    url: "https://trello.com/pricing",
    description: "Free for 10 collaborators; Standard $5 yearly or $6 monthly; Premium $10 or $12.50.",
  },
  notion: {
    name: "Notion: Pricing",
    url: "https://www.notion.com/pricing",
    description: "Plus $10 and Business $20 per seat a month billed yearly; page history, file and AI limits by plan.",
  },
  jira: {
    name: "Atlassian: Jira pricing",
    url: "https://www.atlassian.com/software/jira/pricing",
    description: "Free for 10 users; Standard $9.70 and Premium $19.60 per user a month for teams of up to 100, billed monthly; $8.48 and $15.56 at 300 users.",
  },
  jiraPlans: {
    name: "Atlassian Support: Explore Jira Cloud plans",
    url: "https://support.atlassian.com/jira-cloud-administration/docs/explore-jira-cloud-plans/",
    description: "Users, storage and automation steps on each Jira plan.",
  },
  linear: {
    name: "Linear: Pricing",
    url: "https://linear.app/pricing",
    description: "Free for 250 issues and 2 teams; Basic $10 and Business $16 per user a month billed yearly.",
  },
  linearBilling: {
    name: "Linear Docs: Billing and plans",
    url: "https://linear.app/docs/billing-and-plans",
    description: "How the 250-issue limit and per-user billing work.",
  },
  smartsheet: {
    name: "Smartsheet: Pricing",
    url: "https://www.smartsheet.com/pricing",
    description: "Pro $9 yearly or $12 monthly for 1 to 10 members; Business $19 or $24 from 3 members.",
  },
  smartsheetSeats: {
    name: "Smartsheet Help: Seat types",
    url: "https://help.smartsheet.com/articles/520100-user-types",
    description: "Only Members are paid seats; Contributors are free, and Guests are free from Business.",
  },
} satisfies Record<string, ClusterSource>;

type EntityText = Pick<ComparisonEntityData, "shortDesc" | "pros" | "cons" | "bestFor">;

export interface MondayClusterPage {
  slug: string;
  /** In slug order. */
  a: { slug: string; name: string } & EntityText;
  b: { slug: string; name: string } & EntityText;
  shortAnswer: string;
  verdict: string;
  winnerReason: string;
  keyFact: string;
  /** Markdown that follows the short answer. */
  body: string;
  /** label, value A, value B */
  differences: [string, string, string][];
  /** group, label, value A, value B */
  rows: [string, string, string, string][];
  faqs: [question: string, answer: string][];
  related: [slug: string, title: string][];
  sources: ClusterSource[];
  metaTitle: string;
  metaDescription: string;
  publishedAt?: string;
}

const MONDAY = { slug: "monday-com", name: "Monday.com" };
export { MONDAY };

export function buildMondayClusterPage(page: MondayClusterPage): EditorialComparison {
  const entity = (e: MondayClusterPage["a"], position: number): ComparisonEntityData => ({
    id: e.slug,
    slug: e.slug,
    name: e.name,
    shortDesc: e.shortDesc,
    imageUrl: null,
    entityType: "software",
    position,
    pros: e.pros,
    cons: e.cons,
    bestFor: e.bestFor,
  });
  const keyDifferences: KeyDifference[] = page.differences.map(([label, entityAValue, entityBValue]) => ({
    label,
    entityAValue,
    entityBValue,
    winner: "tie",
  }));
  const faqs: FAQData[] = page.faqs.map(([question, answer]) => ({ question, answer }));

  const built = buildEditorialComparison({
    slug: page.slug,
    title: `${page.a.name} vs ${page.b.name}`,
    shortAnswer: page.shortAnswer,
    verdict: page.verdict,
    category: "software",
    publishedAt: page.publishedAt ?? MONDAY_CLUSTER_UPDATED,
    updatedAt: MONDAY_CLUSTER_UPDATED,
    entities: [entity(page.a, 0), entity(page.b, 1)],
    keyDifferences,
    attributes: page.rows.map(([group, label, left, right], i) =>
      textAttr(`${page.slug}-${i + 1}`, label, group, page.a.slug, page.b.slug, left, right),
    ),
    faqs,
    relatedComparisons: page.related.map(([slug, title]) => ({ slug, title, category: "software" })),
    expertAnalysis: `${page.shortAnswer}\n\n${page.body}`,
    quickAnswer: {
      tldr: page.shortAnswer,
      winnerName: null,
      winnerReason: page.winnerReason,
      keyFact: page.keyFact,
    },
    citationStats: {
      sourceCount: page.sources.length,
      dataPointCount: (page.rows.length + page.differences.length) * 2,
      reviewsAnalyzed: null,
      preferencePercent: null,
      preferenceEntity: null,
      lastResearched: MONDAY_CLUSTER_UPDATED.slice(0, 10),
      sources: page.sources.map(({ name, url }) => ({ name, url })),
    },
    resources: page.sources.map((s) => ({ type: "external", label: s.name, url: s.url, description: s.description })),
    metaTitle: page.metaTitle,
  });
  built.metadata.metaDescription = page.metaDescription;
  return built;
}
