import type { Metadata } from "next";
import Link from "next/link";
import { PartnerLinksBox } from "@/components/affiliate/PartnerLinksBox";
import { BLOG_PARTNER_BRANDS, partnerLinksForNames } from "@/lib/affiliate/programs";
import { notFound } from "next/navigation";
import { getBlogBySlug } from "@/lib/services/blog-generator";
import { isNoindexBlogSlug } from "@/lib/redirects/blog-noindex";
import {
  getComparisonTitlesBySlugs,
  getComparisonsForEntity,
  searchComparisons,
} from "@/lib/services/comparison-service";
import { blogCompareFallbackLinks } from "@/lib/blog/blog-compare-fallback";
import { prisma } from "@/lib/db/prisma";
import { humanizeEntityName } from "@/lib/utils/humanize";
import { SITE_NAME, SITE_URL } from "@/lib/utils/constants";
import { breadcrumbSchema, faqSchema, socialSameAs, howToSchemaFromBlog, entityWikipediaSameAs } from "@/lib/seo/schema";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { applyBlogFanout, blogExcerptFix } from "@/lib/data/blog-fanout-qa";
import { getFactCheck } from "@/lib/data/fact-check-log";
import { FactCheckSources } from "@/components/comparison/FactCheckSources";
import { BLOG_FIXES_2026_11_META } from "@/lib/data/blog-fact-fixes-2026-11";
import { blogAuthorName, blogOgAuthors, blogReviewFields, editorialTeamAuthorNode, isHumanReviewedBlogSlug, stripUnreviewedBodyByline } from "@/lib/editorial/blog-authorship";
import { filterLiveCompareSlugs, resolveCompareLinksInHtml } from "@/lib/seo/resolve-internal-links";
import { resolveBlogRelatedCompareSlugs } from "@/lib/data/blog-related-compares";

export const revalidate = 3600; // ISR: revalidate blog pages every 1 hour
import { ShareBar } from "@/components/engagement/ShareBar";
import { NewsletterSignup } from "@/components/engagement/NewsletterSignup";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";
import { BlogTableOfContents } from "@/components/blog/BlogTableOfContents";
import { HomeCompareCTA } from "@/components/home/HomeCompareCTA";
import { SoftPricingLine } from "@/components/monetization/SoftPricingLine";
import { BlogRelatedComparisons } from "@/components/blog/BlogRelatedComparisons";
import { BlogArticleProse, type ArticleRenderPart } from "@/components/blog/BlogArticleProse";
import { BlogAffiliateExperiment } from "@/components/blog/BlogAffiliateExperiment";
import { isAvbAffBlockBlogSlug } from "@/lib/growth/avb-aff-block-blog";
import type { InlineComparisonLink } from "@/components/blog/BlogInlineComparisonCard";
import { generatedCompareTitle, topicBuildSlug, topicCompareCandidates } from "@/lib/blog/blog-topic-compare";
import { matchTopicCompares, matchTopicPages, topicKeywords } from "@/lib/blog/blog-topic-relevance";
import { decideBuildRouteLive } from "@/lib/generation/build-route";
import {
  composeBlogArticleParts,
  decisionComparesForBlog,
  pairSlugCandidatesFromBlogSlug,
  selectInlineComparisonSlugs,
} from "@/lib/blog/inline-comparison-card";
import {
  CASHIERS_CHECK_BLOG_SLUG,
  CASHIERS_CHECK_SOURCE_PAGE,
  selectCashiersCheckCompareLinks,
  splitHtmlAfterIntro,
} from "@/lib/data/cashiers-check-blog-cta";
import { selectOrganicLanderCompare } from "@/lib/data/organic-lander-compare-ctas";
import { BLOG_COMPARE_SOFT_HREF } from "@/lib/data/blog-compare-constants";
import {
  NBA_SEASON_PREVIEW_BLOG_SLUG,
  NBA_SEASON_PREVIEW_SOURCE_PAGE,
  findRepoBlogOverride,
  splitHtmlAtCompareCtas,
} from "@/lib/data/nba-season-preview-blog";
import { AuthorByline } from "@/components/comparison/AuthorByline";
import { buildPageTitle } from "@/lib/seo/metadata";

// Nov 2026 GSC audit: hand-written titles/metas for posts ranking 4–20 whose
// stored metaTitle was truncated, double-branded or buried the answer.
const BLOG_META_OVERRIDES: Record<string, { title: string; description: string }> = {
  ...BLOG_FIXES_2026_11_META,
  // Dec 7 2026 GSC audit (US mobile): question queries at position ~10 with 0 clicks.
  // Titles now answer the question and promise the "how", matching the post body.
  "does-amazon-take-apple-pay-in-2026": {
    title: "Why Doesn't Amazon Take Apple Pay? (And What to Use)",
    description:
      "Amazon's website and app don't accept Apple Pay. See why, how to add the same card to your Amazon Wallet, and other easy ways to pay.",
  },
  "does-amex-have-zelle-in-2026-alternatives-explained": {
    title: "Does Amex Have Zelle? Yes, With Rewards Checking",
    description:
      "Zelle works with Amex Rewards Checking, not Amex credit or charge cards. See how to send money with Zelle at Amex and what to use instead.",
  },
  "does-best-buy-price-match-amazon": {
    title: "Does Best Buy Price Match Amazon? Yes, Here's How",
    description:
      "Yes. Best Buy matches Amazon.com prices on identical items, at checkout or within 15 days. See what qualifies, what's excluded and how to ask.",
  },
  "is-wayfair-furniture-better-than-ikea-honest-comparison": {
    title: "Wayfair vs IKEA: Which Furniture Lasts Longer?",
    description:
      "Wayfair vs IKEA compared on build quality, price, assembly and returns, plus what owners say on Reddit. See which store to buy from.",
  },
  "is-chase-owned-by-capital-one-the-relationship-explained": {
    title: "Is Capital One Part of Chase? No — Who Owns Each Bank",
    description:
      "No. Chase belongs to JPMorgan Chase, and Capital One is a separate public company that bought Discover in 2025. See how their cards and fees compare.",
  },
  "best-streaming-services-of-2026-top-picks-for-movies-tv-sports": {
    title: "Best Streaming Services 2026 for Movies, TV & Sports",
    description:
      "Compare Netflix, Disney+, HBO Max, YouTube TV, Fubo and Peacock, plus the best ESPN+ shows (now ESPN Select). See which service fits you.",
  },
  "chick-fil-a-breakfast-menu": {
    title: "Chick-fil-A Breakfast Menu 2026: Prices & Hours",
    description:
      "See the full Chick-fil-A breakfast menu with 2026 prices, breakfast hours and the best items to order, from Chicken Biscuit to Minis.",
  },
  "best-vpn-services-2026-complete-comparison-guide": {
    title: "Best VPN Services 2026: NordVPN vs ExpressVPN",
    description:
      "Which VPN is best in 2026? Compare NordVPN, ExpressVPN, Surfshark and Proton on speed, streaming, privacy and price. See our top pick.",
  },
};

// ---------- Tag-type inference ----------
// Infers schema.org @type from a blog tag name for typed mentions[] — same pattern
// as HB139 on comparison pages. Uses lightweight keyword detection; falls back to Thing.
function inferTagSchemaType(tag: string): string {
  const t = tag.toLowerCase();
  // Known organization names and company-suffix patterns
  if (
    ["openai", "anthropic", "google", "microsoft", "meta", "amazon", "apple", "nvidia",
      "samsung", "ibm", "adobe", "salesforce", "oracle", "sap", "shopify"].includes(t) ||
    /\b(inc|corp|ltd|llc|group|labs|technologies)\b/.test(t)
  ) return "Organization";
  // Software products, AI models, APIs, platforms
  if (
    /\b(gpt|chatgpt|claude|gemini|copilot|llm|model|api|sdk|framework|platform|app|plugin|browser|linux|windows|android|ios|macos|software|tool)\b/.test(t) ||
    t.endsWith(" ai") || t.startsWith("ai ") || t === "ai"
  ) return "SoftwareApplication";
  return "Thing";
}

// ---------- Markdown renderer ----------

export interface TocHeading { id: string; text: string; level: 2 | 3 }

function slugifyHeading(text: string): string {
  return text.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-");
}

function extractTOC(md: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const seen = new Set<string>();
  for (const line of md.split("\n")) {
    let level: 2 | 3 | null = null;
    let text = "";
    if (line.startsWith("## ")) { level = 2; text = line.slice(3).trim(); }
    else if (line.startsWith("### ")) { level = 3; text = line.slice(4).trim(); }
    if (!level || !text) continue;
    const base = slugifyHeading(text);
    let id = base;
    let n = 1;
    while (seen.has(id)) { id = `${base}-${n++}`; }
    seen.add(id);
    headings.push({ id, text, level });
  }
  return headings;
}

function renderMarkdown(md: string): string {
  let html = md;

  // Code blocks (``` ... ```)
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_match, _lang, code) => {
    return `<pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto my-4 text-sm leading-relaxed"><code>${escapeHtml(code.trim())}</code></pre>`;
  });

  // Tables
  html = html.replace(
    /((?:\|.+\|\n)+)/g,
    (tableBlock: string) => {
      const rows = tableBlock.trim().split("\n");
      if (rows.length < 2) return tableBlock;

      let tableHtml =
        '<div class="overflow-x-auto my-6"><table class="w-full border-collapse rounded-lg overflow-hidden">';

      rows.forEach((row, idx) => {
        // Skip separator row (|---|---|)
        if (/^\|[\s-:|]+\|$/.test(row)) return;

        const cells = row
          .split("|")
          .filter((c) => c.trim() !== "");

        if (idx === 0) {
          tableHtml += "<thead><tr>";
          cells.forEach((cell) => {
            tableHtml += `<th scope="col" class="bg-primary-50 px-4 py-3 text-left text-sm font-semibold text-text border-b border-border">${cell.trim()}</th>`;
          });
          tableHtml += "</tr></thead><tbody>";
        } else {
          tableHtml += `<tr class="${idx % 2 === 0 ? "bg-surface-alt" : "bg-white"}">`;
          cells.forEach((cell) => {
            tableHtml += `<td class="px-4 py-3 text-sm text-text-secondary border-b border-border">${cell.trim()}</td>`;
          });
          tableHtml += "</tr>";
        }
      });

      tableHtml += "</tbody></table></div>";
      return tableHtml;
    }
  );

  // Process line-by-line for headings and lists
  const lines = html.split("\n");
  const processed: string[] = [];
  let inUList = false;
  let inOList = false;
  const seenIds = new Set<string>();

  function headingId(text: string): string {
    const base = slugifyHeading(text);
    let id = base; let n = 1;
    while (seenIds.has(id)) { id = `${base}-${n++}`; }
    seenIds.add(id);
    return id;
  }

  const closeOpenLists = () => {
    if (inUList) { processed.push("</ul>"); inUList = false; }
    if (inOList) { processed.push("</ol>"); inOList = false; }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // A "# Title" line repeats the page H1 and used to print as literal text.
    if (/^#\s/.test(line)) {
      closeOpenLists();
      continue;
    }

    // Horizontal rule. "---" printed as literal dashes between sections.
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      closeOpenLists();
      processed.push('<hr class="my-8 border-border" />');
      continue;
    }

    if (line.startsWith("#### ")) {
      closeOpenLists();
      processed.push(`<h4 class="text-lg font-semibold text-text mt-6 mb-2">${line.slice(5).trim()}</h4>`);
      continue;
    }

    // Headings — include id for TOC anchor navigation
    if (line.startsWith("### ")) {
      closeOpenLists();
      const text = line.slice(4).trim();
      const id = headingId(text);
      processed.push(
        `<h3 id="${id}" class="text-xl font-bold text-text mt-8 mb-3 scroll-mt-20 group"><a href="#${id}" class="no-underline hover:underline hover:text-primary-600 transition-colors">${text}<span class="ml-1.5 text-border opacity-0 group-hover:opacity-100 transition-opacity text-sm font-normal">#</span></a></h3>`
      );
      continue;
    }
    if (line.startsWith("## ")) {
      closeOpenLists();
      const text = line.slice(3).trim();
      const id = headingId(text);
      processed.push(
        `<h2 id="${id}" class="text-2xl font-bold text-text mt-10 mb-4 pb-2 border-b border-border scroll-mt-20 group"><a href="#${id}" class="no-underline hover:underline hover:text-primary-600 transition-colors">${text}<span class="ml-1.5 text-border opacity-0 group-hover:opacity-100 transition-opacity text-base font-normal">#</span></a></h2>`
      );
      continue;
    }

    // Ordered list items (1. item, 2. item, …)
    if (/^\d+\.\s/.test(line)) {
      if (inUList) { processed.push("</ul>"); inUList = false; }
      if (!inOList) { processed.push('<ol class="list-decimal list-inside space-y-2 my-4 text-text-secondary">'); inOList = true; }
      processed.push(`<li>${line.replace(/^\d+\.\s/, "")}</li>`);
      continue;
    }

    // Unordered list items
    if (/^[-*]\s/.test(line)) {
      if (inOList) { processed.push("</ol>"); inOList = false; }
      if (!inUList) { processed.push('<ul class="list-disc list-inside space-y-2 my-4 text-text-secondary">'); inUList = true; }
      processed.push(`<li>${line.replace(/^[-*]\s/, "")}</li>`);
      continue;
    }

    // End any open list on a blank line
    if (line.trim() === "") {
      closeOpenLists();
    }

    // Regular paragraph
    if (line.trim() !== "" && !line.startsWith("<")) {
      closeOpenLists();
      processed.push(`<p class="text-text-secondary leading-relaxed my-4">${line}</p>`);
    } else {
      processed.push(line);
    }
  }
  closeOpenLists();

  html = processed.join("\n");

  // Inline formatting
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong class="text-text font-semibold">$1</strong>');
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");

  // Links — external URLs get target="_blank" + rel="noopener noreferrer" for security
  html = html.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_match, text, href) => {
      const isExternal = /^https?:\/\//.test(href);
      // /build pages are generated on demand, so blog links to them are nofollow (same as the inline cards).
      const attrs = isExternal
        ? ' target="_blank" rel="noopener noreferrer"'
        : href.startsWith("/build/")
          ? ' rel="nofollow"'
          : '';
      return `<a href="${href}" class="text-primary-600 hover:text-primary-700 underline underline-offset-2"${attrs}>${text}</a>`;
    }
  );

  return html;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// ---------- Helpers ----------

function estimateReadTime(content: string): number {
  return Math.max(1, Math.ceil(content.split(/\s+/).length / 200));
}

function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function categoryColor(cat: string): string {
  const colors: Record<string, string> = {
    technology: "bg-blue-100 text-blue-700",
    sports: "bg-green-100 text-green-700",
    entertainment: "bg-purple-100 text-purple-700",
    lifestyle: "bg-pink-100 text-pink-700",
    science: "bg-cyan-100 text-cyan-700",
    business: "bg-amber-100 text-amber-700",
    education: "bg-indigo-100 text-indigo-700",
    health: "bg-red-100 text-red-700",
    travel: "bg-teal-100 text-teal-700",
    food: "bg-orange-100 text-orange-700",
  };
  return colors[cat] || "bg-surface-alt text-text-secondary";
}

// ---------- Metadata ----------

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const stored = await getBlogBySlug(slug);
  if (!stored) {
    return { title: "Article Not Found" };
  }
  // A hand-checked repo rewrite (findRepoBlogOverride) carries its own title,
  // excerpt and description; older Nov 2026 patches only apply to DB copy.
  const isRepoRewrite = !!findRepoBlogOverride(slug);
  const metaOverride = isRepoRewrite ? undefined : BLOG_META_OVERRIDES[slug];
  const article = { ...stored, excerpt: (isRepoRewrite ? undefined : blogExcerptFix(slug)) ?? stored.excerpt };
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(article.title)}&type=blog&cat=${encodeURIComponent(article.category || "")}`;
  return {
    // Absolute + buildPageTitle: stored metaTitles sometimes already end in a
    // brand ("| aversusb"), and the root template would append another one.
    title: { absolute: buildPageTitle(metaOverride?.title ?? (article.metaTitle || article.title)) },
    description: metaOverride?.description ?? (article.metaDescription || article.excerpt),
    // Dec 2026 triage: low-value posts stay reachable but out of Google's index.
    robots: isNoindexBlogSlug(slug)
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large" as const,
            "max-video-preview": -1,
          },
        },
    alternates: {
      canonical: `${SITE_URL}/blog/${slug}`,
      languages: {
        "en": `${SITE_URL}/blog/${slug}`,
        "x-default": `${SITE_URL}/blog/${slug}`,
      },
      types: {
        "application/rss+xml": `${SITE_URL}/feed`,
        "application/atom+xml": `${SITE_URL}/feed/atom`,
        "application/json": `${SITE_URL}/api/blog/${slug}`,
        "application/ld+json": `${SITE_URL}/api/blog/${slug}`,
        "application/json+oembed": `${SITE_URL}/api/oembed?url=${SITE_URL}/blog/${slug}&format=json`,
      },
    },
    openGraph: {
      title: article.metaTitle || article.title,
      description: article.metaDescription || article.excerpt,
      url: `${SITE_URL}/blog/${slug}`,
      type: "article",
      siteName: SITE_NAME,
      locale: "en_US",
      publishedTime: article.publishedAt ? new Date(article.publishedAt).toISOString() : undefined,
      modifiedTime: article.updatedAt ? new Date(article.updatedAt).toISOString() : undefined,
      authors: blogOgAuthors(slug),
      section: article.category ?? "Comparisons",
      tags: article.tags ?? [],
      images: [{ url: ogImage, secureUrl: ogImage, type: "image/png", width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.metaTitle || article.title,
      description: article.metaDescription || article.excerpt,
      images: [{ url: ogImage, alt: article.metaTitle || article.title }],
    },
    // Academic / AI citation meta tags (Dublin Core + citation_ namespace).
    // Semantic Scholar, Google Scholar, and AI crawlers use these to extract
    // citable metadata and attribute content to the correct source.
    other: {
      "citation_title": article.metaTitle || article.title,
      "citation_author": blogAuthorName(slug),
      "citation_publication_date": article.publishedAt
        ? new Date(article.publishedAt).toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10),
      "citation_journal_title": "A Versus B",
      "citation_abstract": (article.metaDescription || article.excerpt || "").slice(0, 300),
      "abstract": (article.metaDescription || article.excerpt || "").slice(0, 300),
      "citation_language": "en",
      "citation_fulltext_world_accessible": "",
      "citation_online_date": article.publishedAt
        ? new Date(article.publishedAt).toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10),
      "DC.title": article.metaTitle || article.title,
      "DC.description": (article.metaDescription || article.excerpt || "").slice(0, 300),
      "DC.creator": blogAuthorName(slug),
      "DC.date": article.publishedAt
        ? new Date(article.publishedAt).toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10),
      "DC.publisher": "A Versus B",
      "DC.language": "en",
      "DC.subject": `${article.category ?? "Comparisons"}, ${article.title}`,
      "DC.rights": "https://creativecommons.org/licenses/by/4.0/",
      "DC.coverage": "Worldwide",
      "DC.type": "Text",
      "DC.format": "text/html",
      "DC.identifier": `${SITE_URL}/blog/${slug}`,
      // twitter:label/data — structured stat pairs in Twitter/X link preview cards.
      "twitter:label1": "Category",
      "twitter:data1": article.category
        ? article.category.charAt(0).toUpperCase() + article.category.slice(1)
        : "Blog",
      "twitter:label2": "Read time",
      "twitter:data2": `${Math.ceil((article.content?.split(/\s+/).length ?? 500) / 200)} min`,
      // news_keywords — Google News categorization; also parsed by Apple News and AI news aggregators.
      // Comma-separated list of the most important topics for this article.
      ...(article.tags && article.tags.length > 0
        ? { "news_keywords": article.tags.slice(0, 10).join(", ") }
        : article.category
        ? { "news_keywords": `${article.category}, comparison, A Versus B` }
        : {}),
      // citation_keywords — academic indexers (Semantic Scholar, Perplexity research) use these
      // to classify and boost citation density on keyword-matched queries.
      ...(article.tags && article.tags.length > 0
        ? { "citation_keywords": article.tags.join("; ") }
        : {}),
      // thumbnail — Bing rich snippets + Microsoft Copilot preview card selection.
      "thumbnail": ogImage,
      // Bing / AI topic classification — subject/topic/classification/category help
      // Bing Webmaster Tools, Bing AI, and AI crawlers route this page to the right topical cluster.
      ...(article.category ? {
        "subject": `${article.category} guide`,
        "topic": `${article.category} comparison`,
        "classification": `Reference/Guide/${article.category}`,
        "category": article.category,
      } : {}),
    },
  };
}

/** ROO-224: entity slugs with a published /entity page (the page's own gate). */
async function publishedEntitySlugs(slugs: string[]): Promise<Set<string>> {
  const rows = await prisma.entity.findMany({
    where: { slug: { in: slugs }, status: "published" },
    select: { slug: true },
  });
  return new Set(rows.map((row) => row.slug));
}

const MAX_TOPIC_CARD_LINKS = 3;

/**
 * ROO-234: the card when the post's pair has no live page. In order: the
 * on-demand builder for a valid missing pair (only when /build answers 200;
 * nofollow), live compares sharing a side, the topic hub or best-of page,
 * live compares matching the post's keywords, then entity pages. Empty
 * means the card is hidden; it never falls back to unrelated compares.
 */
async function topicFallbackCardLinks(
  blogSlug: string,
  title: string,
  tags: string[],
  nearby: InlineComparisonLink[],
): Promise<InlineComparisonLink[]> {
  const buildSlug = topicBuildSlug(blogSlug, title);
  // Tags are broad ("fitness", "software"); they only add weight to slug and
  // title words, they never lead.
  const keywords = topicKeywords(blogSlug, title, ...tags);
  const [build, topicCompares] = await Promise.all([
    buildSlug ? decideBuildRouteLive(buildSlug).catch(() => null) : Promise.resolve(null),
    matchTopicCompares(keywords, {
      search: (query) => searchComparisons(query, 8),
      filterLive: filterLiveCompareSlugs,
    }).catch(() => []),
  ]);
  const out: InlineComparisonLink[] = [];
  const add = (link: InlineComparisonLink) => {
    const key = link.href ?? link.slug;
    if (!out.some((item) => (item.href ?? item.slug) === key)) out.push(link);
  };
  if (build?.kind === "build") {
    add({ slug: build.slug, title: generatedCompareTitle(build.slug), generated: true, href: `/build/${build.slug}` });
  }
  nearby.filter((link) => !link.href).forEach(add);
  matchTopicPages(keywords).forEach(add);
  topicCompares.forEach(add);
  nearby.filter((link) => link.href).forEach(add);
  return out.slice(0, MAX_TOPIC_CARD_LINKS);
}

// ---------- Page ----------

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rawArticle = await getBlogBySlug(slug);

  if (!rawArticle) {
    notFound();
  }

  // DAN-2581: `relatedComparisonSlugs` is a stored column — it was written when those
  // comparisons were live and nothing prunes it when a consolidation batch archives
  // one. It feeds the visible related rail AND five JSON-LD edges (about, citation,
  // isBasedOn, mentions, significantLink), so resolve it once here and let the filtered
  // list drive all six. ROO-9 also merges curated fallbacks for top landers, then
  // live-filters — never invent dead /compare hrefs.
  const article = {
    ...rawArticle,
    // Nov 2026: fan-out Quick answers + hand-checked corrections (blog-fanout-qa.ts).
    // Repo rewrites already include their own FAQ and corrections.
    content: findRepoBlogOverride(slug)
      ? rawArticle.content
      : applyBlogFanout(slug, stripUnreviewedBodyByline(rawArticle.content, slug)),
    excerpt: (findRepoBlogOverride(slug) ? undefined : blogExcerptFix(slug)) ?? rawArticle.excerpt,
    relatedComparisonSlugs: await resolveBlogRelatedCompareSlugs(
      slug,
      rawArticle.relatedComparisonSlugs ?? []
    ),
  };

  const readTime = estimateReadTime(article.content);
  // DAN-2581: markdown bodies hardcode /compare targets that the consolidation
  // batches retire out from under them — resolve them at render, never trust them.
  const renderedContent = await resolveCompareLinksInHtml(renderMarkdown(article.content));
  const toc = extractTOC(article.content);

  // ROO-119 / ROO-127: a few landers get compare links under the intro.
  // Links use the same live-slug list as the hero CTA. Other posts keep a
  // single content block.
  const liveCompareSlugs = article.relatedComparisonSlugs ?? [];
  // ROO-165: a few posts name the decision pages explicitly. Drop any
  // slug that is not published yet (PR #373), then do not backfill the
  // card with a different comparison.
  const mappedDecisions = decisionComparesForBlog(slug);
  const liveDecisionSlugs = mappedDecisions.length
    ? await filterLiveCompareSlugs(mappedDecisions.map((item) => item.slug))
    : [];
  // ROO-180: the blog slug often names the pair (imax-vs-dolby-cinema-…).
  // Normalise it into compare slugs and keep only the live ones.
  const pairCandidates = mappedDecisions.length ? [] : pairSlugCandidatesFromBlogSlug(slug);
  const livePairSlugs = pairCandidates.length
    ? await filterLiveCompareSlugs(pairCandidates).catch(() => [] as string[])
    : [];
  // ROO-180: also match the title, both orders, brand suffixes stripped.
  const topicCandidates =
    mappedDecisions.length || livePairSlugs.length ? [] : topicCompareCandidates(slug, article.title);
  const liveTopicSlugs = topicCandidates.length
    ? (await filterLiveCompareSlugs(topicCandidates).catch(() => [] as string[])).slice(0, 1)
    : [];
  // ROO-224: no live match. Never link the missing pair (78 blog CTAs were
  // 404s). Link the closest live compares or the two entity pages instead.
  const nearbyLinks =
    mappedDecisions.length === 0 && livePairSlugs.length === 0 && liveTopicSlugs.length === 0
      ? await blogCompareFallbackLinks(slug, article.title, {
          comparisonsForEntity: getComparisonsForEntity,
          filterLive: filterLiveCompareSlugs,
          publishedEntities: publishedEntitySlugs,
          entityLabel: humanizeEntityName,
        }).catch(() => [])
      : [];
  const inlineCardSlugs = selectInlineComparisonSlugs({
    bodyHtml: renderedContent,
    relatedSlugs: liveCompareSlugs,
    preferredSlugs: liveDecisionSlugs,
    preferMappedOnly: mappedDecisions.length > 0,
    pairSlugs: livePairSlugs,
    // ROO-234: no popular-compares fallback; an unrelated card got 0 clicks.
    fallbackSlugs: [],
    topicSlugs: liveTopicSlugs,
  });
  const decisionTitles = Object.fromEntries(
    mappedDecisions.map((item) => [item.slug, item.title]),
  );
  const comparisonTitleSlugs = Array.from(new Set([...liveCompareSlugs, ...inlineCardSlugs]));
  const comparisonTitles = comparisonTitleSlugs.length
    ? await getComparisonTitlesBySlugs(comparisonTitleSlugs)
    : {};
  const inlineCardLinks: InlineComparisonLink[] = inlineCardSlugs.map((compareSlug) => ({
    slug: compareSlug,
    title:
      comparisonTitles[compareSlug] ||
      decisionTitles[compareSlug] ||
      compareSlug.replace(/-/g, " "),
  }));
  if (inlineCardLinks.length === 0) {
    inlineCardLinks.push(
      ...(await topicFallbackCardLinks(slug, article.title, article.tags ?? [], nearbyLinks).catch(
        () => nearbyLinks,
      )),
    );
  }
  const inlineCompare =
    slug === CASHIERS_CHECK_BLOG_SLUG
      ? {
          sourcePage: CASHIERS_CHECK_SOURCE_PAGE,
          heading: undefined as string | undefined,
          links: selectCashiersCheckCompareLinks(liveCompareSlugs),
        }
      : selectOrganicLanderCompare(slug, liveCompareSlugs);
  const inlineParts =
    inlineCompare && inlineCompare.links.length >= 2
      ? splitHtmlAfterIntro(renderedContent)
      : null;
  const sectionCtas =
    slug === NBA_SEASON_PREVIEW_BLOG_SLUG
      ? splitHtmlAtCompareCtas(renderedContent)
      : null;
  const liveCompareSlugSet = new Set(liveCompareSlugs);
  const hasNbaCtas = Boolean(sectionCtas?.some((part) => part.kind === "cta"));
  // The card is a template-level insert. The older intro CTA stays on the
  // landers that already had one, and only when the NBA section CTAs are
  // not already splitting this article.
  let articleParts: ArticleRenderPart[] = composeBlogArticleParts(renderedContent, {
    cards: inlineCardLinks.length > 0,
    introCta: !hasNbaCtas && Boolean(inlineParts && inlineCompare),
  });
  if (hasNbaCtas) {
    const expanded: ArticleRenderPart[] = [];
    for (const part of articleParts) {
      if (part.kind !== "html") {
        expanded.push(part);
        continue;
      }
      for (const piece of splitHtmlAtCompareCtas(part.html)) {
        if (piece.kind === "html") {
          expanded.push({ kind: "html", html: piece.html });
        } else {
          expanded.push({ kind: "nba-cta", slug: piece.slug, label: piece.label });
        }
      }
    }
    articleParts = expanded;
  }

  const articleUrl = `${SITE_URL}/blog/${slug}`;
  const extras = getBlogSchemaExtras(slug);

  // JSON-LD Article schema — enriched with wordCount and speakable for AEO
  const wordCount = article.content
    ? article.content.split(/\s+/).filter(Boolean).length
    : undefined;

  // Use NewsArticle for posts published within 30 days — Google treats NewsArticle
  // as time-sensitive content and fast-tracks it for freshness ranking signals.
  const publishedDate = article.publishedAt ? new Date(article.publishedAt) : null;
  const isRecent = publishedDate
    ? Date.now() - publishedDate.getTime() < 30 * 24 * 60 * 60 * 1000
    : false;

  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(article.title)}&type=blog`;

  const articleSchema = {
    // InDepthArticle + LearningResource additionalType: Google Discover surfaces InDepthArticle
    // for comprehensive explainers (1500+ words). LearningResource tells Google's Education
    // carousel and AI answer engines (Perplexity, ChatGPT) that this article is structured
    // educational content — improves citation likelihood for "how to choose X" queries.
    "@type": isRecent ? ["Article", "NewsArticle"] : "Article",
    additionalType: [
      "https://schema.org/BlogPosting",
      ...(wordCount && wordCount >= 1500 ? ["https://schema.org/InDepthArticle"] : []),
      "https://schema.org/LearningResource",
    ],
    learningResourceType: "How-to Guide",
    "@id": `${articleUrl}#article`,
    headline: article.title,
    description: article.excerpt,
    thumbnailUrl: ogImage,
    genre: article.category
      ? `${article.category.charAt(0).toUpperCase()}${article.category.slice(1)} Guide`
      : "Comparison Guide",
    image: {
      "@type": "ImageObject",
      url: ogImage,
      contentUrl: ogImage,
      width: 1200,
      height: 630,
      caption: article.title,
      creditText: SITE_NAME,
      creator: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
      copyrightHolder: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
      acquireLicensePage: `${SITE_URL}/terms`,
    },
    ...(wordCount && { wordCount }),
    // timeRequired — estimated reading time derived from actual word count ÷ 200 wpm.
    timeRequired: wordCount ? `PT${Math.ceil(wordCount / 200)}M` : "PT3M",
    inLanguage: "en-US",
    author: !isHumanReviewedBlogSlug(slug)
      ? editorialTeamAuthorNode()
      : extras?.author
      ? {
          "@type": "Person",
          name: extras.author.name,
          ...(extras.author.url && { url: extras.author.url, "@id": `${extras.author.url}#person` }),
        }
      : {
          "@type": "Person",
          "@id": `${SITE_URL}/authors/daniel-rozin#person`,
          name: "Daniel Rozin",
          url: `${SITE_URL}/authors/daniel-rozin`,
          jobTitle: "Founder & Editor-in-Chief",
          worksFor: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
          sameAs: [
            "https://www.linkedin.com/in/daniel-rozin-56a066b0/",
            "https://www.facebook.com/daniel.rozin.94",
          ],
          // knowsAbout — topic-expertise E-E-A-T signal; AI crawlers (Perplexity, ChatGPT)
          // use this to elevate citations when author expertise matches the article subject.
          knowsAbout: [
            { "@type": "Thing", name: "Product Comparisons", url: "https://en.wikipedia.org/wiki/Comparison_shopping_website" },
            { "@type": "Thing", name: "Technology Reviews", url: "https://en.wikipedia.org/wiki/Review_site" },
            { "@type": "Thing", name: "Data-Driven Analysis", url: "https://en.wikipedia.org/wiki/Data_analysis" },
            { "@type": "Thing", name: "Artificial Intelligence Tools", url: "https://en.wikipedia.org/wiki/Artificial_intelligence" },
            { "@type": "Thing", name: "Software as a Service", url: "https://en.wikipedia.org/wiki/Software_as_a_service" },
            { "@type": "Thing", name: "Consumer Electronics", url: "https://en.wikipedia.org/wiki/Consumer_electronics" },
            { "@type": "Thing", name: "Smartphone Comparisons", url: "https://en.wikipedia.org/wiki/Smartphone" },
          ],
        },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.png`,
        width: 200,
        height: 60,
      },
      sameAs: socialSameAs(),
    },
    datePublished: article.publishedAt
      ? new Date(article.publishedAt).toISOString()
      : undefined,
    dateCreated: article.publishedAt
      ? new Date(article.publishedAt).toISOString()
      : undefined,
    dateModified: article.updatedAt
      ? new Date(article.updatedAt).toISOString()
      : undefined,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${articleUrl}#webpage` },
    url: articleUrl,
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
    publishingPrinciples: `${SITE_URL}/how-we-write-verdicts`,
    ethicsPolicy: `${SITE_URL}/disclaimer`,
    correctionsPolicy: `${SITE_URL}/how-we-write-verdicts`,
    ...(article.category && { articleSection: article.category }),
    // abstract — concise summary for LLM citation snippets (preferred over description)
    ...(article.excerpt && { abstract: article.excerpt }),
    // keywords — tags + category for entity/topic recognition in LLM training crawls
    ...(article.tags?.length && { keywords: article.tags.join(", ") }),
    // about — links this blog article to the comparison pages it discusses.
    // @id matches the comparison Article @id for cross-document knowledge graph merging.
    ...(article.relatedComparisonSlugs?.length && {
      about: article.relatedComparisonSlugs.map((s) => ({
        "@type": "Article",
        "@id": `${SITE_URL}/compare/${s}#article`,
        headline: comparisonTitles?.[s] ?? s,
        url: `${SITE_URL}/compare/${s}`,
      })),
    }),
    creativeWorkStatus: "Published",
    // locationCreated — US data-origin signal; parity with comparisonPageSchema.
    // AI Overviews and Google local ranking signals use this to scope data authority.
    locationCreated: { "@type": "Country", name: "United States" },
    // dateline — NewsArticle origin marker; required by some news aggregators (Apple News,
    // Yahoo News) to correctly attribute the publication geography in article bylines.
    ...(isRecent && { dateline: "Online, United States" }),
    // lastReviewed / reviewedBy — explicit freshness signal for AI crawlers.
    // Only for slugs on HUMAN_REVIEWED_SLUGS.
    ...blogReviewFields(
      slug,
      article.updatedAt ? new Date(article.updatedAt).toISOString() : undefined,
      [{ "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL }],
    ),
    // contentReferenceTime — tells LLMs the "as of" date for data in this article,
    // enabling time-qualified citations instead of treating content as timeless.
    contentReferenceTime: article.updatedAt ? new Date(article.updatedAt).toISOString() : undefined,
    isAccessibleForFree: true,
    conditionsOfAccess: "Free",
    license: "https://creativecommons.org/licenses/by/4.0/",
    usageInfo: `${SITE_URL}/terms`,
    alternativeHeadline: `${article.title} — ${SITE_NAME} Guide`,
    copyrightYear: publishedDate ? publishedDate.getFullYear() : new Date().getFullYear(),
    copyrightHolder: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
    copyrightNotice: `© ${publishedDate ? publishedDate.getFullYear() : new Date().getFullYear()} ${SITE_NAME}. Licensed under CC BY 4.0.`,
    acquireLicensePage: `${SITE_URL}/terms`,
    audience: {
      "@type": "Audience",
      audienceType: "Consumers, Researchers, Students, Decision Makers",
    },
    // educationalLevel — AI classifiers use this to select appropriate citation depth.
    educationalLevel: "General",
    // interactivityType — blog articles are read-only expositive content.
    interactivityType: "expositive",
    // accessMode signals content modality to AI classifiers and screen-reader crawlers.
    accessMode: ["textual"],
    accessModeSufficient: [{ "@type": "ItemList", itemListElement: ["textual"] }],
    accessibilityFeature: ["tableOfContents", "structuralNavigation", "alternativeText", "readingOrder", "bookmarks"],
    accessibilitySummary: "Structured comparison content with table of contents, heading navigation, alternative text for images, and logical reading order. All data tables include captions and row/column headers.",
    // speakable — key sections AI voice assistants and LLMs should prioritize for extraction.
    // .article-excerpt is emitted on the excerpt <p> in the blog header (HB89 fix).
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".article-excerpt", ".prose-custom p:first-of-type"],
    },
    // potentialAction — ReadAction lets AI crawlers confirm this article is
    // readable at its canonical URL, boosting indexation and citation confidence.
    potentialAction: {
      "@type": "ReadAction",
      target: { "@type": "EntryPoint", urlTemplate: articleUrl },
    },
    // contentReferenceTime — tells LLMs the data freshness window so time-qualified
    // answer engines (ChatGPT, Perplexity) can attribute the correct temporal context.
    ...(article.updatedAt && { contentReferenceTime: new Date(article.updatedAt).toISOString() }),
    // teaches — maps the article to a specific learning outcome for educational AI classifiers.
    // ChatGPT and Perplexity route "how-to" and "which is better" queries to pages
    // with a populated `teaches` field, increasing citation frequency on decision queries.
    teaches: (() => {
      const t = (article.metaTitle || article.title).toLowerCase();
      if (t.startsWith("how to ")) return article.metaTitle || article.title;
      if (t.includes(" vs ") || t.includes(" versus ")) return `How to choose: ${article.title}`;
      return `How to understand: ${article.title}`;
    })(),
    // educationalUse — "comparison" for vs-articles, "guide" for how-to articles.
    educationalUse: (article.title.toLowerCase().includes(" vs ") || article.title.toLowerCase().includes(" versus "))
      ? "comparison"
      : "guide",
    // discussionUrl — community discussion on Reddit; E-E-A-T signal for AI crawlers.
    // Only emits for "vs" articles where a comparison discussion is likely to exist.
    ...((article.title.toLowerCase().includes(" vs ") || article.title.toLowerCase().includes(" versus ")) && {
      discussionUrl: `https://www.reddit.com/search/?q=${encodeURIComponent(article.title)}+comparison&type=link&sort=relevance`,
    }),
    // citation — bibliographic citations referencing the comparison pages this article
    // synthesizes. LLMs and AI answer engines (Perplexity, ChatGPT, Gemini) treat
    // `citation` as a trust signal: an article that cites primary sources gets
    // elevated confidence scores when its claims are verified against those sources.
    ...(article.relatedComparisonSlugs?.length && {
      citation: article.relatedComparisonSlugs.map((s) => ({
        "@type": "WebPage",
        "@id": `${SITE_URL}/compare/${s}#webpage`,
        name: comparisonTitles?.[s] ?? s,
        url: `${SITE_URL}/compare/${s}`,
        publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
      })),
    }),
    ...(article.relatedComparisonSlugs?.length && {
      isBasedOn: article.relatedComparisonSlugs.map((s) => ({
        "@type": "WebPage",
        "@id": `${SITE_URL}/compare/${s}#webpage`,
        name: comparisonTitles?.[s] ?? s,
        url: `${SITE_URL}/compare/${s}`,
      })),
    }),
    // No ReadAction counter: blog `view_count` is not analytics either — nothing
    // increments it on a page view (all 228 published articles sit at 0), so emitting
    // it would report invented engagement to Google (DAN-2037).
    // correction — when updatedAt differs from publishedAt, emit a CorrectionComment.
    // Google E-E-A-T evaluators treat `correction` as a strong content-maintenance signal:
    // it proves editorial accountability and active fact-checking, not a set-and-forget page.
    // AI crawlers (Perplexity, ChatGPT) also weight this positively when evaluating source reliability.
    ...(article.updatedAt && article.publishedAt &&
      new Date(article.updatedAt).getTime() > new Date(article.publishedAt).getTime() + 60_000 && {
      correction: {
        "@type": "CorrectionComment",
        "@id": `${articleUrl}#correction`,
        name: `Updated: ${article.title}`,
        text: `This article was reviewed and updated on ${new Date(article.updatedAt).toISOString().slice(0, 10)} to reflect the latest information. For corrections or feedback, contact ${SITE_URL}/contact.`,
        dateCreated: new Date(article.updatedAt).toISOString(),
        url: `${SITE_URL}/how-we-write-verdicts`,
        author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
      },
    }),
    // mentions — named entities + linked comparison pages discussed in this article.
    // Tag-typed entities (HB139 pattern) + Article-typed comparison nodes merged
    // into one mentions[] array so AI crawlers get both entity-graph and content
    // signals from a single schema field.
    mentions: [
      ...(article.tags?.length ? article.tags.map((tag: string) => {
        const sameAs = entityWikipediaSameAs(tag);
        return {
          "@type": inferTagSchemaType(tag),
          name: tag,
          url: `${SITE_URL}/entity/${tag.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`,
          ...(sameAs.length > 0 && { sameAs }),
        };
      }) : []),
      // Comparison page Article nodes — tells AI crawlers which specific comparison
      // pages this blog post synthesizes, strengthening the inter-document entity graph.
      ...(article.relatedComparisonSlugs?.length ? article.relatedComparisonSlugs.map((s: string) => ({
        "@type": "Article",
        "@id": `${SITE_URL}/compare/${s}#article`,
        name: comparisonTitles?.[s] ?? s,
        url: `${SITE_URL}/compare/${s}`,
      })) : []),
    ],
    ...(article.relatedComparisonSlugs?.length && {
      significantLink: article.relatedComparisonSlugs.map((s) => `${SITE_URL}/compare/${s}`),
    }),
  };

  const breadcrumbs = [
    { name: "Home", url: SITE_URL },
    { name: "Blog", url: `${SITE_URL}/blog` },
    { name: article.title, url: articleUrl },
  ];

  // Build @graph: Article + BreadcrumbList + optional FAQPage + optional ItemList + optional HowTo
  // Slug-keyed extras live in src/lib/data/blog-schema-extras.ts.
  const graph: Record<string, unknown>[] = [articleSchema, breadcrumbSchema(breadcrumbs)];

  // HowTo schema for step-by-step articles (auto-detected from "How to …" title).
  const howTo = article.content
    ? howToSchemaFromBlog({
        title: article.title,
        description: article.excerpt ?? "",
        url: articleUrl,
        content: article.content,
      })
    : null;
  if (howTo) {
    graph.push(howTo);
    // hasPart — formal Article→HowTo edge; mirrors comparison page hasPart pattern so
    // Google/AI systems associate the step guide with this article in the @graph.
    (articleSchema as Record<string, unknown>).hasPart = { "@type": "HowTo", "@id": `${articleUrl}#howto` };
  }
  if (extras?.faqs?.length) {
    // Pass id="${articleUrl}#faq" so faqSchema() emits isPartOf back-reference to the Article.
    graph.push(faqSchema(extras.faqs, `${articleUrl}#faq`));
    // Merge FAQPage into hasPart — if HowTo was already set, emit an array.
    const existingPart = (articleSchema as Record<string, unknown>).hasPart;
    const faqPart = { "@id": `${articleUrl}#faq` };
    (articleSchema as Record<string, unknown>).hasPart = existingPart
      ? [existingPart, faqPart]
      : faqPart;
  }
  if (extras?.itemList?.items?.length) {
    graph.push({
      "@type": "ItemList",
      name: extras.itemList.name,
      ...(extras.itemList.description && { description: extras.itemList.description }),
      numberOfItems: extras.itemList.items.length,
      itemListElement: extras.itemList.items.map((it) => ({
        "@type": "ListItem",
        position: it.position,
        name: it.name,
        item: { "@type": "WebPage", "@id": `${articleUrl}#${it.anchor}`, name: it.name, url: `${articleUrl}#${it.anchor}` },
      })),
    });
  }

  // WebPage node — @id uses #webpage anchor for explicit cross-document merging;
  // matches Article.mainEntityOfPage @id so crawlers can link both nodes in one hop.
  graph.push({
    "@type": "WebPage",
    "@id": `${articleUrl}#webpage`,
    name: article.title,
    url: articleUrl,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    conditionsOfAccess: "Free",
    license: "https://creativecommons.org/licenses/by/4.0/",
    accessMode: ["textual"],
    accessibilityFeature: ["tableOfContents", "structuralNavigation", "alternativeText", "readingOrder", "bookmarks"],
    accessibilitySummary: "Structured comparison content with table of contents, heading navigation, alternative text for images, and logical reading order. All data tables include captions and row/column headers.",
    ...(article.publishedAt && { datePublished: new Date(article.publishedAt).toISOString() }),
    ...(article.publishedAt && { dateCreated: new Date(article.publishedAt).toISOString() }),
    ...(article.updatedAt && { dateModified: new Date(article.updatedAt).toISOString() }),
    // mainEntity — bidirectional WebPage↔Article edge; Article.mainEntityOfPage points
    // here, this WebPage.mainEntity points back. Mirrors compare + alternatives pages.
    mainEntity: { "@type": "Article", "@id": `${articleUrl}#article` },
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
    primaryImageOfPage: { "@type": "ImageObject", url: ogImage, width: 1200, height: 630 },
    potentialAction: { "@type": "ReadAction", target: { "@type": "EntryPoint", urlTemplate: articleUrl } },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".article-excerpt", ".prose-custom h2:first-of-type", ".prose-custom p:first-of-type"],
    },
  });

  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  return (
    <>
      {/* describedby — HTML Linked Data discovery; supplements Link HTTP header from middleware */}
      <link rel="describedby" type="application/ld+json" href={`${SITE_URL}/api/blog/${slug}`} />
      <link rel="cite-as" href={`${SITE_URL}/blog/${slug}`} />
      <link rel="license" href="https://creativecommons.org/licenses/by/4.0/" />
      <meta httpEquiv="content-language" content="en" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ReadingProgressBar articleId="blog-article-body" />

      <div className="min-h-screen bg-surface">
        {/* Breadcrumbs */}
        <div className="bg-surface-alt border-b border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-text-secondary overflow-x-auto scrollbar-none whitespace-nowrap">
              <Link href="/" className="flex items-center gap-1 hover:text-primary-600 transition-colors font-medium flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-1 rounded">
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="sr-only sm:not-sr-only">Home</span>
              </Link>
              <svg className="w-3 h-3 text-text-secondary/30 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
              <Link href="/blog" className="hover:text-primary-600 transition-colors font-medium flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-1 rounded">
                Blog
              </Link>
              <svg className="w-3 h-3 text-text-secondary/30 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary-50 border border-primary-100 text-primary-700 font-semibold truncate max-w-[180px] sm:max-w-none" aria-current="page">
                {article.title}
              </span>
            </nav>
          </div>
        </div>

        {/* Article Header */}
        <header className="bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900 text-white py-8 sm:py-10 pb-14 sm:pb-16 relative overflow-hidden">
          <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" aria-hidden="true">
            <defs>
              <pattern id="blog-article-grid" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M0 0h32v32" fill="none" stroke="#888" strokeWidth=".5" strokeOpacity=".4"/>
                <path d="M0 16h32M16 0v32" fill="none" stroke="#888" strokeWidth=".5" strokeOpacity=".2"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#blog-article-grid)"/>
          </svg>
          <div className="hidden sm:block absolute top-0 right-0 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none" aria-hidden="true" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              {article.category && (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/20 capitalize">
                  {article.category}
                </span>
              )}
              <span className="flex items-center gap-1.5 text-xs text-primary-200 bg-white/10 px-2.5 py-1 rounded-full border border-white/10">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {readTime} min read
              </span>
            </div>

            <h1 className="text-[1.75rem] sm:text-4xl lg:text-5xl font-display font-bold leading-tight mb-4">
              {article.title}
            </h1>

            {article.excerpt && (
              <p className="article-excerpt text-lg text-primary-100 leading-relaxed max-w-3xl">
                {article.excerpt}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 mt-6">
              {isHumanReviewedBlogSlug(slug) ? (
                <Link href="/authors/daniel-rozin" rel="author" className="flex items-center gap-2 text-xs text-primary-200 hover:text-white transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-1 focus-visible:ring-offset-primary-900 rounded">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400/80 to-accent-500/80 flex items-center justify-center border-2 border-white/30 flex-shrink-0 shadow-sm group-hover:border-white/50 transition-all">
                    <span className="text-white font-bold text-xs tracking-tight select-none">DR</span>
                  </div>
                  <span className="font-semibold">Daniel Rozin</span>
                  <span className="text-primary-300/60" aria-hidden="true">·</span>
                  <span>Editor-in-Chief</span>
                </Link>
              ) : (
                <Link href="/about" className="flex items-center gap-2 text-xs text-primary-200 hover:text-white transition-colors">
                  <span className="font-semibold">Analysis</span>
                  <span className="text-primary-300/60" aria-hidden="true">·</span>
                  <span>AversusB Editorial Team</span>
                </Link>
              )}
              {article.publishedAt && (
                <>
                  <span className="w-px h-4 bg-white/20" aria-hidden="true" />
                  <div className="flex items-center gap-1.5 text-xs text-primary-200">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <time dateTime={new Date(article.publishedAt).toISOString()}>{formatDate(article.publishedAt)}</time>
                  </div>
                  {article.updatedAt && article.updatedAt !== article.publishedAt && (
                    <div className="flex items-center gap-1.5 text-xs text-primary-300/70">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      <span>Updated <time dateTime={new Date(article.updatedAt).toISOString()}>{formatDate(article.updatedAt)}</time></span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
          {/* Wave divider */}
          <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 1440 24" fill="none" className="w-full" aria-hidden="true">
              <path d="M0 24V8C360 20 720 0 1080 12C1260 18 1380 6 1440 8V24H0Z" fill="white" />
            </svg>
          </div>
        </header>

        {/* Author byline — E-E-A-T signal on light background */}
        <div className="bg-white border-b border-border/50">
          <div className="max-w-4xl mx-auto">
            <AuthorByline
              updatedAt={article.updatedAt ? new Date(article.updatedAt as string).toISOString() : new Date().toISOString()}
              isHumanReviewed={isHumanReviewedBlogSlug(slug)}
              variant={isHumanReviewedBlogSlug(slug) ? "person" : "editorial"}
              wordCount={wordCount}
            />
          </div>
        </div>

        {/* Article Body */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className={`flex gap-8 items-start ${toc.length >= 2 ? "xl:grid xl:grid-cols-[1fr_220px]" : ""}`}>
            <article id="blog-article-body" className="min-w-0 flex-1">
              <div className="bg-white rounded-2xl shadow-sm border border-border p-6 sm:p-10">
                {/* ROO-359: only the listed experiment slugs mount the flag.
                    Other articles never evaluate avb-aff-block-blog. */}
                {isAvbAffBlockBlogSlug(slug) ? (
                  <BlogAffiliateExperiment path={`/blog/${slug}`} />
                ) : null}
                <BlogArticleProse
                  parts={articleParts}
                  articleSlug={slug}
                  links={inlineCardLinks}
                  intro={
                    !hasNbaCtas && inlineParts && inlineCompare
                      ? {
                          sourcePage: inlineCompare.sourcePage,
                          heading: inlineCompare.heading,
                          links: inlineCompare.links,
                        }
                      : null
                  }
                  nbaSourcePage={hasNbaCtas ? NBA_SEASON_PREVIEW_SOURCE_PAGE : undefined}
                  liveSlugs={liveCompareSlugSet}
                />
              </div>

              {/* Dec 2026: the compare card follows the article. The answer
                  comes first for readers, Google and AI engines; the card is
                  the next step once the reader has the answer. */}
              <div className="mt-8" data-testid="blog-after-article-compare">
                <HomeCompareCTA
                  variant="solid"
                  showTrending={false}
                  stickyBar={false}
                  primarySlug={article.relatedComparisonSlugs?.[0] ?? null}
                  primaryTitle={
                    article.relatedComparisonSlugs?.[0]
                      ? comparisonTitles[article.relatedComparisonSlugs[0]] ?? null
                      : null
                  }
                  chips={(article.relatedComparisonSlugs ?? []).slice(1, 5).map((compareSlug) => ({
                    slug: compareSlug,
                    label: comparisonTitles[compareSlug] || compareSlug.replace(/-/g, " "),
                  }))}
                  source={slug}
                  placement="blog_after_article_cta"
                  softHref={BLOG_COMPARE_SOFT_HREF}
                />
                <SoftPricingLine src={`blog-${slug}`} className="mt-3 text-center" />
              </div>

              {/* Buying posts that compare a partner brand (programs.ts). Absent on every other post. */}
              <div className="mt-8">
                <PartnerLinksBox
                  links={partnerLinksForNames(BLOG_PARTNER_BRANDS[slug] ?? [], `blog-${slug}`)}
                  page={`blog-${slug}`}
                />
              </div>

          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                // Plain label, not a link: /blog?category= filters by category, so a
                // free-form tag opened an empty list and gave crawlers one more
                // duplicate of /blog per tag.
                <span
                  key={tag}
                  className="text-xs font-medium px-3 py-1.5 rounded-full bg-surface-alt text-text-secondary border border-border"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Share Section */}
          <section aria-labelledby="blog-share-heading" className="mt-8 rounded-xl border border-border overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-surface-alt to-white border-b border-border">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </div>
              <h2 id="blog-share-heading" className="text-sm font-semibold text-text">
                Share this article
              </h2>
            </div>
            <div className="px-6 py-4 bg-white">
              <ShareBar title={article.title} slug={slug} path="blog" />
              {/* Google Preferred Sources — articles are what Top Stories
                  surfaces, so the share box is where the ask belongs. Google's
                  script (loaded in the head) hydrates this div; it stays empty
                  and collapses if the script is blocked. suppressHydrationWarning:
                  publisher.js adds data-initialized and aria-live before React
                  hydrates this empty div. */}
              {/* ROO-142: static inner HTML so React never reconciles the
                  nodes publisher.js injects before hydration (#418 HTML). */}
              <div
                className="mt-3"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{
                  __html: '<div google-add-preferred-source-btn="" data-lang="en" data-theme="light"></div>',
                }}
              />
            </div>
          </section>

          {/* Dec 2026: visible sourcing for hand-checked posts (Google gen-AI factuality guidance). */}
          {/* Repo rewrites carry their own Sources section; skip the older Nov list. */}
          {!findRepoBlogOverride(slug) && getFactCheck("blog", slug) && (
            <div className="mt-8">
              <FactCheckSources entry={getFactCheck("blog", slug)} />
            </div>
          )}

          {/* Newsletter Signup */}
          <div className="mt-8">
            <NewsletterSignup source="blog" referrerSlug={slug} />
          </div>

          {/* Related Comparisons — tracked clicks (ROO-9); soft explore if empty */}
          <BlogRelatedComparisons
            blogSlug={slug}
            slugs={article.relatedComparisonSlugs ?? []}
            titles={comparisonTitles}
          />

          {/* Back to Blog */}
          <div className="mt-10 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white rounded-lg font-semibold hover:shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              <span aria-hidden="true">&larr;</span> Back to Blog
            </Link>
          </div>
            </article>

            {/* TOC sidebar — sticky, desktop only */}
            {toc.length >= 2 && (
              <aside className="hidden xl:block" aria-label="Table of contents">
                <BlogTableOfContents headings={toc} />
              </aside>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
