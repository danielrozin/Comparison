import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  getComparisonBySlug,
  getTrendingComparisons,
  isComparisonDbConfigured,
  isComparisonDbReachable,
} from "@/lib/services/comparison-service";
import {
  ComparisonLookupError,
  isComparisonLookupError,
} from "@/lib/services/comparison-lookup-error";
import { getConsolidatedCompareSlug } from "@/lib/redirects/compare-redirects";
import {
  decideComparePage,
  blocksOnDemandBuild,
  relatedComparisonSlugs,
  type SlugRowState,
} from "@/lib/compare-slug-resolution";
import {
  HTML_SUFFIX_COMPARE_STATUS,
  resolveHtmlSuffixCompareRedirect,
} from "@/lib/redirects/html-suffix-compare";
import { resolveUsChinaGdpRedirect } from "@/lib/redirects/us-china-gdp-cluster";
import { videoObjectSchema, selfHostedVideoObjectSchema, type ComparisonVoteData } from "@/lib/seo/schema";
import { assembleCompareJsonLd } from "@/lib/seo/compare-jsonld";
import { toLivePage } from "@/lib/comparison/live-page";
import { resolveEntityPageStatuses } from "@/lib/seo/entity-page-indexable";
import { getPrisma } from "@/lib/db/prisma";
import { provisionalPageNeedsRegeneration } from "@/lib/generation/comparison-content";
import { SITE_URL } from "@/lib/utils/constants";
import { isHumanReviewedSlug } from "@/lib/editorial/human-reviewed";
import { categoryPagePath } from "@/lib/seo/category-page-path";
import { buildPageTitle, clampDescription } from "@/lib/seo/metadata";
import { ComparisonHero } from "@/components/comparison/ComparisonHero";
import { KeyDifferencesBlock } from "@/components/comparison/KeyDifferences";
import { ProsConsBlock } from "@/components/comparison/ProsCons";
import { FAQBlock } from "@/components/comparison/FAQ";
import { RelatedComparisons } from "@/components/comparison/RelatedComparisons";
import { CompareNextStepCTA } from "@/components/comparison/CompareNextStepCTA";
import { CompareUnderVerdictNextStep } from "@/components/comparison/CompareUnderVerdictNextStep";
import { CompareNextCards, CompareNextRow } from "@/components/comparison/CompareNextCards";
import { VerdictFeedbackWidget } from "@/components/comparison/VerdictFeedbackWidget";
import { buildCompareNextChips, type CompareNextChip } from "@/lib/data/build-compare-next-chips";
import { buildUnderVerdictChips } from "@/lib/data/build-under-verdict-chips";
import { ProUpsellCard } from "@/components/monetization/ProUpsellCard";
import { SoftPricingLine } from "@/components/monetization/SoftPricingLine";
import { RelatedBlogPosts } from "@/components/comparison/RelatedBlogPosts";
import { DeferUntilVisible } from "@/components/comparison/DeferUntilVisible";
import { InternalLinks } from "@/components/comparison/InternalLinks";
import { ResourcesSection } from "@/components/comparison/ResourcesSection";
import { FactCheckSources } from "@/components/comparison/FactCheckSources";
import { getFactCheck } from "@/lib/data/fact-check-log";
import { PartnerReviews } from "@/components/comparison/PartnerReviews";
import { generateResources } from "@/lib/services/resources";
import { getPartnerReviews } from "@/lib/data/partner-reviews";
import { enrichEntitiesWithAffiliateLinks } from "@/lib/services/affiliate";
import { applyAffiliateCompareRule, classifyAffiliateCompare } from "@/lib/affiliate/buyable-compare";
import { enrichEntitiesWithImages, isBlockedAutoImage } from "@/lib/services/image-service";
import {
  parseComparisonSlug,
  sortComparisonSlug,
  isDegenerateComparisonSlug,
  isCleanSlug,
  cleanComparisonSlug,
} from "@/lib/utils/slugify";
import { Breadcrumbs } from "@/components/comparison/Breadcrumbs";
import { AuthorByline } from "@/components/comparison/AuthorByline";
import { CompareRedditFooterLink } from "@/components/community/CompareRedditFooterLink";
import { ExpertAnalysis } from "@/components/comparison/ExpertAnalysis";
import { ImplementationNote } from "@/components/comparison/ImplementationNote";
import { OwnProductNote } from "@/components/comparison/OwnProductNote";
import { VerdictCard } from "@/components/comparison/VerdictCard";
import { VerdictPickButton } from "@/components/comparison/VerdictPickButton";
import { VpnDealBox } from "@/components/comparison/VpnDealBox";
import { FocusedCompareSlot } from "@/components/comparison/FocusedCompareSlot";
import { CompareChangeAlert } from "@/components/comparison/CompareChangeAlert";
import { KeyDifferencesSummary } from "@/components/comparison/KeyDifferencesSummary";
import { ShortAnswerBlock } from "@/components/comparison/ShortAnswerBlock";
import { KeyTakeaways } from "@/components/comparison/KeyTakeaways";
import { getUxReview } from "@/lib/data/ux-reviews";
import type { UxReview } from "@/lib/data/ux-reviews/types";
import { SmartReviewLinks, type SmartReviewEntry } from "@/components/comparison/SmartReviewLinks";
import { getEntityAggregation } from "@/lib/services/review-service";
import { QuickAnswerTLDR } from "@/components/comparison/QuickAnswerTLDR";
import { CitationStatsBar } from "@/components/comparison/CitationStatsBar";
import { DataFactsTable } from "@/components/comparison/DataFactsTable";
import { getVideoMetadata } from "@/lib/services/video-service";
import { selfHostedVideoExists, selfHostedVideoUploadDate } from "@/lib/services/self-hosted-video";
import type { ComparisonResource, RelatedComparison } from "@/types";
import { isThinCompareNoindex } from "@/lib/seo/thin-compare-noindex";

// DAN-432 Phase C: /compare/[slug] served by the Pages Router.
//
// WHY: under App Router every crawlable byte was serialized twice — once as the
// SSR DOM and again into the inline RSC flight (`self.__next_f.push(...)`,
// ~103 KB). Phase A's inert HTML islands collapsed each section's flight
// *encoding* but the HTML strings still appeared in both the DOM and the flight,
// so the duplication remained. Pages Router renders the SSR DOM once and ships a
// single compact `__NEXT_DATA__` props blob for hydration — no streamed RSC, no
// second copy of the rendered tree.
//
// The rendered DOM is intentionally kept identical to the verified App Router
// output: the former island sections are now plain SSR'd components (same markup,
// they were never interactive), below-fold heavy sections stay SSR'd via
// `dynamic()` (default ssr:true), and the interactive/analytics widgets stay out
// of SSR via the shared `ComparisonClientWidgets` shim (ssr:false). Multi-entity
// (3+) pages keep the same MultiEntityLayout main shipped under App Router.

// Below-fold heavy sections — code-split but kept in SSR DOM (crawlable).
const ComparisonTable = dynamic(
  () => import("@/components/comparison/ComparisonTable").then((m) => ({ default: m.ComparisonTable })),
  { loading: () => <div className="max-w-5xl mx-auto px-4 py-8 animate-pulse"><div className="h-64 bg-surface-alt rounded-xl" /></div> }
);
const MultiComparisonTable = dynamic(
  () => import("@/components/comparison/MultiComparisonTable").then((m) => ({ default: m.MultiComparisonTable })),
  { loading: () => <div className="max-w-6xl mx-auto px-4 py-8 animate-pulse"><div className="h-64 bg-surface-alt rounded-xl" /></div> }
);
// DAN-1642: recharts is the single largest client chunk (~115 KB, ~90 KB unused)
// and its hydration dominated main-thread script evaluation on this route
// (framework chunk ~8s scripting on throttled mobile → TBT 2.5s, TTI 10s, LCP
// 4.1s). Charts are a purely visual restatement of the numeric data already
// crawlable in ComparisonTable/DataFactsTable, so they carry no SEO weight.
// Load client-only (ssr:false) and gate behind DeferUntilVisible so recharts
// downloads + mounts only when the section nears the viewport — off the initial
// hydration / LCP path entirely.
const ComparisonCharts = dynamic(
  () => import("@/components/comparison/ComparisonCharts").then((m) => ({ default: m.ComparisonCharts })),
  { ssr: false, loading: () => <div className="max-w-5xl mx-auto px-4 py-8 animate-pulse"><div className="h-48 bg-surface-alt rounded-xl" /></div> }
);
// DAN-1645: the video player is a purely interactive client widget — its SSR
// output is just an empty aspect-video placeholder (the crawlable VideoObject is
// emitted separately in JSON-LD), so it carries no SEO weight. Load client-only
// (ssr:false) and gate behind DeferUntilVisible so its chunk downloads + mounts
// only near the viewport, off the initial hydration / LCP path (recharts pattern).
// Server-rendered on purpose. With `ssr: false` plus `loading: () => null`,
// any failure to resolve this chunk is completely silent — no error, no
// fallback, just an empty wrapper — and the player was missing from every
// comparison page with no trace in the console. SSR also puts the video
// section in the HTML, so crawlers see it rather than only the JSON-LD.
const ComparisonVideoPlayer = dynamic(
  () => import("@/components/comparison/ComparisonVideoPlayer").then((m) => ({ default: m.ComparisonVideoPlayer })),
);
// Few pages show this one, so its code loads only where it does. Still in the HTML.
const UxReviewSection = dynamic(
  () => import("@/components/comparison/UxReviewSection").then((m) => ({ default: m.UxReviewSection })),
);
const RelatedComparisonsSidebar = dynamic(
  () => import("@/components/comparison/RelatedComparisonsSidebar").then((m) => ({ default: m.RelatedComparisonsSidebar })),
  { loading: () => null }
);

const ReadingProgressBar = dynamic(
  () => import("@/components/blog/ReadingProgressBar").then((m) => ({ default: m.ReadingProgressBar })),
  { ssr: false, loading: () => null }
);

// Interactive/tracking widgets — kept out of SSR HTML (ssr:false shim, shared
// verbatim with the former App Router route).
import {
  TrackRecentView,
  EmbedButton,
  ComparisonPoll,
  CommentSection,
  VersionHistory,
  StickyAffiliateCTA,
  ConversionFunnelTracker,
  InterceptSurvey,
  ShareBar,
  LikeButton,
  BackToResults,
  TableOfContents,
  StickyCompareBar,
  QuickSectionNav,
} from "@/components/comparison/ComparisonClientWidgets";
import { TEMPLATE_CONTENT_YEAR } from "@/lib/seo/content-dates";

type Comparison = NonNullable<Awaited<ReturnType<typeof getComparisonBySlug>>>;

/** Curated editorial sources first, then the generated Wikipedia/blog cards. */
function withCuratedResources(comparison: Comparison): ComparisonResource[] {
  const generated = generateResources(comparison.slug, comparison.entities);
  const curated = comparison.resources ?? [];
  if (curated.length === 0) return generated;
  const seen = new Set(generated.map((item) => item.url));
  return [...curated.filter((item) => item.url && !seen.has(item.url)), ...generated];
}

interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  /** False for provisional (visitor-requested, not yet promoted) pages. */
  indexable: boolean;
  /** Listed in THIN_COMPARE_NOINDEX_SLUGS: noindex, but links are still followed. */
  thinNoindex?: boolean;
  ogImage: string;
  ogType: "article" | "website";
  publishedTime?: string;
  modifiedTime?: string;
  // article:* OG tags — entity names + category for social graph AEO signals
  articleSection?: string;
  /** Real /category path for rel=up. Absent when the DB category has no page. */
  categoryUpHref?: string;
  articleTags?: string[];
  // twitter:label/data — structured stat labels shown in Twitter/X link preview cards
  twitterLabel1?: string;
  twitterData1?: string;
  twitterLabel2?: string;
  twitterData2?: string;
  // og:see_also — related comparison URLs for AI crawler graph traversal
  seeAlsoUrls?: string[];
  /** True only when the slug is on HUMAN_REVIEWED_SLUGS. */
  humanReviewed: boolean;
}

type Props = {
  kind: "comparison";
  slug: string;
  comparison: Comparison;
  sidebarComparisons: RelatedComparison[];
  /** ROO-29: live next-step chips (related + cluster, DAN-2581 filtered). */
  nextStepChips: CompareNextChip[];
  /** ROO-264: entity-matched picks for the row under the verdict. */
  underVerdictChips: CompareNextChip[];
  smartReviews: SmartReviewEntry[];
  /** Software pages listed in ux-reviews/pairs.ts; null everywhere else. */
  uxReview: UxReview | null;
  videoMeta: ReturnType<typeof getVideoMetadata>;
  hasSelfHostedVideo: boolean;
  jsonLd: string;
  claimReviewJsonLd: string | null;
  meta: PageMeta;
};

// Hand-written CTR rewrites for high-volume defective pages (DAN-1144 Bug 4).
// These slugs had weak/auto-generated titles (and sometimes descriptions); the
// copy here is pre-optimized. Still piped through buildPageTitle/clampDescription
// so the single-brand and length invariants hold (buildPageTitle is a no-op on
// the already-clean brand suffix). `description` is optional — omit it to keep an
// already-good stored metaDescription and only swap the weak <title> (DAN-1281).
const META_OVERRIDES: Record<string, { title: string; description?: string }> = {
  "figma-vs-canva": {
    title: "Figma vs Canva 2026: Which Design Tool Wins? | A Versus B",
    description:
      "Figma vs Canva compared: design power vs ease of use, pricing, templates and collaboration. See which design tool fits your team in 2026.",
  },
  "slack-vs-teams": {
    title: "Slack vs Teams 2026: Features, Price & Verdict | A Versus B",
    description:
      "Slack vs Microsoft Teams compared: messaging, video, integrations and pricing. See which team chat app wins for your workflow in 2026.",
  },
  // DAN-1281: title-only CTR swaps (year + verdict hook). Descriptions audited as
  // already good — left untouched. The legacy `iphone-15-vs-16` override was
  // removed: that slug now 308s at the edge to the canonical iphone-15-vs-iphone-16
  // (compare-redirects.ts), so this page never renders.
  "ansible-vs-chef": {
    title: "Ansible vs Chef 2026: Which Config Tool Wins? | A Versus B",
  },
  "cold-war-vs-world-war-ii": {
    title: "Cold War vs WWII: Causes, Deaths & Impact | A Versus B",
  },
  "figma-vs-invision": {
    title: "Figma vs InVision: InVision Closed, What to Use Now | A Versus B",
  },
  "metlife-vs-state-farm": {
    title: "MetLife vs State Farm 2026: Which Insurer Wins? | A Versus B",
  },
  "miro-vs-mural": {
    title: "Miro vs Mural 2026: Pricing, AI & Features | A Versus B",
  },
  // Nov 2026 GSC audit: pages ranking 4–20 with truncated or weak titles.
  "disney-plus-vs-paramount-plus": {
    title: "Disney Plus vs Paramount Plus: Worth It in 2026?",
    description:
      "Can't pick between Disney+ and Paramount+? Compare price tiers, live sports, kids content and originals side by side. See our verdict now.",
  },
  "nfl-vs-nba-viewership": {
    title: "NFL vs NBA Viewership: Who Draws More in 2026?",
    description:
      "NFL vs NBA viewership: Super Bowl vs Finals audiences, regular-season TV ratings and global reach compared with data. See the numbers.",
  },
  "nfl-vs-nba-revenue": {
    // Dec 24, 2026: was "$18.6B vs $10.3B" (2023 figures); page now cites 2025 and 2025-26.
    title: "NFL vs NBA Revenue: $23.5B vs $13.7B Explained",
    description:
      "Which league makes more money? NFL vs NBA revenue, TV deals, salary caps and team values compared side by side. See the full breakdown.",
  },
  "netflix-vs-youtube-premium": {
    title: "YouTube Premium vs Netflix: Which to Keep?",
    description:
      "Paying for both? Compare Netflix and YouTube Premium on price, ad-free viewing, downloads and music. See which one is worth keeping.",
  },
  "youtube-music-vs-soundcloud": {
    title: "YouTube Music vs SoundCloud: Which Is Better?",
    description:
      "YouTube Music vs SoundCloud: catalog size, free tier, price and indie-artist support compared side by side. See which app fits how you listen.",
  },
  "entertainment-style-netflix-shines-with-a-wide-variety-vs-youtube-tv-comparison-2026": {
    title: "Netflix vs YouTube TV: On-Demand or Live TV?",
    description:
      "Netflix or YouTube TV? Compare price, live channels, sports and on-demand library to see if you need one, the other, or both. Get the verdict.",
  },
  "paramount-vs-peacock": {
    title: "Peacock vs Paramount Plus: Sports & Price 2026",
    description:
      "Peacock or Paramount+? Compare NFL and live sports, originals, price tiers and ads side by side. See which streamer is worth it for you.",
  },
  "mike-tyson-vs-muhammad-ali": {
    title: "Mike Tyson vs Muhammad Ali: Records Compared",
    description:
      "Tyson vs Ali head to head: career records, KO rates, title reigns and opponents compared with stats. See who was the greater heavyweight.",
  },
  "ufc-vs-boxing": {
    title: "UFC vs Boxing: Viewership & Popularity 2026",
    description:
      "Is UFC more popular than boxing? Compare viewership, PPV buys, fighter pay and revenue with data. See which sport is winning in 2026.",
  },
  // Nov 30 2026 GSC audit: top impression pages with no hand-written title yet.
  "youtube-music-vs-amazon-music": {
    title: "Amazon Music vs YouTube Music: Price, Lossless & Verdict",
    description:
      "Amazon Music Unlimited or YouTube Music Premium? Both cost about $11.99 a month, but only Amazon streams lossless. Compare sound, video and Alexa support.",
  },
  "steam-vs-ea-app": {
    title: "Steam vs EA App (and EA Play): Which Should You Use?",
    description:
      "Steam or the EA app? Compare library size, refund rules and launch issues, plus whether EA Play on Steam ($5.99/month) is worth it. See the verdict.",
  },
  "playstation-plus-vs-steam": {
    title: "Steam vs PlayStation Plus: Price, Library & Exclusives",
    description:
      "Steam is free, with free online play and 150,000+ games. PlayStation Plus Essential costs $10.99 a month or $79.99 a year. Compare price, library, exclusives.",
  },
  "ps5-pro-vs-xbox-series-x": {
    title: "PS5 Pro vs Xbox Series X: Specs, Power & Price Compared (2026)",
    description:
      "PS5 Pro or Xbox Series X? Compare GPU power (16.7 vs 12 TFLOPS), 2026 US prices ($899.99 vs $799.99), disc drives, exclusives and Game Pass.",
  },
  "ps6-vs-xbox-series-x": {
    title: "PS6 vs Xbox Series X: Is the PS6 Out Yet?",
    description:
      "Is the PS6 out? Sony has not released or confirmed PS6 specs. See what the 12-TFLOPS Xbox Series X offers today and whether to wait.",
  },
  "bloomberg-vs-the-wall-street-journal": {
    title: "Bloomberg vs WSJ: Which Is Worth Paying For?",
    description:
      "Bloomberg or the Wall Street Journal? Compare price, market coverage, career reporting and apps side by side. Pick the right subscription.",
  },
  // Dec 7 2026 GSC audit (US mobile): exact-match queries at position 8–16 with 0 clicks.
  "geico-vs-state-farm": {
    title: "GEICO vs State Farm 2026: Which Car Insurer Fits You?",
    description:
      "GEICO sells direct online and by phone; State Farm sells through local agents and is owned by policyholders. See who each suits and how to compare quotes.",
  },
  "macy-s-vs-nordstrom": {
    title: "Macy's vs Nordstrom: Which Is Cheaper in 2026?",
    description:
      "Macy's is the mid-priced department store; Nordstrom is the upscale one known for service. Compare prices, brands and shopping experience side by side.",
  },
  "doordash-vs-uber-eats": {
    title: "Uber Eats vs DoorDash 2026: Which Is Better?",
    description:
      "Uber Eats or DoorDash? Compare restaurant selection, delivery fees, memberships and speed side by side. See which app to order from where you live.",
  },
  // Dec 11 2026 Semrush (US): "norton vs mcafee" ~2,300/mo at position 9–11 and
  // "hulu live vs youtube tv" ~4,800/mo at 16. The stored Norton/McAfee meta
  // description still quoted the retired 99.7% vs 98.5% detection figures; this
  // one uses only AV-TEST's September and October 2026 result, read Dec 31 2026.
  // The YouTube TV/Hulu prices match the repo page, sourced 25 December 2026.
  "mcafee-vs-norton": {
    title: "Norton vs McAfee 2026: Which Antivirus Is Better?",
    description:
      "Norton and McAfee both scored 18/18 at AV-TEST in September and October 2026. Compare renewal prices, devices, VPN and identity cover side by side.",
  },
  "youtube-tv-vs-hulu-live": {
    title: "Hulu Live TV vs YouTube TV 2026: Which Is Worth It?",
    description:
      "YouTube TV is $89.99 a month and Hulu + Live TV is $99.99 with Disney+, Hulu and ESPN Select. Compare channels, DVR, screens and the January 2027 price rise.",
  },
};

async function getComparisonVotes(comparisonId: string): Promise<ComparisonVoteData | null> {
  try {
    const prisma = getPrisma();
    if (!prisma) return null;

    const results = await prisma.comparisonVote.groupBy({
      by: ["entityChoice"],
      where: { comparisonId },
      _count: { entityChoice: true },
    });

    const votes: Record<string, number> = {};
    let total = 0;
    for (const r of results) {
      votes[r.entityChoice] = r._count.entityChoice;
      total += r._count.entityChoice;
    }

    return { votes, total };
  } catch {
    return null;
  }
}

/**
 * DAN-2065 — the published set is the ONLY thing `/compare/*` may render.
 *
 * A comparison renders iff it has a DB row with `status: "published"` or
 * `status: "provisional"` and at least two entities. Only `published` is in
 * the sitemap. Provisional pages are live for everyone but noindex.
 *
 * Everything else — unknown slugs, drafts, review, archived, and empty/corrupt
 * rows — 404s. getStaticProps never calls the generator. A missing two-entity
 * URL 404s into the on-demand shell, and only that shell's client JavaScript
 * may ask to build the page. Crawlers that do not run that script do not
 * generate anything.
 *
 * The mock fixtures are the one wrinkle. `getComparisonBySlug` falls back to them
 * whenever Prisma misses OR throws, and they carry no `status` — so they are held
 * to the published gate too, which also closes a second, quieter leak: ~30 fixture
 * slugs (f-35-vs-su-57, medicaid-vs-medicare, …) are archived or absent from the
 * DB entirely, yet were serving 200s outside the catalog. They stay renderable
 * only where no database is configured at all (local dev, DB-less CI), because
 * there they *are* the dataset.
 */
function isRenderableComparison(c: Comparison | null): c is Comparison {
  if (!c || (c.entities?.length ?? 0) < 2) return false;
  if (!isComparisonDbConfigured()) return true;
  // Old visitor rows have no saved table. Treat them as missing so the
  // on-demand shell builds them again with the current save path.
  if (provisionalPageNeedsRegeneration(c.metadata)) return false;
  const status = c.metadata?.status;
  return status === "published" || status === "provisional";
}

/**
 * ROO-271: a page an alias may 301 to — renderable AND indexable. A
 * provisional page renders for whoever lands on it but is noindex, so it is
 * never a redirect destination (and it is not in the sitemap).
 */
function isIndexableComparison(c: Comparison | null): c is Comparison {
  if (!isRenderableComparison(c)) return false;
  if (!isComparisonDbConfigured()) return true;
  return c.metadata?.status === "published";
}

function rowState(row: Comparison | null): SlugRowState {
  if (isIndexableComparison(row)) return "live";
  if (isRenderableComparison(row)) return "noindex";
  // The renderable check is a type predicate, so a hidden row is not `Comparison`
  // in the false branch. Read the status off the original value.
  const metadata = (row as { metadata?: { status?: string; isAutoGenerated?: boolean } } | null)?.metadata;
  if (blocksOnDemandBuild(metadata)) return "hidden";
  return "missing";
}

// A 404 is still revalidated: a slug that is later published through the
// pipeline heals into a 200 on the next revalidation without a redeploy.
const NOT_FOUND_REVALIDATE_SECONDS = 3600;
// Alias 301s are re-checked hourly so an alias stops pointing at a survivor
// that is later archived or demoted, and starts once a survivor is published.
const ALIAS_REDIRECT_REVALIDATE_SECONDS = 3600;

/**
 * DAN-2065: prerender nothing at build time.
 *
 * This previously prerendered `getAllMockSlugs()` — baking the dev fixtures into
 * prod as static 200s regardless of whether they were published, and coupling the
 * build to the DB (a fixture slug whose canonical ordering lives in the DB tried
 * to return a redirect during prerendering, which Next rejects outright). With an
 * empty path list every `/compare/*` URL resolves through getStaticProps against
 * the real database and is then cached by ISR, so the published set is the single
 * source of truth for what renders — including at build time.
 */
export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: "blocking",
  };
};

/**
 * Seconds -> ISO 8601 duration for schema.org. Returns undefined when the
 * length is unknown, so the schema helper's default applies rather than a
 * fabricated figure.
 */
function isoDuration(seconds?: number | null): string | undefined {
  if (!seconds || !Number.isFinite(seconds) || seconds <= 0) return undefined;
  const total = Math.round(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `PT${m ? `${m}M` : ""}${s ? `${s}S` : m ? "" : "0S"}`;
}

/**
 * ROO-263 — the only lookup getStaticProps may base a 404 on.
 *
 * Returns the row (or null when the database answered and has no such slug).
 * Any lookup failure throws: `getComparisonBySlug` in strict mode retries with
 * backoff and serves the last good copy first; whatever still escapes (or a
 * mocked/legacy implementation that throws) is rethrown as a
 * ComparisonLookupError. Never swallowed into `null`.
 */
async function lookupForPage(slug: string): Promise<Comparison | null> {
  try {
    return ((await getComparisonBySlug(slug, { throwOnError: true })) ?? null) as Comparison | null;
  } catch (e) {
    if (isComparisonLookupError(e)) throw e;
    throw new ComparisonLookupError(slug, e);
  }
}

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = String(params?.slug || "");

  // ROO-25: single-segment HTML suffix (`neymar-vs-mbappe:A<b>Neymar`).
  // Paths whose tail contains a raw `/` (`</b`) never reach this route;
  // middleware 301s those. Same helper, so the destination cannot drift.
  const htmlSuffixCanonical = resolveHtmlSuffixCompareRedirect(slug);
  if (htmlSuffixCanonical) {
    return {
      redirect: {
        destination: `/compare/${htmlSuffixCanonical}`,
        statusCode: HTML_SUFFIX_COMPARE_STATUS,
      },
    };
  }

  // Consolidation map + ROO-24 explicit GDP aliases. These used to 301 at the
  // edge (next.config redirects()) unconditionally, so an alias kept pointing
  // at its survivor after that survivor was archived (hulu-vs-netflix →
  // netflix-vs-hulu, a 404) or demoted to a noindex provisional page
  // (gitlab-vs-bitbucket). ROO-271: they resolve here instead, and 301 only
  // when the survivor is a live, indexable page. Otherwise the alias falls
  // through to the normal flow below (its own row, or the missing/build path).
  const consolidated = getConsolidatedCompareSlug(slug);
  if (consolidated) {
    const target = await lookupForPage(consolidated);
    if (isIndexableComparison(target)) {
      return {
        redirect: { destination: `/compare/${consolidated}`, statusCode: 301 },
        revalidate: ALIAS_REDIRECT_REVALIDATE_SECONDS,
      };
    }
  }

  // Validate slug format — must be "entity-a-vs-entity-b" (or N-way: "a-vs-b-vs-c-...")
  const slugParts = parseComparisonSlug(slug);
  if (!slugParts || slugParts.entities.length < 2) {
    return { notFound: true };
  }

  // A self-comparison (e.g. `grubhub-vs-grubhub`) is a thin/duplicate-content
  // dead-end — comparing an entity against itself yields no useful page and
  // wastes crawl budget. 404 it so it leaves the index; it is also excluded
  // from the sitemap (DAN: self-comparison crawl-quality guard).
  if (isDegenerateComparisonSlug(slug)) {
    return { notFound: true };
  }

  // DB corruption guard: slugs with non-alphanumeric/hyphen characters (e.g.
  // trailing `)` or `-keyword-suffix`) are artifacts of a slug generation bug.
  // Redirect permanently to the clean version so Google consolidates authority
  // on the real canonical instead of indexing 2000+ garbage duplicate URLs.
  if (!isCleanSlug(slug)) {
    const cleaned = cleanComparisonSlug(slug);
    if (cleaned && cleaned !== slug && cleaned.includes("-vs-")) {
      // DAN-2518: explicit 301, not `permanent: true` (which Next serves as 308).
      // Matches the edge map in compare-redirects.ts so a slug never changes
      // status code depending on which layer catches it.
      return { redirect: { destination: `/compare/${cleaned}`, statusCode: 301 } };
    }
    return { notFound: true };
  }


  // ROO-263: a lookup that FAILED (pool exhaustion, timeout, dropped
  // connection) is not a lookup that found nothing. `lookupForPage` retries,
  // falls back to the last good render, and otherwise throws — so Next serves
  // the stale ISR page (revalidation) or a 5xx (first render), never a noindex
  // 404 that ISR would then cache for NOT_FOUND_REVALIDATE_SECONDS.
  const comparison = await lookupForPage(slug);

  // Unknown slugs, drafts, review, archived (DAN-1886), and empty/corrupt
  // rows are not rendered here. The empty/corrupt case matters independently:
  // the SSR layout assumes entityA/entityB exist and throws a hard 500 on a
  // record with <2 entities (DAN-1201/DAN-1262).
  //
  // A live row renders at the slug that was requested. Canonicalizing before
  // this lookup 301'd published pages such as marvel-vs-dc onto a URL with no
  // row, and the reverse-order branch sent that URL back — a loop.
  if (!isRenderableComparison(comparison)) {
    // Never bake a 404 over a live page just because the DB blinked. An empty
    // lookup during an outage is indistinguishable from "not published", and
    // getStaticProps runs on ISR revalidation too — returning notFound here would
    // quietly 404 all 491 published comparisons until the next successful
    // revalidation. Throwing instead keeps the last good render in the ISR cache.
    if (isComparisonDbConfigured() && !(await isComparisonDbReachable())) {
      throw new Error(
        `DAN-2065: refusing to 404 /compare/${slug} — comparison DB is unreachable`
      );
    }

    // ROO-24: unpublished US↔China GDP phrasing (explicit + conservative
    // pattern) 301s to the Product-locked canonical. Live related pages are
    // excluded inside resolveUsChinaGdpRedirect.
    const gdpCanonical = resolveUsChinaGdpRedirect(slug);
    if (gdpCanonical) {
      return { redirect: { destination: `/compare/${gdpCanonical}`, statusCode: 301 } };
    }

    if (slugParts.entities.length === 2) {
      const states = new Map<string, SlugRowState>();
      states.set(slug, rowState(comparison));
      const others = relatedComparisonSlugs(slug).filter((candidate) => candidate !== slug);
      // ROO-263: a failed alias/reverse lookup used to read as "missing", so
      // the 301 to the live page was skipped and the alias 404'd. Errors now
      // propagate (5xx / stale ISR) instead of deciding the redirect.
      const rows = await Promise.all(others.map((candidate) => lookupForPage(candidate)));
      others.forEach((candidate, index) => {
        states.set(candidate, rowState(rows[index] ?? null));
      });

      const decision = decideComparePage(slug, (candidate) => states.get(candidate) ?? "missing");
      // Redirect only when that other slug is live. A missing pair 404s on
      // the URL that was requested. 301ing to the alphabetical slug
      // (lebron-vs-durant → durant-vs-lebron) just lands on a second 404.
      if (decision.action === "redirect") {
        return {
          redirect: { destination: `/compare/${decision.destination}`, statusCode: 301 },
          revalidate: ALIAS_REDIRECT_REVALIDATE_SECONDS,
        };
      }
      // Archived / draft / review stay on the hourly window. A genuinely
      // missing canonical URL revalidates quickly so a saved page shows up
      // even if the revalidate webhook is slow.
      const shellHere = decision.action === "shell";
      return {
        notFound: true,
        revalidate: shellHere ? 30 : NOT_FOUND_REVALIDATE_SECONDS,
      };
    }

    // N-way slugs redirect only when the sorted target is itself live:
    // sortComparisonSlug() can drag a keyword suffix into the middle of a
    // longer slug and invent a URL that should not exist.
    // Never 301 to a slug the edge map itself redirects away — that ping-pongs
    // (starbucks-vs-dunkin ⇄ dunkin-vs-starbucks).
    const sortedSlug = sortComparisonSlug(slug);
    if (sortedSlug !== slug && getConsolidatedCompareSlug(sortedSlug) === null) {
      const canonical = await lookupForPage(sortedSlug);
      if (isIndexableComparison(canonical)) {
        return {
          redirect: { destination: `/compare/${sortedSlug}`, statusCode: 301 },
          revalidate: ALIAS_REDIRECT_REVALIDATE_SECONDS,
        };
      }
    }

    return {
      notFound: true,
      revalidate: NOT_FOUND_REVALIDATE_SECONDS,
    };
  }

  const voteData = await getComparisonVotes(comparison.id);
  const videoMeta = getVideoMetadata(slug);

  // DAN-1656: SmartReview aggregations are fetched here (server-side) — the
  // service is Prisma/Redis-backed and must never run on the client. The
  // presentational SmartReviewLinks component receives this as a plain prop and
  // renders synchronously. (Previously it was an async Client Component, which
  // threw React #482 on hydration and crashed every /compare page.)
  const smartReviews: SmartReviewEntry[] = (
    await Promise.all(
      comparison.entities.map(async (e) => {
        try {
          const agg = await getEntityAggregation(e.slug);
          return agg ? { name: e.name, slug: e.slug, agg } : null;
        } catch {
          return null;
        }
      })
    )
  ).filter((x): x is SmartReviewEntry => x !== null);

  // Enrich entities with images (Wikipedia/Clearbit) + affiliate links in parallel
  const [entitiesWithImages, entitiesWithAffiliates] = await Promise.all([
    enrichEntitiesWithImages(comparison.entities),
    enrichEntitiesWithAffiliateLinks(comparison.entities, comparison.category),
  ]);

  // ROO-411: shop CTAs only on compares of buyable physical products. On
  // software / service / store / media compares every shop link is dropped,
  // so no affiliate block renders and the under-verdict row falls back to a
  // related compare.
  const affiliateClass = classifyAffiliateCompare({
    slug,
    category: comparison.category,
    entities: comparison.entities,
  });
  const mergedEntities = applyAffiliateCompareRule(entitiesWithAffiliates, affiliateClass).map((e, i) => ({
    ...e,
    // Without the check, `||` would bring back a stored picture the entity opted out of.
    imageUrl:
      entitiesWithImages[i]?.imageUrl ||
      (isBlockedAutoImage(e.slug, e.imageUrl, e.name) ? null : e.imageUrl),
  }));

  // Same robots status the entity page uses. Only published entities may be
  // linked from this template (anchors and JSON-LD). A missing row is draft.
  const entityStatusBySlug = await resolveEntityPageStatuses(mergedEntities.map((entity) => entity.slug));
  const mergedEntitiesWithStatus = mergedEntities.map((entity) => ({
    ...entity,
    status: entityStatusBySlug.get(entity.slug) ?? "draft",
  }));

  // Hand-checked fact corrections, then duplicate metric rows collapsed
  // (ROO-154). The AI connector and the public APIs read the same function, so
  // apply content changes there, not here.
  const enrichedComparison = toLivePage({
    ...comparison,
    entities: mergedEntitiesWithStatus,
  } as Comparison);

  // Fallback to trending if fewer than 3 related comparisons
  let sidebarComparisons = enrichedComparison.relatedComparisons;
  if (sidebarComparisons.length < 3) {
    const trending = await getTrendingComparisons(6);
    const trendingAsRelated = trending
      .filter((t) => t.slug !== slug)
      .map((t) => ({ slug: t.slug, title: t.title, category: t.category }));
    const existingSlugs = new Set(sidebarComparisons.map((c) => c.slug));
    const additional = trendingAsRelated.filter((t) => !existingSlugs.has(t.slug));
    sidebarComparisons = [...sidebarComparisons, ...additional].slice(0, 6);
  }

  // ROO-29: mid-page next-step chips — related + GDP/geo/rideshare cluster, live-filtered
  const nextStepChips = await buildCompareNextChips(slug, [
    ...sidebarComparisons.map((c) => ({ slug: c.slug, title: c.title })),
    ...enrichedComparison.relatedComparisons.map((c) => ({ slug: c.slug, title: c.title })),
  ]);

  // ROO-264: the row under the verdict only shows compares that share an
  // entity with this page (no trending/default fillers, no reversed pair).
  const underVerdictChips = await buildUnderVerdictChips(
    slug,
    enrichedComparison.entities.map((e) => ({ slug: e.slug, name: e.name })),
    enrichedComparison.relatedComparisons.map((c) => ({ slug: c.slug, title: c.title }))
  );

  const isMultiEntity = enrichedComparison.entities.length > 2;
  const entityA = enrichedComparison.entities[0]?.name || "";
  const entityB = enrichedComparison.entities[1]?.name || "";
  const ogImage = isMultiEntity
    ? `${SITE_URL}/api/og?title=${encodeURIComponent(enrichedComparison.title)}&entities=${encodeURIComponent(enrichedComparison.entities.map((e) => e.name).join("|"))}&cat=${encodeURIComponent(enrichedComparison.category || "")}&type=multi`
    : `${SITE_URL}/api/og?title=${encodeURIComponent(enrichedComparison.title)}&a=${encodeURIComponent(entityA)}&b=${encodeURIComponent(entityB)}&cat=${encodeURIComponent(enrichedComparison.category || "")}&type=comparison`;
  // 4-part meta description formula: Problem · Solution · Differentiator · CTA
  // shortAnswer from DB is preferred; fallback constructs a more compelling description
  // that names the year (freshness signal) and ends with a verb-led CTA.
  const currentYear = TEMPLATE_CONTENT_YEAR;
  const fallbackDescription = enrichedComparison.shortAnswer
    || (isMultiEntity
      ? `Can't decide? See ${enrichedComparison.entities.map((e) => e.name).join(" vs ")} compared side-by-side — key differences, pros & cons, and verdict. Get the answer in seconds.`
      : `${entityA} vs ${entityB} ${currentYear}: key differences, pros & cons, features, and a clear verdict. See which is best for you — get the answer in seconds.`);

  // DAN-1285: self-hosted VideoObject. When there's no YouTube upload but a
  // public/videos/<slug>.mp4 exists (ComparisonVideoPlayer HEAD-checks and
  // self-hosts it client-side, so the URL never appears in static HTML), emit a
  // VideoObject whose contentUrl → the already-served mp4 so Google Video / AI
  // Overviews can index it. Credential-independent of the YouTube path
  // (DAN-1197). Only emitted when the file is present so contentUrl never 404s.
  const selfHostedVideo =
    !videoMeta?.youtubeVideoId && selfHostedVideoExists(slug)
      ? selfHostedVideoObjectSchema({
          slug,
          title: enrichedComparison.title,
          description:
            enrichedComparison.shortAnswer ||
            enrichedComparison.verdict ||
            enrichedComparison.metadata.metaDescription ||
            fallbackDescription,
          // thumbnailUrl is REQUIRED by Google — reuse the per-page OG image.
          thumbnailUrl: ogImage,
          uploadDate:
            selfHostedVideoUploadDate(slug) ||
            enrichedComparison.metadata.publishedAt ||
            enrichedComparison.metadata.updatedAt,
        })
      : null;

  // JSON-LD: prefer the validated editorial @graph (comparison.schemaMarkup) when
  // present. Otherwise: N>=3 pages already get a single consolidated @graph from
  // comparisonPageSchema (schema-3way v1), so emit it directly; 2-entity pages get
  // the DAN-432 jsonLdGraph consolidation. The self-hosted VideoObject (DAN-1285)
  // is folded into whichever document the page emits.
  //
  // One video node, used by every branch. Previously the YouTube VideoObject
  // was built inline in the third branch only, while the first two appended
  // `selfHostedVideo` — which is null by construction whenever a YouTube upload
  // exists. So any page carrying editorial schemaMarkup, or any multi-entity
  // page, emitted no VideoObject at all once its video was on YouTube, losing
  // exactly the Google Video / AI Overviews eligibility the video was made for.
  const videoNode = videoMeta?.youtubeVideoId
    ? videoObjectSchema({
        slug,
        title: enrichedComparison.title,
        description:
          enrichedComparison.shortAnswer || enrichedComparison.metadata.metaDescription || "",
        youtubeVideoId: videoMeta.youtubeVideoId,
        uploadDate: videoMeta.uploadedAt,
        entityA: videoMeta.entityA,
        entityB: videoMeta.entityB,
        duration: isoDuration(videoMeta.durationSeconds),
        transcript: videoMeta.transcript,
        chapters: videoMeta.chapters,
        asOf: videoMeta.asOf,
        category: enrichedComparison.category,
      })
    : selfHostedVideo;

  // JSON-LD assembly lives in compare-jsonld.ts: editorial schemaMarkup,
  // multi-entity @graph, or the 2-entity graph, then the entity-page
  // indexability gate and a single FAQPage. ClaimReview is not emitted.
  const assembledJsonLd = assembleCompareJsonLd({
    comparison: enrichedComparison,
    voteData,
    videoNode,
    fallbackDescription,
  });
  const jsonLd = JSON.stringify(assembledJsonLd.document);

  // buildPageTitle strips any pre-existing brand suffix / redundant "| Comparison"
  // segment, then appends the brand once (DAN-1145 Bug 1 + Bug 2); clampDescription
  // clamps at a word boundary instead of mid-word (Bug 3). META_OVERRIDES supplies
  // hand-written CTR copy for known-defective high-volume pages (DAN-1144 Bug 4).
  const override = META_OVERRIDES[slug];
  const meta: PageMeta = {
    title: buildPageTitle(override?.title ?? enrichedComparison.metadata.metaTitle ?? enrichedComparison.title),
    description: clampDescription(
      override?.description ?? enrichedComparison.metadata.metaDescription ?? fallbackDescription,
    ),
    canonical: `${SITE_URL}/compare/${slug}`,
    indexable: enrichedComparison.metadata.status !== "provisional" && !isThinCompareNoindex(slug),
    thinNoindex: isThinCompareNoindex(slug),
    ogImage,
    ogType: "article",
    publishedTime: enrichedComparison.metadata.publishedAt || undefined,
    modifiedTime: enrichedComparison.metadata.updatedAt,
    // article:section = category (e.g. "Software", "Technology")
    articleSection: enrichedComparison.category
      ? enrichedComparison.category.charAt(0).toUpperCase() + enrichedComparison.category.slice(1)
      : undefined,
    categoryUpHref: categoryPagePath(enrichedComparison.category) ?? undefined,
    // article:tag = entity names + "comparison" + category for social/AI graph signals
    articleTags: [
      ...enrichedComparison.entities.map((e) => e.name),
      "comparison",
      "versus",
      ...(enrichedComparison.category ? [enrichedComparison.category] : []),
    ],
    // twitter:label/data — structured stat labels rendered in Twitter/X link preview cards.
    // X shows these as two key-value pairs below the card description, surfacing comparison
    // stats at a glance. Bing and LinkedIn also parse these for structured snippet extraction.
    twitterLabel1: "Category",
    twitterData1: enrichedComparison.category
      ? enrichedComparison.category.charAt(0).toUpperCase() + enrichedComparison.category.slice(1)
      : "Comparison",
    twitterLabel2: enrichedComparison.citationStats?.sourceCount
      ? "Sources"
      : enrichedComparison.metadata.viewCount
      ? "Views"
      : "Attributes",
    twitterData2: enrichedComparison.citationStats?.sourceCount
      ? String(enrichedComparison.citationStats.sourceCount)
      : enrichedComparison.metadata.viewCount
      ? enrichedComparison.metadata.viewCount.toLocaleString()
      : String(enrichedComparison.attributes.length),
    // og:see_also — up to 5 related comparison URLs.
    // AI crawlers (Perplexity, ChatGPT browse, Gemini) follow og:see_also links
    // to discover semantically related pages and build entity-relationship graphs.
    seeAlsoUrls: sidebarComparisons
      .slice(0, 5)
      .map((c) => `${SITE_URL}/compare/${c.slug}`),
    humanReviewed: isHumanReviewedSlug(slug),
  };

  // ClaimReview is never assembled. The prop stays so older caches still type-check.
  const claimReviewJsonLd: string | null = assembledJsonLd.claimReview
    ? JSON.stringify(assembledJsonLd.claimReview)
    : null;

  // JSON-sanitize: getStaticProps forbids `undefined` in props.
  const props: Props = JSON.parse(
    JSON.stringify({
      kind: "comparison",
      slug,
      comparison: enrichedComparison,
      sidebarComparisons,
      nextStepChips,
      underVerdictChips,
      smartReviews,
      uxReview: getUxReview(slug, enrichedComparison.entities.map((e) => e.slug)),
      videoMeta,
      hasSelfHostedVideo: !!selfHostedVideo,
      jsonLd,
      claimReviewJsonLd,
      meta,
    })
  );

  return { props, revalidate: 3600 };
};

function MetaHead({ meta }: { meta: PageMeta }) {
  return (
    <Head>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta
        name="robots"
        content={
          meta.indexable
            ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
            : meta.thinNoindex
              ? "noindex, follow"
              : "noindex, nofollow"
        }
      />
      {/* author — used by Bing, Yahoo, and AI content attributors for authorship resolution */}
      <meta name="author" content="A Versus B" />
      {/* coverage/distribution/rating — classic HTML meta; Bing, Yandex, and AI content
          classifiers use these to confirm global availability and safe-search eligibility */}
      <meta name="coverage" content="Worldwide" />
      <meta name="distribution" content="Global" />
      <meta name="rating" content="General" />
      <link rel="canonical" href={meta.canonical} />
      {/* cite-as — W3C cite-as in HTML <head> makes the preferred citation URL visible to
          HTML parsers that don't read HTTP Link headers (complements the Link: header set by
          middleware). Perplexity, ChatGPT browse, and Gemini all use cite-as for attribution. */}
      <link rel="cite-as" href={meta.canonical} />
      {/* license — standard HTML link tag for CC BY 4.0; AI citation engines (Semantic Scholar,
          Perplexity, Google AI Overview) use this to confirm content is freely citable. */}
      <link rel="license" href="https://creativecommons.org/licenses/by/4.0/" />
      {/* content-language — HTML <meta> complements the HTTP Content-Language: en header set
          by middleware; ensures language is declared for HTML snapshot tools that don't inspect
          HTTP headers (Common Crawl, Internet Archive, some AI training pipelines). */}
      <meta httpEquiv="content-language" content="en" />
      {/* JSON API alternate — lets AI crawlers and developer tools discover structured data */}
      <link rel="alternate" type="application/json" href={`https://www.aversusb.net/api/comparisons/${meta.canonical.split("/compare/")[1] ?? ""}`} title="Structured comparison data (JSON)" />
      {/* Pure Schema.org JSON-LD — spec-compliant application/ld+json for Semantic Web tools,
          RDF clients, and AI crawlers doing Accept: application/ld+json content negotiation */}
      <link rel="alternate" type="application/ld+json" href={`https://www.aversusb.net/api/v1/schema/${meta.canonical.split("/compare/")[1] ?? ""}`} title="Schema.org JSON-LD (pure)" />
      {/* JSON-LD knowledge graph — richer format with extra metadata fields for developer tools */}
      <link rel="alternate" type="application/ld+json" href={`https://www.aversusb.net/api/knowledge-graph/${meta.canonical.split("/compare/")[1] ?? ""}`} title="Structured comparison knowledge graph (JSON-LD)" />
      {/* oEmbed — Slack, Discord, Notion, LinkedIn and AI assistants use this to render
          rich comparison cards when a user pastes an aversusb.net URL */}
      <link rel="alternate" type="application/json+oembed" href={`https://www.aversusb.net/api/oembed?url=${encodeURIComponent(meta.canonical)}&format=json`} title={meta.title} />
      {/* FAQ API — structured Q&A pairs; AI answer engines use this for direct Q&A extraction */}
      <link rel="alternate" type="application/json" href={`https://www.aversusb.net/api/faq/${meta.canonical.split("/compare/")[1] ?? ""}`} title="Structured FAQ pairs (JSON)" />
      {/* Answer API — pre-packaged citation-ready answer for AI tools */}
      <link rel="alternate" type="application/json" href={`https://www.aversusb.net/api/answer/${meta.canonical.split("/compare/")[1] ?? ""}`} title="AI Answer (citation-ready)" />
      {/* describedby — Linked Data HTML best practice (RFC 5988 §5, HTML5 §4.8.6).
          Tells any HTML parser (not just HTTP header readers) that the JSON-LD endpoint
          is the machine-readable description of this page. Supplements the Link header
          emitted by middleware; visible to Googlebot, GPTBot, PerplexityBot without
          requiring HTTP header parsing. */}
      <link rel="describedby" type="application/ld+json" href={`https://www.aversusb.net/api/v1/schema/${meta.canonical.split("/compare/")[1] ?? ""}`} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={meta.canonical} />
      <meta property="og:type" content={meta.ogType} />
      <meta property="og:site_name" content="A Versus B" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:image" content={meta.ogImage} />
      <meta property="og:image:secure_url" content={meta.ogImage} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      {meta.publishedTime && <meta property="article:published_time" content={meta.publishedTime} />}
      {meta.modifiedTime && <meta property="article:modified_time" content={meta.modifiedTime} />}
      {meta.modifiedTime && <meta property="og:updated_time" content={meta.modifiedTime} />}
      {meta.articleSection && <meta property="article:section" content={meta.articleSection} />}
      <meta
        property="article:author"
        content={meta.humanReviewed ? `${SITE_URL}/authors/daniel-rozin` : SITE_URL}
      />
      {/* rel=up — HTML hierarchy signal; tells AI crawlers this comparison belongs to a
          specific category, enabling topical authority context without following breadcrumbs */}
      {meta.categoryUpHref && (
        <link rel="up" href={`${SITE_URL}${meta.categoryUpHref}`} title={`${meta.articleSection ?? "Category"} comparisons`} />
      )}
      {/* article:tag — entity names + comparison terms for Open Graph topic signals.
          Social platforms and AI crawlers (Perplexity social graph, Bing social signals)
          use article:tag to build topic affinity maps for citation selection. */}
      {(meta.articleTags ?? []).map((tag) => (
        <meta key={tag} property="article:tag" content={tag} />
      ))}
      {/* og:image:alt — alt text for OG image; used by AI models for image understanding */}
      <meta property="og:image:alt" content={meta.title} />
      {/* thumbnail — Bing rich snippets; also parsed by Apple News and Microsoft Copilot
          to select the preview image when displaying a summary card for this page */}
      <meta name="thumbnail" content={meta.ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@aversusb" />
      <meta name="twitter:creator" content="@aversusb" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={meta.ogImage} />
      <meta name="twitter:image:alt" content={meta.title} />
      {/* twitter:label/data — structured stat pairs in Twitter/X link preview cards.
          Bing and LinkedIn also parse these for structured snippet extraction. */}
      {meta.twitterLabel1 && <meta name="twitter:label1" content={meta.twitterLabel1} />}
      {meta.twitterData1 && <meta name="twitter:data1" content={meta.twitterData1} />}
      {meta.twitterLabel2 && <meta name="twitter:label2" content={meta.twitterLabel2} />}
      {meta.twitterData2 && <meta name="twitter:data2" content={meta.twitterData2} />}
      {/* Academic / AI citation meta tags — Perplexity, Semantic Scholar, and AI research
          crawlers use citation_* and Dublin Core tags to extract citable metadata and
          attribute content to the correct source, increasing structured citation frequency. */}
      <meta name="citation_title" content={meta.title} />
      <meta name="citation_author" content="A Versus B" />
      {meta.publishedTime && <meta name="citation_publication_date" content={meta.publishedTime.slice(0, 10)} />}
      {meta.modifiedTime && <meta name="citation_online_date" content={meta.modifiedTime.slice(0, 10)} />}
      <meta name="citation_journal_title" content="A Versus B" />
      <meta name="citation_abstract" content={meta.description} />
      {/* abstract — standard HTML meta used by Bing/Yahoo and some AI tools to extract
          a short summary without parsing body copy. Same value as citation_abstract. */}
      <meta name="abstract" content={meta.description} />
      <meta name="citation_language" content="en" />
      <meta name="citation_url" content={meta.canonical} />
      {/* citation_fulltext_world_accessible — Google Scholar + Semantic Scholar signal that
          content is freely accessible (no paywall). Increases indexing priority for AI citation. */}
      <meta name="citation_fulltext_world_accessible" content="" />
      <meta name="copyright" content={`© ${new Date().getFullYear()} A Versus B`} />
      {/* Freshness signals — AI crawlers and news aggregators use these to determine
          content age and prioritize recent content for time-sensitive queries */}
      {meta.publishedTime && <meta name="date" content={meta.publishedTime} />}
      {meta.modifiedTime && <meta name="last-modified" content={meta.modifiedTime} />}
      {meta.modifiedTime && <meta http-equiv="last-modified" content={meta.modifiedTime} />}
      {/* citation_keywords — AI academic indexers (Semantic Scholar, Perplexity research)
          use these to classify content and boost citation density on keyword-matched queries. */}
      {(meta.articleTags ?? []).length > 0 && (
        <meta name="citation_keywords" content={(meta.articleTags ?? []).join("; ")} />
      )}
      <meta name="DC.title" content={meta.title} />
      <meta name="DC.description" content={meta.description} />
      <meta name="DC.creator" content="A Versus B" />
      <meta name="DC.publisher" content="A Versus B" />
      <meta name="DC.language" content="en" />
      <meta name="DC.type" content="Text" />
      <meta name="DC.format" content="text/html" />
      <meta name="DC.identifier" content={meta.canonical} />
      <meta name="DC.rights" content="https://creativecommons.org/licenses/by/4.0/" />
      <meta name="DC.coverage" content="Worldwide" />
      {meta.publishedTime && <meta name="DC.date" content={meta.publishedTime} />}
      {/* DC.subject — Dublin Core subject taxonomy for AI citation indexers.
          Maps the comparison topic to a structured subject vocabulary. */}
      {meta.articleSection && <meta name="DC.subject" content={meta.articleSection} />}
      {/* Bing / AI topic classification meta tags — Bing Webmaster, Bing AI, and several
          AI crawlers use subject/topic/classification for topical authority scoring and
          content routing. category + subject = two separate classification signals. */}
      {meta.articleSection && <meta name="subject" content={`${meta.articleSection} comparison`} />}
      {meta.articleSection && <meta name="topic" content={`${meta.articleSection} comparison`} />}
      {meta.articleSection && <meta name="classification" content={`Reference/Comparison/${meta.articleSection}`} />}
      {meta.articleSection && <meta name="category" content={meta.articleSection} />}
      {/* Feed discovery — RSS + Atom feed links on every page; feed readers and AI crawlers
          use these to subscribe to content updates and detect freshness signals */}
      <link rel="alternate" type="application/rss+xml" title="A Versus B — RSS Feed" href="https://www.aversusb.net/feed" />
      <link rel="alternate" type="application/atom+xml" title="A Versus B — Atom Feed" href="https://www.aversusb.net/feed/atom" />
      <link rel="alternate" type="application/feed+json" title="A Versus B — JSON Feed" href="https://www.aversusb.net/feed/json" />
      {/* hreflang — English-only site; x-default avoids "missing x-default" Search Console warning */}
      <link rel="alternate" hrefLang="en" href={meta.canonical} />
      <link rel="alternate" hrefLang="x-default" href={meta.canonical} />
      {/* WebMention — W3C backlink notification; CMS platforms auto-POST here on link */}
      <link rel="webmention" href="https://www.aversusb.net/api/webmention" />
      {/* Pingback — XML-RPC backlink discovery; WordPress/Ghost auto-POST when they link here */}
      <link rel="pingback" href="https://www.aversusb.net/api/pingback" />
      {/* news_keywords — Google News, Apple News, Bing News categorization signal */}
      {(meta.articleTags ?? []).length > 0 && (
        <meta name="news_keywords" content={(meta.articleTags ?? []).slice(0, 10).join(", ")} />
      )}
      {/* keywords — standard HTML meta; Bing, Yandex, and AI topic classifiers still use this */}
      {(meta.articleTags ?? []).length > 0 && (
        <meta name="keywords" content={(meta.articleTags ?? []).slice(0, 15).join(", ")} />
      )}
      {/* og:see_also — related comparison URLs.
          AI crawlers (Perplexity, ChatGPT browse, Gemini) follow these to build
          entity-relationship graphs and surface more of our comparisons in answers. */}
      {(meta.seeAlsoUrls ?? []).map((url) => (
        <meta key={url} property="og:see_also" content={url} />
      ))}
    </Head>
  );
}

/**
 * The above-fold "Next step" button shows chips[0]. Prefer a compare that
 * shares an entity with this page (Nike vs Adidas → Nike vs Reebok) over the
 * trending/sidebar pool (→ Gucci vs Louis Vuitton). Falls back when none exist.
 */
function topNextStepChips(shared: CompareNextChip[], pool: CompareNextChip[]): CompareNextChip[] {
  const seen = new Set(shared.map((c) => c.slug));
  return [...shared, ...pool.filter((c) => !seen.has(c.slug))];
}

/** ROO-55 — the whole sentence is the link inside #compare-under-verdict. */
const UNDER_VERDICT_PRO_LABEL =
  "Need a comparison we haven't published? Pro builds it for you in about a minute. Try it free for 7 days.";

/** Under the verdict itself, once the reader has the answer. */
const VERDICT_TRIAL_LABEL =
  "Comparing tools or vendors for work? Pro builds any matchup for you in about a minute. Try it free for 7 days →";

export default function ComparisonPage(props: Props) {
  // N-entity (3+): multi-entity layout (parity with the App Router version).
  if (props.comparison.entities.length > 2) {
    return (
      <>
        <MetaHead meta={props.meta} />
        <MultiEntityLayout {...props} />
      </>
    );
  }

  const { comparison, slug, sidebarComparisons, nextStepChips, underVerdictChips, uxReview, videoMeta, hasSelfHostedVideo, jsonLd, claimReviewJsonLd } = props;

  const winnerSide = (() => {
    const wn = comparison.quickAnswer?.winnerName;
    if (!wn) return undefined;
    const a = comparison.entities[0];
    const b = comparison.entities[1];
    if (!a || !b) return undefined;
    const lc = wn.toLowerCase().trim();
    if (a.name.toLowerCase().trim() === lc) return "a" as const;
    if (b.name.toLowerCase().trim() === lc) return "b" as const;
    return undefined;
  })();

  return (
    <>
      <MetaHead meta={props.meta} />
      <ReadingProgressBar />

      {/* Schema markup — single consolidated @graph (or editorial schemaMarkup). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      {claimReviewJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: claimReviewJsonLd }} />}

      {/* Floating back-to-top is mounted globally in _app.tsx — a second copy
          here stacked two buttons on top of each other in the same corner. */}

      {/* Track recently viewed */}
      <TrackRecentView slug={slug} title={comparison.title} category={comparison.category || ""} />

      {/* Back to search results */}
      <BackToResults />

      {/* Breadcrumbs */}
      <Breadcrumbs title={comparison.title} slug={comparison.slug} category={comparison.category} />

      {/* ROO-52: Pro line under the breadcrumb, above the hero.
          ROO-44 put this after the verdict. On a ~667px phone the cookie
          banner (fixed, z-60) covers everything below ~413px, and the
          verdict itself starts around 2300px — so the next-step row shares
          this above-fold card. ROO-55: one Pro sentence, placement
          under-verdict-pro. */}
      <div id="compare-under-verdict" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-1">
        <div className="rounded-xl border border-border/80 bg-white px-3 py-2 shadow-sm">
          <CompareUnderVerdictNextStep
            entities={comparison.entities}
            slug={slug}
            chips={topNextStepChips(underVerdictChips, nextStepChips)}
          />
          <SoftPricingLine
            src={`compare-${slug}`}
            placement="under-verdict-pro"
            lead=""
            label={UNDER_VERDICT_PRO_LABEL}
            className="hidden sm:block text-center leading-snug break-words"
          />
        </div>
      </div>

      {/* Daniel's byline only after he reviews this slug. The stored flag is not a review. */}
      {isHumanReviewedSlug(slug) && (
      <AuthorByline
        updatedAt={comparison.metadata.updatedAt}
        publishedAt={comparison.metadata.publishedAt}
        isHumanReviewed
        wordCount={[
          comparison.shortAnswer,
          comparison.verdict,
          comparison.quickAnswer?.tldr,
          comparison.expertAnalysis,
          ...comparison.keyDifferences.map((d) => `${d.entityAValue} ${d.entityBValue}`),
          ...comparison.faqs.map((f) => f.answer),
        ].filter(Boolean).join(" ").split(/\s+/).length}
      />
      )}

      {/* Table of Contents */}
      <TableOfContents
        items={[
          ...(comparison.quickAnswer?.tldr || comparison.verdict || comparison.shortAnswer ? [{ id: "verdict", label: "Quick Answer" }] : []),
          ...(uxReview ? [{ id: "user-experience", label: "User Experience" }] : []),
          ...(comparison.keyDifferences.length > 0 ? [{ id: "key-differences", label: "Key Differences" }] : []),
          ...(comparison.attributes.length > 0 ? [{ id: "key-facts", label: "Key Facts" }] : []),
          ...(comparison.attributes.length > 0 ? [{ id: "comparison-table", label: "Comparison Table" }] : []),
          { id: "pros-cons", label: "Pros & Cons" },
          ...(comparison.faqs.length > 0 ? [{ id: "faq", label: "FAQ" }] : []),
          ...(comparison.expertAnalysis ? [{ id: "expert-analysis", label: "Analysis" }] : []),
          { id: "resources", label: "Resources" },
          { id: "comments", label: "Comments" },
        ]}
      />

      {/* No FloatingShareButton: the hero's Share button covers phones, and the
          fixed 48px FAB sat on top of the Quick Answer text. */}

      {/* Sticky mini entity bar — slides in after scrolling past the hero */}
      {comparison.entities.length >= 2 && (
        <StickyCompareBar
          entityA={comparison.entities[0].name}
          entityB={comparison.entities[1].name}
          winner={winnerSide}
          sections={[
            ...(comparison.quickAnswer?.tldr || comparison.verdict || comparison.shortAnswer ? [{ id: "verdict", label: "Quick Answer" }] : []),
            ...(comparison.keyDifferences.length > 0 ? [{ id: "key-differences", label: "Key Differences" }] : []),
            ...(comparison.attributes.length > 0 ? [{ id: "comparison-table", label: "Table" }] : []),
            { id: "pros-cons", label: "Pros & Cons" },
            ...(comparison.faqs.length > 0 ? [{ id: "faq", label: "FAQ" }] : []),
          ]}
        />
      )}

      {/* Share + Like Bar */}
      {/* flex-wrap: at 390px the share icons + embed + like exceeded the row and
          pushed the document 51px wider than the viewport on every compare page.
          Hidden on phones: the icon rows pushed the H1 below the fold, and
          the hero Share button covers sharing there. */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 hidden sm:flex flex-wrap items-center justify-between gap-y-2">
        <ShareBar title={comparison.title} slug={comparison.slug} />
        <div className="flex items-center gap-2">
          <EmbedButton slug={comparison.slug} title={comparison.title} />
          <LikeButton comparisonId={comparison.id} />
        </div>
      </div>

      {/* Hero: Title + Entity Cards */}
      <ComparisonHero comparison={comparison} />

      {/* Quick section jump nav — always visible, complements the scroll-triggered sticky bar */}
      <QuickSectionNav key={slug} winnerName={comparison.quickAnswer?.winnerName || undefined} />

      {/* Citation Stats Bar */}
      {comparison.citationStats && <CitationStatsBar stats={comparison.citationStats} />}

      {/* Quick Answer TL;DR — above the fold, GEO-optimized. */}
      {/* id="short-answer" lives inside QuickAnswerTLDR; no wrapper id needed */}
      {comparison.quickAnswer?.tldr && (
        <div>
          <QuickAnswerTLDR
            quickAnswer={comparison.quickAnswer}
            entityA={comparison.entities[0]}
            entityB={comparison.entities[1]}
          />
        </div>
      )}

      {/* Short Answer Block — fallback when no quickAnswer */}
      {/* id="short-answer" lives inside ShortAnswerBlock; no wrapper id needed */}
      {!comparison.quickAnswer?.tldr && (comparison.shortAnswer || comparison.verdict) && (
        <div>
          <ShortAnswerBlock
            shortAnswer={comparison.shortAnswer || ""}
            verdict={comparison.verdict}
            entityA={comparison.entities[0]}
            entityB={comparison.entities[1]}
          />
        </div>
      )}

      {/* Key takeaways — standalone ≤160-char facts in the top third (AI Mode research, Nov 2026). */}
      {comparison.entities.length === 2 && (
        <KeyTakeaways
          differences={comparison.keyDifferences}
          nameA={comparison.entities[0].name}
          nameB={comparison.entities[1].name}
        />
      )}

      {/*
        Video sits directly after the answer text and before the verdict.

        Not higher: the Quick Answer / Short Answer must remain the first
        content block, because that is what wins the featured snippet and what
        an answer engine reads as the direct response. Burying it under a video
        would trade the snippet for an embed.

        Not lower: it was previously below the comparison table and charts,
        roughly 87% of the way down a 15,000px page. Google's video guidance
        asks for the video to be prominent rather than buried, and retrieval
        systems chunk a document top-down — a transcript that far down is
        unlikely to survive into the chunk that gets cited.

        Here it is the second thing a reader meets, one short scroll from the
        top, at the exact moment they have just read the short answer and are
        primed for the 60-second version. The verdict then follows, which is
        also how the video itself ends.
      */}
      {(videoMeta?.youtubeVideoId || hasSelfHostedVideo) && (
        <div id="video" className="scroll-mt-28">
          <ComparisonVideoPlayer
            slug={comparison.slug}
            title={comparison.title}
            youtubeVideoId={videoMeta?.youtubeVideoId || undefined}
          />
        </div>
      )}

      {/* VERDICT CARD — above the fold */}
      {(comparison.verdict || comparison.shortAnswer) && (
        <VerdictCard
          verdict={comparison.verdict || ""}
          shortAnswer={comparison.shortAnswer}
          entities={comparison.entities}
          attributes={comparison.attributes}
          comparisonSlug={comparison.slug}
          winnerName={comparison.quickAnswer?.winnerName}
        />
      )}

      {/* Trial offer right after the reader has the answer. */}
      {(comparison.verdict || comparison.shortAnswer) && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-1">
          <SoftPricingLine
            src={`compare-${slug}`}
            placement="verdict-trial"
            lead=""
            label={VERDICT_TRIAL_LABEL}
            className="text-center leading-snug break-words"
          />
        </div>
      )}

      {/* EXP exp-verdict-pick (E4): shop button for the crowned winner, test arm only */}
      {(comparison.verdict || comparison.shortAnswer) && (
        <VerdictPickButton
          entities={comparison.entities}
          attributes={comparison.attributes}
          winnerName={comparison.quickAnswer?.winnerName}
          slug={slug}
        />
      )}

      {/* Sponsored VPN deal box (NordVPN / Surfshark pages only; null elsewhere). */}
      <VpnDealBox entityNames={comparison.entities.map((e) => e.name)} slug={slug} />

      {/* ROO-264: compact "Compare next" row directly under the verdict.
          EXP exp-focused-compare (E6): FocusedCompareSlot removes it for the focused arm. */}
      <FocusedCompareSlot>
        <CompareNextRow slug={slug} chips={underVerdictChips} />
      </FocusedCompareSlot>

      {/* ROO-242: the one email capture, right after the verdict */}
      <CompareChangeAlert
        compareSlug={comparison.slug}
        matchup={comparison.entities.map((e) => e.name).join(" vs ")}
      />

      {/* ROO-155: "Compare next" cards + search right after the verdict */}
      <CompareNextCards slug={slug} chips={nextStepChips} />

      {/* ROO-242: the DAN-406 "Track this comparison" card is replaced by the
          single CompareChangeAlert capture above (one email form per page). */}

      {/* User Poll — after verdict card */}
      {comparison.entities.length >= 2 && (
        <FocusedCompareSlot>
          <ComparisonPoll
            comparisonId={comparison.id}
            comparisonSlug={comparison.slug}
            entities={comparison.entities.map((e) => ({ name: e.name, imageUrl: e.imageUrl, position: e.position }))}
          />
        </FocusedCompareSlot>
      )}

      {/* Key Differences Summary — top 3, above the fold */}
      {comparison.keyDifferences.length > 0 && (
        <KeyDifferencesSummary
          differences={comparison.keyDifferences}
          entityA={comparison.entities[0]}
          entityB={comparison.entities[1]}
        />
      )}

      {/* How each product looks and feels to use (software pages only) */}
      {uxReview && <UxReviewSection key={slug} review={uxReview} slug={slug} />}

      {/* ROO-29: mid-page next-step compare chips — bounce recovery (E6 slot) */}
      <FocusedCompareSlot>
        <CompareNextStepCTA chips={nextStepChips} />
      </FocusedCompareSlot>

      {/* Key Facts & Figures table */}
      {comparison.attributes.length > 0 && (
        <div id="key-facts" className="scroll-mt-28">
          <DataFactsTable
            attributes={comparison.attributes}
            entityA={comparison.entities[0]}
            entityB={comparison.entities[1]}
            asOf={comparison.metadata.updatedAt}
          />
        </div>
      )}

      {/* ── Below the fold ── */}
      <div className="max-w-7xl mx-auto lg:flex lg:gap-8 lg:px-8">
        {/* Main content column */}
        <div className="flex-1 min-w-0">
          {/* Full Key Differences Table */}
          {comparison.keyDifferences.length > 0 && (
            <KeyDifferencesBlock
              differences={comparison.keyDifferences}
              entityA={comparison.entities[0]}
              entityB={comparison.entities[1]}
            />
          )}

          {/* Comparison Table (code-split, SSR'd) */}
          {comparison.attributes.length > 0 && (
            <div id="comparison-table" className="scroll-mt-28">
              <ComparisonTable
                attributes={comparison.attributes}
                entityA={comparison.entities[0]}
                entityB={comparison.entities[1]}
              />
            </div>
          )}

          {/* Visual Comparison Charts (client-only, viewport-deferred — DAN-1642) */}
          {comparison.attributes.some((a) => a.values.some((v) => v.valueNumber != null)) && (
            <DeferUntilVisible minHeight={360}>
              <ComparisonCharts
                attributes={comparison.attributes}
                entityA={comparison.entities[0]}
                entityB={comparison.entities[1]}
              />
            </DeferUntilVisible>
          )}



          {/* Pros & Cons */}
          <ProsConsBlock entities={comparison.entities} />


          {/* Pro upsell — the highest-intent moment on the site */}
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
            <ProUpsellCard slug={comparison.slug} />
          </div>

          {/* FAQ */}
          {comparison.faqs.length > 0 && (
            <FAQBlock faqs={comparison.faqs} />
          )}

          {comparison.expertAnalysis && (
            <ExpertAnalysis
              analysis={comparison.expertAnalysis}
              slug={comparison.slug}
              entityAName={comparison.entities[0]?.name ?? ""}
              entityBName={comparison.entities[1]?.name ?? ""}
              updatedAt={comparison.metadata.updatedAt}
              publishedAt={comparison.metadata.publishedAt}
            />
          )}

          <ImplementationNote slug={comparison.slug} />
          <OwnProductNote slug={comparison.slug} />

          <FactCheckSources entry={getFactCheck("compare", comparison.slug)} />

          {/* Resources & Learn More */}
          <div id="resources" className="scroll-mt-28">
            <ResourcesSection
              resources={withCuratedResources(comparison)}
              entities={comparison.entities}
            />
          </div>
        </div>

        {/* Desktop: sticky related comparisons sidebar */}
        {sidebarComparisons.length > 0 && (
          <RelatedComparisonsSidebar comparisons={sidebarComparisons} sourceSlug={slug} variant="desktop" />
        )}
      </div>

      {/* Partner Reviews (SmartReview) */}
      {(() => {
        const partnerReviews = getPartnerReviews(comparison.slug);
        return partnerReviews.length > 0 ? <PartnerReviews reviews={partnerReviews} /> : null;
      })()}

      {/* SmartReview Cross-Links */}
      <SmartReviewLinks reviews={props.smartReviews} />

      {/* ROO-264: verdict feedback widget, moved down from inside VerdictCard */}
      {(comparison.verdict || comparison.shortAnswer) && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <VerdictFeedbackWidget comparisonSlug={comparison.slug} />
        </div>
      )}

      {/* Related Comparisons (bottom grid, kept for SEO internal links) */}
      {comparison.relatedComparisons.length > 0 && (
        <RelatedComparisons comparisons={comparison.relatedComparisons} sourceSlug={slug} />
      )}

      {/* Related Blog Posts */}
      <RelatedBlogPosts posts={comparison.relatedBlogPosts} />

      {/* Internal Links */}
      <InternalLinks
        currentSlug={comparison.slug}
        category={comparison.category}
        entities={comparison.entities.map((e) => ({ name: e.name, slug: e.slug, status: e.status }))}
        relatedComparisons={comparison.relatedComparisons}
      />


      {/* Comments */}
      <div id="comments" className="scroll-mt-28">
        <CommentSection comparisonId={comparison.id} comparisonTitle={comparison.title} />
      </div>

      {/* Version History */}
      <VersionHistory
        comparisonSlug={comparison.slug}
        currentVersion={{
          updatedAt: comparison.metadata.updatedAt,
          isAutoGenerated: comparison.metadata.isAutoGenerated,
          isHumanReviewed: isHumanReviewedSlug(comparison.slug),
        }}
      />

      {/* Freshness */}
      <FreshnessFooter
        metadata={{
          ...comparison.metadata,
          isHumanReviewed: isHumanReviewedSlug(comparison.slug),
        }}
      />
      <CompareRedditFooterLink compareSlug={comparison.slug} />

      {/* Sticky Affiliate CTA Bar */}
      <StickyAffiliateCTA entities={comparison.entities} category={comparison.category} slug={slug} />

      {/* Conversion Funnel Tracking */}
      <ConversionFunnelTracker slug={slug} category={comparison.category || "general"} />

      {/* Intercept Survey — 30s dwell OR 60% scroll, 14-day cap (DAN-697) */}
      <InterceptSurvey comparisonSlug={comparison.slug} category={comparison.category || undefined} />
    </>
  );
}

/**
 * MultiEntityLayout — N-entity (3+) renderer (parity with the App Router version,
 * DAN-387 Phase 1). Renders only components that iterate entities[] safely.
 */
function MultiEntityLayout({
  comparison,
  slug,
  sidebarComparisons,
  nextStepChips,
  underVerdictChips,
  smartReviews,
  jsonLd,
}: {
  comparison: Comparison;
  slug: string;
  sidebarComparisons: RelatedComparison[];
  nextStepChips: CompareNextChip[];
  underVerdictChips: CompareNextChip[];
  smartReviews: SmartReviewEntry[];
  jsonLd: string;
}) {
  const n = comparison.entities.length;
  return (
    <>
      <ReadingProgressBar />
      {/* Schema markup — single consolidated @graph (or editorial schemaMarkup). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <TrackRecentView slug={slug} title={comparison.title} category={comparison.category || ""} />
      <BackToResults />

      <Breadcrumbs title={comparison.title} slug={comparison.slug} category={comparison.category} />

      {/* ROO-52 / ROO-55: same above-fold card and Pro line as the two-entity layout. */}
      <div id="compare-under-verdict" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-1">
        <div className="rounded-xl border border-border/80 bg-white px-3 py-2 shadow-sm">
          <CompareUnderVerdictNextStep
            entities={comparison.entities}
            slug={slug}
            chips={topNextStepChips(underVerdictChips, nextStepChips)}
          />
          <SoftPricingLine
            src={`compare-${slug}`}
            placement="under-verdict-pro"
            lead=""
            label={UNDER_VERDICT_PRO_LABEL}
            className="hidden sm:block text-center leading-snug break-words"
          />
        </div>
      </div>

      <TableOfContents
        items={[
          ...(comparison.shortAnswer || comparison.verdict ? [{ id: "short-answer", label: "Quick Answer" }] : []),
          ...(comparison.attributes.length > 0 ? [{ id: "comparison-table", label: "Comparison Table" }] : []),
          { id: "pros-cons", label: "Pros & Cons" },
          ...(comparison.faqs.length > 0 ? [{ id: "faq", label: "FAQ" }] : []),
          ...(comparison.expertAnalysis ? [{ id: "expert-analysis", label: "Analysis" }] : []),
          { id: "resources", label: "Resources" },
          { id: "comments", label: "Comments" },
        ]}
      />

      {/* Share bar */}
      {/* flex-wrap: at 390px the share icons + embed + like exceeded the row and
          pushed the document 51px wider than the viewport on every compare page. */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 flex flex-wrap items-center justify-between gap-y-2">
        <ShareBar title={comparison.title} slug={comparison.slug} />
        <div className="flex items-center gap-2">
          <EmbedButton slug={comparison.slug} title={comparison.title} />
          <LikeButton comparisonId={comparison.id} />
        </div>
      </div>

      {isHumanReviewedSlug(slug) && (
      <AuthorByline
        updatedAt={comparison.metadata.updatedAt}
        publishedAt={comparison.metadata.publishedAt}
        isHumanReviewed
        wordCount={[
          comparison.shortAnswer,
          comparison.verdict,
          comparison.expertAnalysis,
          ...comparison.keyDifferences.map((d) => `${d.entityAValue} ${d.entityBValue}`),
          ...comparison.faqs.map((f) => f.answer),
        ].filter(Boolean).join(" ").split(/\s+/).length}
      />
      )}

      {/* Multi-entity hero: title + N entity cards in a grid */}
      <section aria-labelledby="compare-hero-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <h1 id="compare-hero-heading" className="text-2xl sm:text-4xl lg:text-5xl font-display font-black text-center text-text mb-3">
          {comparison.title}
        </h1>
        <div
          className="grid gap-3 sm:gap-4"
          style={{ gridTemplateColumns: `repeat(${Math.min(n, 3)}, minmax(0, 1fr))` }}
        >
          {comparison.entities.map((ent) => (
            <div
              key={ent.id}
              className="bg-white border border-border rounded-xl p-4 sm:p-5 text-center hover:shadow-md transition-shadow"
            >
              {ent.imageUrl ? (
                <Image
                  src={ent.imageUrl}
                  alt={ent.name}
                  width={80}
                  height={80}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover mx-auto mb-3 ring-2 ring-white shadow"
                />
              ) : (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto mb-3 bg-gradient-to-br from-primary-100 to-accent-100 text-primary-700 flex items-center justify-center font-bold text-2xl">
                  {ent.name.charAt(0).toUpperCase()}
                </div>
              )}
              <h2 className="text-sm sm:text-base font-bold text-text mb-1">{ent.name}</h2>
              {ent.shortDesc && (
                <p className="text-xs text-text-secondary leading-snug line-clamp-2">{ent.shortDesc}</p>
              )}
              {ent.bestFor && (
                <p className="mt-3 text-xs font-semibold text-primary-700 bg-gradient-to-r from-primary-50 to-primary-100 px-3 py-1.5 rounded-full inline-block border border-primary-200/50">
                  {ent.bestFor}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Quick answer (uses array-friendly TLDR text only) */}
      {(comparison.quickAnswer?.tldr || comparison.shortAnswer) && (
        <section id="short-answer" aria-label="Quick Answer" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 border border-primary-200/40 rounded-xl p-5">
            <p className="text-xs font-semibold text-primary-700 uppercase tracking-wide mb-2">Quick Answer</p>
            <p className="text-base sm:text-lg text-text font-medium leading-relaxed">
              {comparison.quickAnswer?.tldr || comparison.shortAnswer}
            </p>
          </div>
        </section>
      )}

      {comparison.citationStats && <CitationStatsBar stats={comparison.citationStats} />}

      {/* ROO-29: mid-page next-step compare chips — bounce recovery */}
      <CompareNextStepCTA chips={nextStepChips} />

      {/* Below the fold */}
      <div className="max-w-7xl mx-auto lg:flex lg:gap-8 lg:px-8">
        <div className="flex-1 min-w-0">
          {/* MultiComparisonTable — main N-entity attribute grid */}
          {comparison.attributes.length > 0 && (
            <div id="comparison-table" className="scroll-mt-28">
              <MultiComparisonTable attributes={comparison.attributes} entities={comparison.entities} />
            </div>
          )}

          {/* Pros & Cons (already array-friendly, renders all N entities) */}
          <ProsConsBlock entities={comparison.entities} />

          {/* Verdict — plain text fallback to avoid 2-entity VerdictCard */}
          {comparison.verdict && (
            <section id="verdict" aria-label="Verdict" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-sm flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-display font-bold text-text">Verdict</h2>
              </div>
              <p className="text-base text-text leading-relaxed whitespace-pre-line">{comparison.verdict}</p>
              <SoftPricingLine
                src={`compare-${slug}`}
                placement="verdict-trial"
                lead=""
                label={VERDICT_TRIAL_LABEL}
                className="mt-4 leading-snug break-words"
              />
            </section>
          )}

          {/* ROO-264: compact "Compare next" row directly under the verdict */}
          <CompareNextRow slug={slug} chips={underVerdictChips} />

          {/* ROO-242: the one email capture, right after the verdict */}
          <CompareChangeAlert
            compareSlug={comparison.slug}
            matchup={comparison.entities.map((e) => e.name).join(" vs ")}
          />

          {/* ROO-155: same "Compare next" block after the multi-entity verdict */}
          <CompareNextCards slug={slug} chips={nextStepChips} />


          {comparison.faqs.length > 0 && (
            <FAQBlock faqs={comparison.faqs} />
          )}

          {comparison.expertAnalysis && (
            <ExpertAnalysis
              analysis={comparison.expertAnalysis}
              entityAName={comparison.entities[0]?.name ?? ""}
              entityBName={comparison.entities[comparison.entities.length - 1]?.name ?? ""}
              heading={`Analysis: ${comparison.entities.map((entity) => entity.name).join(" vs ")}`}
              slug={comparison.slug}
              updatedAt={comparison.metadata.updatedAt}
              publishedAt={comparison.metadata.publishedAt}
            />
          )}

          <ImplementationNote slug={comparison.slug} />
          <OwnProductNote slug={comparison.slug} />

          <FactCheckSources entry={getFactCheck("compare", comparison.slug)} />

          <div id="resources" className="scroll-mt-28">
            <ResourcesSection
              resources={withCuratedResources(comparison)}
              entities={comparison.entities}
            />
          </div>
        </div>

        {sidebarComparisons.length > 0 && (
          <RelatedComparisonsSidebar comparisons={sidebarComparisons} sourceSlug={slug} variant="desktop" />
        )}
      </div>

      <SmartReviewLinks reviews={smartReviews} />

      {comparison.relatedComparisons.length > 0 && (
        <RelatedComparisons comparisons={comparison.relatedComparisons} sourceSlug={slug} />
      )}

      <RelatedBlogPosts posts={comparison.relatedBlogPosts} />

      <InternalLinks
        currentSlug={comparison.slug}
        category={comparison.category}
        entities={comparison.entities.map((e) => ({ name: e.name, slug: e.slug, status: e.status }))}
        relatedComparisons={comparison.relatedComparisons}
      />


      <div id="comments" className="scroll-mt-28">
        <CommentSection comparisonId={comparison.id} comparisonTitle={comparison.title} />
      </div>

      <FreshnessFooter
        metadata={{
          ...comparison.metadata,
          isHumanReviewed: isHumanReviewedSlug(comparison.slug),
        }}
      />
      <CompareRedditFooterLink compareSlug={comparison.slug} />

      <ConversionFunnelTracker slug={slug} category={comparison.category || "general"} />
    </>
  );
}

function FreshnessFooter({ metadata }: { metadata: { updatedAt: string; isHumanReviewed: boolean; isAutoGenerated: boolean } }) {
  const updatedLabel = new Date(metadata.updatedAt).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
      <div className="bg-surface-alt/60 border border-border rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        {/* Freshness */}
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <svg className="w-3.5 h-3.5 flex-shrink-0 text-text-secondary/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>
            Last updated <time dateTime={metadata.updatedAt} className="font-medium text-text">{updatedLabel}</time>
          </span>
        </div>

        {/* Trust badges row */}
        <div className="flex items-center gap-2 flex-wrap">
          {metadata.isHumanReviewed && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
              <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Human reviewed
            </span>
          )}
          {metadata.isAutoGenerated && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
              <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              AI-assisted
            </span>
          )}
          <a
            href="/how-we-write-verdicts"
            className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary/70 hover:text-primary-600 transition-colors"
          >
            Our methodology
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
