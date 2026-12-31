import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Shared Hostinger sources and page shape for the Hostinger category pages (24 December 2026).
 * Every page is a no-winner compare with "who should pick which", list prices read on each
 * company's own site on 24 December 2026, and totals that are our arithmetic. A page checked again
 * later passes its own `updatedAt`.
 *
 * Hostinger list prices on that date (US, before tax):
 * - Hosting and AI Builder share the plans. Read again on 31 December 2026, during a sale with no end
 *   date shown. 48 months paid up front: Premium $1.99/mo ($95.52, renews $10.99/mo), Unlimited
 *   $2.99/mo ($143.52, renews $16.99/mo), Pro $6.99/mo ($335.52, renews $25.99/mo). 12 months:
 *   Unlimited $2.99/mo ($35.88), Pro $6.99/mo ($83.88). On 24 December each was $1 to $3 more.
 * - VPS, 24 months, read again on 31 December: KVM 1 $6.49 (renews $11.99), KVM 2 $8.79 ($14.99), KVM 4 $12.99 ($28.99),
 *   KVM 8 $25.99 ($49.99). n8n hosting, 24 months: VM 1 $4.99 ($9.99), VM 2 $6.79 ($12.99), VM 3 $9.99 ($15.99), VM 4 $11.99 ($18.99).
 * - .com: $0.01 first year on a 3-year term ($39.99 in total), renews $19.99/yr.
 * The affiliate link is not set here: src/lib/affiliate/programs.ts switches it on.
 */

export const HOSTINGER_PUBLISHED = "2026-12-24T00:00:00Z";

export const HOSTINGER_URLS = {
  hosting: "https://www.hostinger.com/web-hosting",
  pricing: "https://www.hostinger.com/pricing",
  ecommerce: "https://www.hostinger.com/ecommerce-website",
  aiBuilder: "https://www.hostinger.com/horizons/pricing",
  vps: "https://www.hostinger.com/vps-hosting",
  n8n: "https://www.hostinger.com/self-hosted-n8n",
  com: "https://www.hostinger.com/tld/com-domain",
  email: "https://www.hostinger.com/business-email",
  reach: "https://www.hostinger.com/email-marketing",
} as const;

interface Side {
  id: string;
  name: string;
  shortDesc: string;
  pros: string[];
  cons: string[];
  bestFor: string;
}

export interface HostingerPageInput {
  slug: string;
  title: string;
  a: Side;
  b: Side;
  shortAnswer: string;
  verdict: string;
  /** [id, label, group, value for a, value for b]. The first four are the key differences. */
  rows: [string, string, string, string, string][];
  takeaways: string[];
  costTable: string[];
  /** Markdown between the cost table and "Who should pick which". */
  body: string;
  picks: string[];
  closing?: string;
  faqs: { question: string; answer: string }[];
  related: { slug: string; title: string }[];
  sources: { name: string; url: string; description: string }[];
  keyFact: string;
  winnerReason: string;
  dataPoints: number;
  metaTitle: string;
  metaDescription: string;
  /** The day the prices were last read, when later than HOSTINGER_PUBLISHED. */
  updatedAt?: string;
}

export function buildHostingerPage(input: HostingerPageInput): EditorialComparison {
  const { a, b } = input;
  const side = (s: Side, position: number) => ({
    id: s.id,
    slug: s.id,
    name: s.name,
    shortDesc: s.shortDesc,
    imageUrl: null,
    entityType: "software",
    position,
    pros: s.pros,
    cons: s.cons,
    bestFor: s.bestFor,
  });
  const expertAnalysis = [
    input.shortAnswer,
    "Key takeaways",
    input.takeaways.map((t) => `- ${t}`).join("\n"),
    "## What each costs",
    input.costTable.join("\n"),
    input.body.trim(),
    "## Who should pick which",
    input.picks.map((p) => `- ${p}`).join("\n"),
    ...(input.closing ? [input.closing] : []),
  ].join("\n\n");

  const page = buildEditorialComparison({
    slug: input.slug,
    title: input.title,
    shortAnswer: input.shortAnswer,
    verdict: input.verdict,
    category: "software",
    publishedAt: HOSTINGER_PUBLISHED,
    updatedAt: input.updatedAt ?? HOSTINGER_PUBLISHED,
    entities: [side(a, 0), side(b, 1)],
    keyDifferences: input.rows.slice(0, 4).map(([, label, , entityAValue, entityBValue]) => ({
      label,
      entityAValue,
      entityBValue,
      winner: "tie",
    })),
    attributes: input.rows.map(([id, label, group, av, bv]) => textAttr(id, label, group, a.id, b.id, av, bv)),
    faqs: input.faqs,
    relatedComparisons: input.related.map((r) => ({ ...r, category: "software" })),
    expertAnalysis,
    quickAnswer: {
      tldr: input.shortAnswer,
      winnerName: null,
      winnerReason: input.winnerReason,
      keyFact: input.keyFact,
    },
    citationStats: {
      sourceCount: input.sources.length,
      dataPointCount: input.dataPoints,
      reviewsAnalyzed: null,
      preferencePercent: null,
      preferenceEntity: null,
      lastResearched: (input.updatedAt ?? HOSTINGER_PUBLISHED).slice(0, 10),
      sources: input.sources.map(({ name, url }) => ({ name, url })),
    },
    resources: input.sources.map(({ name, url, description }) => ({ type: "external", label: name, url, description })),
    metaTitle: input.metaTitle,
  });
  page.metadata.metaDescription = input.metaDescription;
  return page;
}
