import type { MetadataRoute } from "next";
import { CATEGORIES, CATEGORY_SUBCATEGORIES } from "@/lib/utils/constants";
import { listBlogArticles } from "@/lib/services/blog-generator";
import { isRedirectedBlogSlug } from "@/lib/redirects/blog-redirects";
import { isNoindexBlogSlug } from "@/lib/redirects/blog-noindex";
import { findRepoBlogOverride } from "@/lib/data/nba-season-preview-blog";
import { getReviewCategories, getReviewedEntities } from "@/lib/services/review-service";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { GUIDE_CONFIG } from "@/lib/data/guides";
import { BEST_CONFIG } from "@/lib/data/best-entries";
import { getPrisma } from "@/lib/db/prisma";
import { canonicalComparisonWhere, CANONICAL_COMPARISON_COUNT_FALLBACK } from "@/lib/db/canonical-comparisons";
import { sitemapEntityWhere } from "@/lib/seo/sitemap-entity-where";
import { isDegenerateComparisonSlug, isCleanSlug } from "@/lib/utils/slugify";
import { listEditorialCompareSitemapEntries } from "@/lib/data/editorial-compares";
import { latestEditorialUpdatedAt } from "@/lib/data/editorial-compares/listing";
import { LAST_UPDATED as BROWSER_COMPARISON_LAST_UPDATED } from "@/app/browser-comparison-2026/last-updated";
import { LAST_UPDATED as LLM_COMPARISONS_LAST_UPDATED } from "@/app/llm-comparisons/last-updated";
import { LAST_UPDATED as PASSWORD_MANAGER_LAST_UPDATED } from "@/app/password-manager-comparison/last-updated";
import { isRedirectedBestSlug } from "@/lib/redirects/best-redirects";
import { hasHandBuiltAlternatives } from "@/lib/seo/hand-built-alternatives";
import { isThinCompareNoindex } from "@/lib/seo/thin-compare-noindex";
import { IDLE_ALTERNATIVES_NOINDEX } from "@/lib/seo/alternatives-noindex.generated";
import { PRIVACY_MODIFIED, COOKIE_POLICY_MODIFIED, PARTNERSHIPS_MODIFIED } from "@/lib/seo/content-dates";

function repoOverrideUpdatedAt(slug: string): string | undefined {
  const updatedAt = findRepoBlogOverride(slug)?.updatedAt;
  return updatedAt ? new Date(updatedAt).toISOString() : undefined;
}

function comparisonOgImageUrl(title: string, entityA: string, entityB: string, category: string): string {
  return (
    `${SITE_URL}/api/og` +
    `?title=${encodeURIComponent(title)}` +
    `&a=${encodeURIComponent(entityA)}` +
    `&b=${encodeURIComponent(entityB)}` +
    `&cat=${encodeURIComponent(category)}` +
    `&type=comparison`
  );
}

const SITE_URL = "https://www.aversusb.net";
const MAX_URLS_PER_SITEMAP = 5000; // conservative limit (Google allows 50k)

/**
 * Sitemap index generator — Next.js calls this to build a sitemap index
 * that splits URLs across multiple sub-sitemaps.
 *
 * IDs: 0 = static+categories, 1 = comparisons, 2 = entities+alternatives,
 *      3 = blog, 4 = reviews
 */
export async function generateSitemaps() {
  return [
    { id: 0 }, // static + categories + subcategories
    { id: 1 }, // comparisons
    { id: 2 }, // entities + alternatives
    { id: 3 }, // blog
    { id: 4 }, // reviews
  ];
}

export default async function sitemap({
  id,
}: {
  id: number | string;
}): Promise<MetadataRoute.Sitemap> {
  // Next.js 15 may pass id as a string from URL params; normalize to number
  const numId = Number(id);

  // ── Sitemap 0: Static + Category pages ──
  if (numId === 0) {
    // All lastmod values use real content timestamps or stable hand-authored dates.
    // Using `new Date()` (build-time "now") causes every redeploy to signal false
    // freshness, burning Googlebot crawl budget on unchanged pages.
    // HB384-385: FAQPage schema added to all 5 legal pages — bump lastmod to signal freshness
    const LEGAL_DATE = "2026-07-11";
    // HB371: blog interactionStatistic (ReadAction viewCount) + llms.txt refresh (2026-07-10)
    // HB-DAN1578: dateModified/contentReferenceTime freshness sweep across 17 pages (2026-07-11)
    const ABOUT_DATE = "2026-07-11";
    const STUDIES_DATE = "2026-07-11";
    const COMPARISONS_DATE = "2026-07-11";
    // HB-DAN1578: calculator tools — WebPage+speakable+potentialAction added (2026-07-12)
    const TOOLS_DATE = "2026-07-12";
    // Alternatives pages: dateModified/contentReferenceTime updated to 2026-07-11
    const ALTERNATIVES_DATE = "2026-07-11";
    const FAQ_DATE = "2026-07-11";
    const CHANGELOG_DATE = "2026-07-11";

    // Derive dynamic-page lastmod from the most recently updated published content.
    // One cheap findFirst per content type — avoids N+1 per-category queries.
    let maxComparisonDate = COMPARISONS_DATE;
    let maxReviewDate = "2026-06-01";
    try {
      const prisma = getPrisma();
      if (prisma) {
        const [latestComparison, latestReview] = await Promise.all([
          prisma.comparison.findFirst({
            where: canonicalComparisonWhere(),
            select: { updatedAt: true },
            orderBy: { updatedAt: "desc" },
          }),
          prisma.reviewAggregation.findFirst({
            select: { lastAggregatedAt: true },
            orderBy: { lastAggregatedAt: "desc" },
          }),
        ]);
        if (latestComparison) maxComparisonDate = latestComparison.updatedAt.toISOString();
        if (latestReview) maxReviewDate = latestReview.lastAggregatedAt.toISOString();
      }
    } catch {
      // fall back to fixed dates
    }

    // ROO-453: the homepage, /trending and the /compare hub list the newest
    // in-repo editorial compares, so their content date is the later of the
    // newest DB compare and the newest editorial compare.
    const editorialDate = latestEditorialUpdatedAt();
    const listingDate =
      editorialDate && Date.parse(editorialDate) > Date.parse(maxComparisonDate) ? editorialDate : maxComparisonDate;

    const staticPages: MetadataRoute.Sitemap = [
      { url: SITE_URL, lastModified: listingDate, changeFrequency: "daily", priority: 1.0 },
      { url: `${SITE_URL}/compare`, lastModified: editorialDate ?? COMPARISONS_DATE, changeFrequency: "daily", priority: 0.9 },
      { url: `${SITE_URL}/trending`, lastModified: listingDate, changeFrequency: "daily", priority: 0.9 },
      { url: `${SITE_URL}/about`, lastModified: ABOUT_DATE, changeFrequency: "monthly", priority: 0.5 },
      { url: `${SITE_URL}/contact`, lastModified: ABOUT_DATE, changeFrequency: "monthly", priority: 0.4 },
      { url: `${SITE_URL}/partnerships`, lastModified: PARTNERSHIPS_MODIFIED, changeFrequency: "monthly", priority: 0.5 },
      { url: `${SITE_URL}/search`, lastModified: maxComparisonDate, changeFrequency: "weekly", priority: 0.6 },
      { url: `${SITE_URL}/developers`, lastModified: ABOUT_DATE, changeFrequency: "monthly", priority: 0.6 },
      { url: `${SITE_URL}/connectors`, lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.6 },
      { url: `${SITE_URL}/reviews`, lastModified: maxReviewDate, changeFrequency: "weekly", priority: 0.7 },
      { url: `${SITE_URL}/feed`, lastModified: maxComparisonDate, changeFrequency: "daily", priority: 0.3 },
      { url: `${SITE_URL}/changelog`, lastModified: CHANGELOG_DATE, changeFrequency: "weekly", priority: 0.5 },
      { url: `${SITE_URL}/privacy`, lastModified: PRIVACY_MODIFIED, changeFrequency: "yearly", priority: 0.2 },
      { url: `${SITE_URL}/terms`, lastModified: LEGAL_DATE, changeFrequency: "yearly", priority: 0.2 },
      { url: `${SITE_URL}/disclaimer`, lastModified: LEGAL_DATE, changeFrequency: "yearly", priority: 0.2 },
      { url: `${SITE_URL}/acceptable-use`, lastModified: LEGAL_DATE, changeFrequency: "yearly", priority: 0.2 },
      { url: `${SITE_URL}/cookie-policy`, lastModified: COOKIE_POLICY_MODIFIED, changeFrequency: "yearly", priority: 0.2 },
      { url: `${SITE_URL}/site-map`, lastModified: maxComparisonDate, changeFrequency: "daily", priority: 0.6 },
      { url: `${SITE_URL}/studies`, lastModified: STUDIES_DATE, changeFrequency: "weekly", priority: 0.7 },
      { url: `${SITE_URL}/studies/most-compared-brands-2026`, lastModified: STUDIES_DATE, changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/studies/b2b-saas-comparison-report-2026`, lastModified: STUDIES_DATE, changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/studies/investing-comparison-report-2026`, lastModified: STUDIES_DATE, changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/studies/streaming-prices-december-2026`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.8 },
      { url: `${SITE_URL}/corrections`, lastModified: "2026-12-03", changeFrequency: "weekly", priority: 0.5 },
      // Curated comparison landing pages
      { url: `${SITE_URL}/llm-comparisons`, lastModified: LLM_COMPARISONS_LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/llm-comparisons/methodology`, lastModified: COMPARISONS_DATE, changeFrequency: "monthly", priority: 0.6 },
      { url: `${SITE_URL}/browser-comparison-2026`, lastModified: BROWSER_COMPARISON_LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/browser-comparison-2026/methodology`, lastModified: COMPARISONS_DATE, changeFrequency: "monthly", priority: 0.6 },
      { url: `${SITE_URL}/password-manager-comparison`, lastModified: PASSWORD_MANAGER_LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/password-manager-comparison/methodology`, lastModified: COMPARISONS_DATE, changeFrequency: "monthly", priority: 0.6 },
      { url: `${SITE_URL}/probability-vs-statistics`, lastModified: "2026-07-30", changeFrequency: "monthly", priority: 0.8 },
      { url: `${SITE_URL}/q1-2026-ai-battles`, lastModified: "2026-06-12", changeFrequency: "monthly", priority: 0.8 },
      { url: `${SITE_URL}/how-we-write-verdicts`, lastModified: "2026-07-10", changeFrequency: "monthly", priority: 0.5 },
      { url: `${SITE_URL}/facts`, lastModified: "2026-11-20", changeFrequency: "monthly", priority: 0.5 },
      { url: `${SITE_URL}/who-is-this-for`, lastModified: ABOUT_DATE, changeFrequency: "monthly", priority: 0.5 },
      { url: `${SITE_URL}/requests`, lastModified: ABOUT_DATE, changeFrequency: "weekly", priority: 0.5 },
      { url: `${SITE_URL}/pricing`, lastModified: "2026-08-23", changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/archive`, lastModified: maxComparisonDate, changeFrequency: "daily", priority: 0.6 },
      // Hub index pages — targets of breadcrumb JSON-LD across the site
      { url: `${SITE_URL}/category`, lastModified: maxComparisonDate, changeFrequency: "weekly", priority: 0.7 },
      { url: `${SITE_URL}/entity`, lastModified: maxComparisonDate, changeFrequency: "weekly", priority: 0.6 },
      { url: `${SITE_URL}/best`, lastModified: maxComparisonDate, changeFrequency: "weekly", priority: 0.7 },
      { url: `${SITE_URL}/authors`, lastModified: ABOUT_DATE, changeFrequency: "monthly", priority: 0.5 },
      // Author page
      { url: `${SITE_URL}/authors/daniel-rozin`, lastModified: "2026-07-11", changeFrequency: "monthly", priority: 0.5 },
      // FAQ competitor comparison pages
      { url: `${SITE_URL}/faq/comparison-sites`, lastModified: FAQ_DATE, changeFrequency: "monthly", priority: 0.7 },
      { url: `${SITE_URL}/faq/diffen`, lastModified: FAQ_DATE, changeFrequency: "monthly", priority: 0.6 },
      { url: `${SITE_URL}/faq/g2-reviews`, lastModified: FAQ_DATE, changeFrequency: "monthly", priority: 0.6 },
      { url: `${SITE_URL}/faq/versus-com`, lastModified: FAQ_DATE, changeFrequency: "monthly", priority: 0.6 },
      // Static blog article pages (hand-authored, not in DB)
      { url: `${SITE_URL}/blog/best-ai-assistant-2026`, lastModified: "2026-06-13", changeFrequency: "monthly", priority: 0.85 },
      { url: `${SITE_URL}/blog/best-cloud-platform-2026`, lastModified: "2026-06-27", changeFrequency: "monthly", priority: 0.85 },
      // Interactive calculator tools (WebApplication + FAQPage schema)
      { url: `${SITE_URL}/tools/roi-calculator`, lastModified: TOOLS_DATE, changeFrequency: "monthly", priority: 0.8 },
      { url: `${SITE_URL}/tools/loan-payoff-calculator`, lastModified: TOOLS_DATE, changeFrequency: "monthly", priority: 0.8 },
      { url: `${SITE_URL}/tools/days-between-dates`, lastModified: TOOLS_DATE, changeFrequency: "monthly", priority: 0.8 },
      // Static alternatives landing pages (high-traffic curated)
      { url: `${SITE_URL}/alternatives/chatgpt`, lastModified: ALTERNATIVES_DATE, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/alternatives/figma`, lastModified: ALTERNATIVES_DATE, changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/alternatives/zoom`, lastModified: ALTERNATIVES_DATE, changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/alternatives/slack`, lastModified: ALTERNATIVES_DATE, changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/alternatives/notion`, lastModified: ALTERNATIVES_DATE, changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/alternatives/nordvpn`, lastModified: ALTERNATIVES_DATE, changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/alternatives/canva`, lastModified: ALTERNATIVES_DATE, changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/alternatives/grammarly`, lastModified: ALTERNATIVES_DATE, changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/alternatives/google-workspace`, lastModified: "2026-07-11", changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/alternatives/monday`, lastModified: "2026-12-30", changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/alternatives/salesforce`, lastModified: "2026-07-11", changeFrequency: "weekly", priority: 0.8 },
      { url: `${SITE_URL}/alternatives/onenote`, lastModified: "2026-11-19", changeFrequency: "weekly", priority: 0.8 },
    ];

    const categoryPages: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
      url: `${SITE_URL}/category/${cat.slug}`,
      lastModified: maxComparisonDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

    const subcategoryPages: MetadataRoute.Sitemap = Object.entries(CATEGORY_SUBCATEGORIES).flatMap(
      ([catSlug, subs]) =>
        subs.map((sub) => ({
          url: `${SITE_URL}/category/${catSlug}/${sub.slug}`,
          lastModified: maxComparisonDate,
          changeFrequency: "weekly" as const,
          priority: 0.85,
        }))
    );

    const hubPages: MetadataRoute.Sitemap = Object.keys(HUB_CONFIG).map((slug) => ({
      url: `${SITE_URL}/hub/${slug}`,
      lastModified: maxComparisonDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));

    const guidePages: MetadataRoute.Sitemap = [
      {
        url: `${SITE_URL}/guides`,
        lastModified: "2026-07-11",
        changeFrequency: "weekly" as const,
        priority: 0.85,
      },
      ...Object.keys(GUIDE_CONFIG).map((slug) => ({
        url: `${SITE_URL}/guides/${slug}`,
        lastModified: "2026-07-11",
        changeFrequency: "weekly" as const,
        priority: 0.88,
      })),
    ];

    const staticBestSlugs = new Set(Object.keys(BEST_CONFIG));
    const bestPages: MetadataRoute.Sitemap = Object.keys(BEST_CONFIG).map((slug) => ({
      url: `${SITE_URL}/best/${slug}`,
      lastModified: COMPARISONS_DATE,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));

    try {
      const prisma = getPrisma();
      if (prisma) {
        const dbBestPages = await prisma.bestPage.findMany({
          where: { status: "published" },
          select: { slug: true, updatedAt: true },
        });
        for (const page of dbBestPages) {
          if (!staticBestSlugs.has(page.slug) && !isRedirectedBestSlug(page.slug)) {
            bestPages.push({
              url: `${SITE_URL}/best/${page.slug}`,
              lastModified: page.updatedAt,
              changeFrequency: "weekly" as const,
              priority: 0.85,
            });
          }
        }
      }
    } catch {
      // DB unavailable — static pages already included
    }

    return [...staticPages, ...categoryPages, ...subcategoryPages, ...hubPages, ...guidePages, ...bestPages];
  }

  // ── Sitemap 1: Comparison pages ──
  // Uses a direct Prisma query (not getAllSitemapData) so we can select entity
  // names for OG image URL construction. Next.js 15 supports `images: string[]`
  // on sitemap entries, which tells Google Images / AI visual crawlers the
  // primary image for each comparison without requiring a separate image sitemap
  // fetch. The dedicated /sitemap/images.xml remains in the index for crawlers
  // that process image sitemaps independently.
  if (numId === 1) {
    const toEntry = (
      slug: string,
      title: string,
      category: string,
      lastModified: Date | string,
      entityA: string,
      entityB: string
    ) => {
      const imageUrl = comparisonOgImageUrl(title, entityA, entityB, category);
      return {
        url: `${SITE_URL}/compare/${slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.9,
        images: [imageUrl],
      };
    };

    // ROO-453: an in-repo editorial pack is the whole page even when a DB row
    // shares its slug (mergeEditorialEnrichment), so its lastmod is the
    // pack's own content date, not the row's updatedAt.
    const editorialRows = listEditorialCompareSitemapEntries();
    const editorialLastModified = new Map(editorialRows.map((row) => [row.slug, row.lastModified]));

    const editorialFallback = () =>
      editorialRows
        .filter((row) => isCleanSlug(row.slug) && !isDegenerateComparisonSlug(row.slug) && !isThinCompareNoindex(row.slug))
        .map((row) =>
          toEntry(row.slug, row.title, row.category, row.lastModified, row.entityA, row.entityB)
        );

    try {
      const prisma = getPrisma();
      if (!prisma) return editorialFallback();

      // DAN-2067: canonicalComparisonWhere, not `status: "published"` — 22 published
      // rows are redirect sources that 308 at the edge, and we were submitting them
      // to Google as pages.
      const rows = await prisma.comparison.findMany({
        where: canonicalComparisonWhere(),
        select: {
          slug: true,
          title: true,
          category: true,
          updatedAt: true,
          entities: {
            select: {
              position: true,
              entity: { select: { name: true } },
            },
            orderBy: { position: "asc" },
            take: 2,
          },
        },
        orderBy: { viewCount: "desc" },
        take: MAX_URLS_PER_SITEMAP,
      });

      const seen = new Set<string>();
      const entries = rows
        .filter((row) => isCleanSlug(row.slug) && !isDegenerateComparisonSlug(row.slug) && !isThinCompareNoindex(row.slug))
        .map((row) => {
          seen.add(row.slug);
          const entityA = row.entities[0]?.entity.name ?? "";
          const entityB = row.entities[1]?.entity.name ?? entityA;
          return toEntry(
            row.slug,
            row.title,
            row.category ?? "",
            editorialLastModified.get(row.slug) || row.updatedAt,
            entityA,
            entityB
          );
        });

      // ROO-27: include reviewed editorial compares that are not yet a published row.
      for (const extra of editorialFallback()) {
        const slug = extra.url.replace(`${SITE_URL}/compare/`, "");
        if (seen.has(slug)) continue;
        entries.push(extra);
      }

      return entries;
    } catch {
      return editorialFallback();
    }
  }

  // ── Sitemap 2: Entity + Alternatives pages ──
  //
  // DAN-2551: the original query returned ALL 3,243 entities with no filter,
  // including 858 in status="draft" and 1,972 published entities with zero
  // canonical comparisons. That submitted ~6,486 thin-content URLs to Google —
  // the same scaled-content footprint the June 2026 spam update demoted (DAN-1799).
  //
  // Fix: only emit entity and alternatives pages for entities that:
  //   (a) have status="published", AND
  //   (b) have ≥1 canonical comparison (published + not a redirect source).
  //
  // This drops sitemap 2 from ~5,000 (after .slice) to ~826 URLs (413 entities × 2),
  // which is the honest set of entity pages that actually have content to show.
  //
  // The .slice(0, MAX_URLS_PER_SITEMAP) also silently truncated 1,486 alternatives
  // pages out of the sitemap while leaving them as live 200s — a crawl budget leak
  // caught during this audit. The new query is small enough that truncation doesn't
  // apply; all canonical entity+alternatives pages now fit in one sitemap.
  if (numId === 2) {
    try {
      const prisma = getPrisma();
      if (!prisma) return [];

      // Entities that have at least one canonical comparison.
      // The `comparisonsA` relation is "ComparisonEntity where this entity is
      // position A or linked to the comparison" — cross-check: the entity model
      // uses a junction table via ComparisonEntity; comparisonsA covers all
      // comparisons this entity participates in regardless of A/B position.
      const entities = await prisma.entity.findMany({
        where: sitemapEntityWhere(),
        select: { slug: true, name: true, updatedAt: true },
        orderBy: { id: "asc" },
        take: MAX_URLS_PER_SITEMAP,
      });

      const entityPages: MetadataRoute.Sitemap = entities.map((e) => ({
        url: `${SITE_URL}/entity/${e.slug}`,
        lastModified: e.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.7,
        images: [`${SITE_URL}/api/og?title=${encodeURIComponent(e.name)}&type=entity`],
      }));

      // Noindexed idle alternatives pages stay out of the sitemap (see the generated list).
      const alternativesPages: MetadataRoute.Sitemap = entities
        .filter((e) => !hasHandBuiltAlternatives(e.slug) && !IDLE_ALTERNATIVES_NOINDEX.has(e.slug))
        .map((e) => ({
        url: `${SITE_URL}/alternatives/${e.slug}`,
        lastModified: e.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.6,
        images: [`${SITE_URL}/api/og?title=${encodeURIComponent(e.name)}&type=entity`],
      }));

      // No .slice() needed: with ≥1-comparison filter, the total is well under 5,000.
      // Both entity and alternatives pages for the same entity go into the same
      // sitemap so Googlebot sees the complete picture in one fetch.
      return [...entityPages, ...alternativesPages];
    } catch {
      return [];
    }
  }

  // ── Sitemap 3: Blog pages ──
  if (numId === 3) {
    let maxBlogDate = "2026-06-01";
    try {
      const prisma = getPrisma();
      if (prisma) {
        const latest = await prisma.blogArticle.findFirst({
          where: { status: "published" },
          select: { updatedAt: true },
          orderBy: { updatedAt: "desc" },
        });
        if (latest) maxBlogDate = latest.updatedAt.toISOString();
      }
    } catch {
      // fall back to fixed date
    }

    const blogListPage: MetadataRoute.Sitemap = [
      { url: `${SITE_URL}/blog`, lastModified: maxBlogDate, changeFrequency: "daily", priority: 0.8 },
    ];

    let blogArticlePages: MetadataRoute.Sitemap = [];
    try {
      const { articles } = await listBlogArticles({ limit: MAX_URLS_PER_SITEMAP, status: "published" });
      // Redirect sources (same-intent clusters folded into one survivor) are not pages,
      // and noindexed posts (Dec 2026 triage) don't belong in a sitemap.
      blogArticlePages = articles
        .filter((article) => !isRedirectedBlogSlug(article.slug) && !isNoindexBlogSlug(article.slug))
        .map((article) => ({
        url: `${SITE_URL}/blog/${article.slug}`,
        // Repo overrides (ROO-235 refreshes) are what readers see; their
        // updatedAt, not the stale DB row's, is the page's last change.
        lastModified: repoOverrideUpdatedAt(article.slug)
          ?? (article.updatedAt
          ? new Date(article.updatedAt).toISOString()
          : article.publishedAt
            ? new Date(article.publishedAt).toISOString()
            : article.createdAt
              ? new Date(article.createdAt).toISOString()
              : maxBlogDate),
        changeFrequency: "weekly" as const,
        priority: 0.7,
        images: [`${SITE_URL}/api/og?title=${encodeURIComponent(article.title)}&type=blog`],
      }));
    } catch {
      // Blog articles unavailable — skip
    }

    return [...blogListPage, ...blogArticlePages];
  }

  // ── Sitemap 4: Review pages ──
  if (numId === 4) {
    let maxReviewDate = "2026-06-01";
    try {
      const prisma = getPrisma();
      if (prisma) {
        const latest = await prisma.reviewAggregation.findFirst({
          select: { lastAggregatedAt: true },
          orderBy: { lastAggregatedAt: "desc" },
        });
        if (latest) maxReviewDate = latest.lastAggregatedAt.toISOString();
      }
    } catch {
      // fall back to fixed date
    }

    let reviewCategoryPages: MetadataRoute.Sitemap = [];
    try {
      const reviewCats = await getReviewCategories();
      reviewCategoryPages = reviewCats.map((cat) => ({
        url: `${SITE_URL}/reviews/category/${cat.slug}`,
        lastModified: maxReviewDate,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }));
    } catch {
      // Review categories unavailable — skip
    }

    let reviewEntityPages: MetadataRoute.Sitemap = [];
    try {
      const { entities: reviewedEntities } = await getReviewedEntities({ limit: MAX_URLS_PER_SITEMAP });
      reviewEntityPages = reviewedEntities.map((entity) => ({
        url: `${SITE_URL}/reviews/${entity.slug}`,
        lastModified: entity.reviewAggregation?.lastAggregatedAt
          ? new Date(entity.reviewAggregation.lastAggregatedAt).toISOString()
          : maxReviewDate,
        changeFrequency: "weekly" as const,
        priority: 0.75,
        images: [`${SITE_URL}/api/og?title=${encodeURIComponent(entity.name)}&type=review`],
      }));
    } catch {
      // Review entities unavailable — skip
    }

    return [...reviewCategoryPages, ...reviewEntityPages];
  }

  return [];
}
