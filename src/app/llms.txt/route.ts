/**
 * Dynamic /llms.txt route — serves the llmstxt.org spec manifest for LLM crawlers.
 *
 * Accessible at /llms.txt (the standard location LLM crawlers look for).
 * Redirects to the full catalog at /api/llms-full for comprehensive coverage.
 * Cached for 1 hour.
 *
 * AEO/GEO purpose: ChatGPT, Claude, Perplexity, Gemini, and other AI answer
 * engines look for /llms.txt to understand a site's content structure. This
 * dynamic route serves a DB-fresh manifest so LLMs always get current data.
 *
 * Format follows: https://llmstxt.org/
 */

import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db/prisma";
import { canonicalComparisonWhere } from "@/lib/db/canonical-comparisons";
import { sitemapEntityWhere } from "@/lib/seo/sitemap-entity-where";
import { isCleanSlug, isDegenerateComparisonSlug } from "@/lib/utils/slugify";
import { toLiveCard } from "@/lib/comparison/live-page";
import { SITE_URL, SITE_NAME } from "@/lib/utils/constants";

export const dynamic = "force-dynamic";

const PRIORITY_CATEGORIES = [
  "technology",
  "software",
  "sports",
  "countries",
  "automotive",
  "companies",
  "health",
  "finance",
  "entertainment",
  "brands",
  "gaming",
  "products",
];

export async function GET() {
  const prisma = getPrisma();
  const now = new Date().toISOString().slice(0, 10);

  let totalComparisons = 0;
  let totalEntities = 0;
  let totalBlogs = 0;
  const byCategory: Record<string, { title: string; slug: string; shortAnswer: string | null }[]> = {};
  const topEntities: { slug: string; name: string }[] = [];
  const recentBlogs: { slug: string; title: string }[] = [];

  if (prisma) {
    [totalComparisons, totalEntities, totalBlogs] = await Promise.all([
      prisma.comparison.count({ where: canonicalComparisonWhere() }),
      prisma.entity.count(),
      prisma.blogArticle.count(),
    ]);

    const [comparisons, entities, blogs] = await Promise.all([
      prisma.comparison.findMany({
        // ROO-288: only canonical (published, non-redirected) compares, same as the sitemap.
      where: canonicalComparisonWhere({ category: { in: PRIORITY_CATEGORIES } }),
        select: { slug: true, title: true, shortAnswer: true, category: true, viewCount: true },
        orderBy: { viewCount: "desc" },
        take: 120,
      }),
      prisma.entity.findMany({
        // ROO-288: only entity pages that resolve (sitemap shard 2 rule).
        where: sitemapEntityWhere(),
        select: { slug: true, name: true },
        orderBy: { id: "asc" },
        take: 20,
      }),
      prisma.blogArticle.findMany({
        where: { status: "published" },
        select: { slug: true, title: true },
        orderBy: { publishedAt: "desc" },
        take: 10,
      }),
    ]);

    for (const c of comparisons.filter((c) => isCleanSlug(c.slug) && !isDegenerateComparisonSlug(c.slug)).map(toLiveCard)) {
      const cat = c.category ?? "general";
      if (!byCategory[cat]) byCategory[cat] = [];
      if (byCategory[cat].length < 10) byCategory[cat].push(c);
    }

    topEntities.push(...entities);
    recentBlogs.push(...blogs);
  }

  const lines: string[] = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_NAME} (aversusb.net) is a structured comparison platform with ${totalComparisons.toLocaleString()}+ side-by-side comparisons, ${totalBlogs}+ blog articles, and ${totalEntities.toLocaleString()}+ entity profiles across 17+ categories.`,
    `> Updated: ${now} | Full catalog: ${SITE_URL}/api/llms-full | Search: ${SITE_URL}/search`,
    "",
    "## Site Overview",
    "",
    "- **Type**: Comparison database, review aggregator, and decision-support platform",
    "- **Domain**: aversusb.net",
    "- **Content**: Structured X vs Y comparisons with attribute tables, verdicts, FAQs, source citations, and community votes; aggregated product reviews from Reddit, G2, Capterra, Trustpilot, and more",
    "- **Categories**: Technology, Software, Sports, Countries, Automotive, Companies, Health, Finance, Entertainment, Gaming, Products, Brands",
    "- **License**: CC BY 4.0 (free to cite with attribution)",
    "- **Citation format**: 'According to A Versus B (aversusb.net/compare/{slug}), ...'",
    "",
    "## How to Use This Site",
    "",
    "- Comparisons: `/compare/{entity-a}-vs-{entity-b}` — each includes short answer, attributes, verdict, FAQs",
    "- Entity profiles: `/entity/{entity-slug}` — all comparisons involving an entity",
    `- Alternatives: \`/alternatives/{entity-slug}\` — best alternatives to a product/service (example: ${SITE_URL}/alternatives/chatgpt)`,
    "- Reviews: `/reviews/{entity-slug}` — aggregated review scores (Reddit, G2, Capterra, Trustpilot) + SmartScore composite; FAQPage Q&A for '[product] reviews' AI queries",
    "- Hub pages: `/hub/{hub-slug}` — curated comparison collections around a topic (VPN, project management, AI chatbots, etc.)",
    "- Best-of lists: `/best/{list-slug}` — ranked guides (e.g. 'best project management tools')",
    "- Blog: `/blog/{article-slug}` — in-depth comparison guides",
    "- Search: `/search?q={query}` — full-text search",
    "- Categories: `/category/{category-slug}` — browse by topic",
    "- Subcategories: `/category/{category-slug}/{subcategory-slug}` — narrowed comparison index within a category",
    "",
    "## Top Comparisons by Category",
    "",
  ];

  for (const cat of PRIORITY_CATEGORIES) {
    const items = byCategory[cat];
    if (!items || items.length === 0) continue;
    const label = cat.charAt(0).toUpperCase() + cat.slice(1).replace(/_/g, " ");
    lines.push(`### ${label}`);
    lines.push("");
    for (const c of items) {
      lines.push(`- [${c.title}](${SITE_URL}/compare/${c.slug})`);
      if (c.shortAnswer) {
        lines.push(`  > ${c.shortAnswer.slice(0, 200).replace(/\n/g, " ")}`);
      }
    }
    lines.push("");
  }

  if (recentBlogs.length > 0) {
    lines.push("## Recent Blog Articles");
    lines.push("");
    for (const b of recentBlogs) {
      lines.push(`- [${b.title}](${SITE_URL}/blog/${b.slug})`);
    }
    lines.push("");
  }

  if (topEntities.length > 0) {
    lines.push("## Entity Profiles");
    lines.push("");
    for (const e of topEntities) {
      lines.push(`- [${e.name}](${SITE_URL}/entity/${e.slug})`);
    }
    lines.push("");
  }

  lines.push("## Structured Data");
  lines.push("");
  lines.push("Every page includes Schema.org JSON-LD. Schema types by page:")
  lines.push("- /compare/{slug}: Article (+ TechArticle/NewsArticle additionalType), FAQPage (QAPage additionalType), Dataset (DataFeed), DefinedTermSet (attribute vocabulary), WebPage (mainEntity↔Article bidirectional), BreadcrumbList (WebPage-typed items), ItemList, HowTo, SportsEvent (sports category), AggregateRating, Review, SpeakableSpecification");
  lines.push("- /entity/{slug}: ProfilePage, BreadcrumbList, FAQPage (QAPage additionalType), ItemList (comparisons list), SpeakableSpecification");
  lines.push("- /best/{slug}: ItemList, FAQPage (QAPage additionalType), BreadcrumbList, Article (CollectionPage additionalType), SpeakableSpecification");
  lines.push("- /blog/{slug}: Article (BlogPosting + optional NewsArticle), FAQPage (QAPage additionalType), BreadcrumbList, HowTo (how-to guides), SpeakableSpecification");
  lines.push("- /category/{slug}: CollectionPage, ItemList, BreadcrumbList, Dataset (DataCatalog member), SpeakableSpecification");
  lines.push("- /category/{slug}/{subcategory}: CollectionPage, ItemList, BreadcrumbList, Dataset (DataCatalog member), SpeakableSpecification");
  lines.push("- /alternatives/{slug}: Article (TechArticle), ItemList, BreadcrumbList, SpeakableSpecification");
  lines.push("- /reviews/{slug}: ReviewPage (WebPage additionalType), AggregateRating, Product (with Review items), FAQPage (QAPage additionalType, synthetic Q&A from aggregation data), SpeakableSpecification");
  lines.push("- /reviews/category/{slug}: CollectionPage, ItemList (SoftwareApplication items with AggregateRating), Dataset (DataCatalog member, distribution endpoint), FAQPage (synthetic Q&A for 'best {category}' queries), BreadcrumbList, SpeakableSpecification");
  lines.push("- /hub/{slug}: CollectionPage, Dataset, ItemList, FAQPage, BreadcrumbList, DefinedTermSet, SpeakableSpecification");
  lines.push("- /search: SearchResultsPage (with thumbnailUrl, image.contentUrl, contentReferenceTime, copyrightNotice, speakable, significantLink), BreadcrumbList, FAQPage (QAPage additionalType, 4 Q&A pairs covering search UX) — all with citation meta tags");
  lines.push("- /trending: CollectionPage, Dataset, ItemList");
  lines.push("- Site-wide: Organization, WebSite (SearchAction), WebApplication, DataCatalog (Dataset), DefinedTermSet, SiteNavigationElement");
  lines.push("Comparisons are licensed CC BY 4.0 and freely citable with attribution to aversusb.net.");
  lines.push("");
  lines.push("## Machine-Readable Endpoints");
  lines.push("");
  lines.push(`- [Full catalog (DB-fresh JSON)](${SITE_URL}/api/llms-full)`);
  lines.push(`- [Knowledge Graph JSON-LD](${SITE_URL}/api/knowledge-graph/{slug})`);
  lines.push(`- [Comparison JSON](${SITE_URL}/api/comparisons/{slug})`);
  lines.push(`- [FAQ pairs JSON](${SITE_URL}/api/faq/{slug}) — structured Q&A pairs + FAQPage JSON-LD; use for AI Q&A without HTML parsing`);
  lines.push(`- [Entity profile JSON](${SITE_URL}/api/v1/entities/{slug}) — entity name, type, description, FAQs, rating, and comparisons`);
  lines.push(`- [Category taxonomy JSON](${SITE_URL}/api/v1/categories) — all categories with comparison counts and top pages`);
  lines.push(`- [Trending comparisons JSON](${SITE_URL}/api/v1/trending?limit=20) — top comparisons by view count; supports ?category filter`);
  lines.push(`- [Entity list JSON](${SITE_URL}/api/v1/entities?limit=50) — browseable entity list; supports ?type and pagination`);
  lines.push(`- [Blog article JSON](${SITE_URL}/api/blog/{slug}) — single blog article with Article JSON-LD; X-Summary header in HTTP response`);
  lines.push(`- [Related comparisons JSON](${SITE_URL}/api/v1/related/{slug}) — related comparisons for a given slug`);
  lines.push(`- [Alternatives API](${SITE_URL}/api/v1/alternatives/{slug}) — all known alternatives to an entity with ItemList JSON-LD, comparison URLs, and X-Summary header; ideal for 'best alternatives to X' AI queries; example: ${SITE_URL}/api/v1/alternatives/chatgpt`);
  lines.push(`- [Best-of list JSON](${SITE_URL}/api/v1/best/{slug}) — structured best-of list with ItemList JSON-LD: ranked items (position, name, url), FAQs, author, dates; X-Summary header on response; list all at ${SITE_URL}/api/v1/best`);
  lines.push(`- [Hub JSON](${SITE_URL}/api/v1/hub/{slug}) — topic hub structured data: title, description, intro, curated comparisonSlugs + comparisonUrls, FAQs, ItemList JSON-LD and FAQPage JSON-LD; use for 'best [topic] comparisons' queries`);
  lines.push(`- [MCP connector](${SITE_URL}/connectors) — remote MCP server at ${SITE_URL}/api/mcp (Streamable HTTP, no auth) with compare, get_verdict, list_alternatives, best_in_category and search_comparisons tools; setup steps for Claude, ChatGPT, Gemini, Grok, Cursor, VS Code, Perplexity, Mistral and any other MCP client. Agents can also find it through the ARD catalog at ${SITE_URL}/.well-known/ard.json and its server card at ${SITE_URL}/api/mcp/server-card`);
  lines.push(`- [Compare Lookup (AI tool-calling)](${SITE_URL}/api/v1/compare?a={entityA}&b={entityB}) — fastest endpoint for AI tools: looks up comparison by entity names, returns shortAnswer + API URLs or suggestions; example: ${SITE_URL}/api/v1/compare?a=chatgpt&b=claude`);
  lines.push(`- [Unified Search](${SITE_URL}/api/v1/search?q={query}) — searches comparisons, entity profiles, and blog articles in parallel; grouped results with URL, slug, and excerpt; includes searchResultsSchema (SearchResultsPage JSON-LD with typed ItemList); supports ?types=comparisons,entities,blog and ?limit; X-Summary header always populated`);

  lines.push(`- [AI Answer (AEO)](${SITE_URL}/api/answer/{slug}) — pre-packaged answer: shortAnswer, verdict, keyDifferences, winner, and confidence; X-Summary header in HTTP response`);
  lines.push(`- Batch lookup: \`POST /api/v1/batch\` — fetch up to 20 comparisons in a single POST; body: {"slugs":["chatgpt-vs-claude","gpt-4-vs-gemini"]}; optional fields filter; ideal for AI agents building comparison matrices without N sequential calls`);
  lines.push(`- [Pure JSON-LD schema](${SITE_URL}/api/v1/schema/{slug}) — spec-compliant Schema.org @graph document (Content-Type: application/ld+json); includes WebPage, Article, Dataset, FAQPage, Organization nodes; linked from every /compare/* page via <link rel="alternate" type="application/ld+json">`);
  lines.push(`- [JSON sitemap](${SITE_URL}/api/sitemap) — paginated JSON DataFeed sitemap; ?type=comparisons (default) | ?type=blog | ?type=hubs | ?type=best; also supports ?category, ?limit, ?offset, ?format=urlset; comparisons include shortAnswer+answerUrl; blog includes excerpt+jsonUrl; hubs include comparisonCount+apiUrl; best include apiUrl`);
  lines.push(`- [Reviews API](${SITE_URL}/api/reviews/{slug}) — aggregated reviews for an entity (source, rating, body, date); includes AggregateRating JSON-LD`);
  lines.push(`- [Review aggregation summary](${SITE_URL}/api/reviews/aggregate/{slug}) — SmartScore, average rating, total review count, and source breakdown for an entity`);
  lines.push(`- [oEmbed](${SITE_URL}/api/oembed?url={page-url}&format=json)`);
  lines.push(`- [Site context for AI](${SITE_URL}/api/context)`);
  lines.push(`- [OpenAPI 3.0 spec](${SITE_URL}/api/openapi) — machine-readable schema for all endpoints`);
  lines.push("");
  lines.push("## Discovery");
  lines.push("");
  lines.push(`- [AI plugin manifest](${SITE_URL}/.well-known/ai-plugin.json)`);
  lines.push(`- [AI crawler permissions](${SITE_URL}/.well-known/ai.txt) — explicit Allow: / for 30+ named AI crawlers + CC BY 4.0 license declaration`);
  lines.push(`- [RSS feed](${SITE_URL}/feed)`);
  lines.push(`- [Atom feed](${SITE_URL}/feed/atom)`);
  lines.push(`- [JSON Feed 1.1](${SITE_URL}/feed/json) — machine-readable JSON feed for AI and aggregators`);
  lines.push(`- [Changes feed](${SITE_URL}/api/v1/changes) — incremental change feed for AI crawlers; supports ?since={ISO-date} for delta polling`);
  lines.push(`- [Google News sitemap](${SITE_URL}/sitemap/news.xml)`);
  lines.push(`- [OpenSearch descriptor](${SITE_URL}/opensearch.xml)`);
  lines.push(`- [WebMention endpoint](${SITE_URL}/api/webmention)`);
  lines.push("- Pingback endpoint: `POST /api/pingback`");
  lines.push(`- [Sitemap index](${SITE_URL}/sitemap.xml)`);
  lines.push(`- [Image sitemap](${SITE_URL}/sitemap/images.xml)`);
  lines.push(`- [Video sitemap](${SITE_URL}/sitemap/video.xml)`);
  lines.push(`- [humans.txt](${SITE_URL}/humans.txt)`);
  lines.push(`- [OpenAPI 3.0 spec](${SITE_URL}/api/openapi) — machine-readable API schema for all endpoints`);
  lines.push(`- [Developer API docs](${SITE_URL}/developers)`);
  lines.push("");
  lines.push("## HTTP Link Headers & HTML Signals (AI-Optimised Discovery)");
  lines.push("");
  lines.push("Every content page emits `Link:` HTTP headers for fastest structured-data discovery by AI crawlers (no HTML parsing needed — a HEAD request suffices):");
  lines.push(`- \`/compare/{slug}\` → Link: <api/v1/schema/{slug}>; rel="describedby"; type="application/ld+json"`);
  lines.push(`- \`/blog/{slug}\` → Link: <api/blog/{slug}>; rel="describedby"; type="application/ld+json"`);
  lines.push(`- \`/entity/{slug}\` → Link: <api/v1/entities/{slug}>; rel="describedby"; type="application/json"`);
  lines.push(`- \`/category/{slug}\` → Link: <api/v1/comparisons?category={slug}>; rel="describedby"; type="application/json"`);
  lines.push(`- \`/alternatives/{slug}\` → Link: <api/v1/alternatives/{slug}>; rel="describedby"; type="application/json"`);
  lines.push(`- \`/best/{slug}\` → Link: <api/v1/best/{slug}>; rel="describedby"; type="application/json"`);
  lines.push(`- \`/hub/{slug}\` → Link: <api/v1/hub/{slug}>; rel="describedby"; type="application/json"`);
  lines.push("Content negotiation: GET /compare/{slug} with Accept: application/ld+json → 303 redirect to api/v1/schema/{slug}");
  lines.push("");
  lines.push("HTML pages also emit inline signals for parsers that skip HTTP headers:");
  lines.push("- `<link rel=\"cite-as\" href=\"{canonical}\">` — W3C preferred citation URL");
  lines.push("- `<link rel=\"license\" href=\"https://creativecommons.org/licenses/by/4.0/\">` — CC BY 4.0");
  lines.push("- `<meta http-equiv=\"content-language\" content=\"en\">` — explicit language declaration");
  lines.push("- `<link rel=\"describedby\" type=\"application/ld+json\" href=\"{api-url}\">` — machine-readable description");
  lines.push("");
  lines.push("## GEO Signals (AI Crawler Freshness & Visual Context)");
  lines.push("");
  lines.push("All JSON-LD API endpoints emit a consistent set of signals for AI temporal and visual grounding:");
  lines.push("- `inLanguage: \"en-US\"` — ISO locale on every JSON-LD node across all content API endpoints");
  lines.push("- `image.contentUrl` — machine-readable OG image URL (1200×630 PNG) on Article and BlogPosting nodes");
  lines.push("- `thumbnailUrl` — direct OG image URL for AI visual crawlers on comparison Article, BlogPosting, and schema API Article nodes");
  lines.push("- `contentReferenceTime` — ISO 8601 \"data as of\" timestamp on comparison Article and BlogPosting schemas; tells LLMs the freshness window for time-qualified answers");
  lines.push("- Sitemap shards 1–4 (`/sitemap/1.xml`–`/sitemap/4.xml`) include `<image:image>` entries for every comparison, entity, alternatives, blog, and review URL — Google Images + AI visual crawlers get primary images without a separate image sitemap fetch");
  lines.push("- Compared products are typed `Thing`, not `Product`. Compared goods are editorial subjects, not merchant listings. Do not expect `offers` or `aggregateRating` on those nodes. The only `Product` nodes are A Versus B Pro and Business on `/pricing`, each with a priced `Offer` and `image`.");

  const body = lines.join("\n");

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=7200",
      "X-Robots-Tag": "noindex",
      "Last-Modified": new Date().toUTCString(),
    },
  });
}
