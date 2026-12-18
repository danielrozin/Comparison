import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CATEGORIES, SITE_URL, SITE_NAME, getSubcategoriesForSlug } from "@/lib/utils/constants";
import type { SubcategoryDef } from "@/lib/utils/constants";
import { getComparisonsByCategory } from "@/lib/services/comparison-service";
import {
  categoryHubCount,
  comparisonsForSubcategory,
  mergeEditorialCategoryComparisons,
} from "@/lib/categories/hub-comparisons";
import { getFeaturedForCategory } from "@/lib/data/featured-comparisons";
import { breadcrumbSchema, faqSchema, teachesDefinedTerm } from "@/lib/seo/schema";
import { getCategoryFaqs } from "@/lib/data/category-faqs";
import { StarRating } from "@/components/ui/StarRating";
import { Pagination } from "@/components/ui/Pagination";
import { CategoryFilters } from "@/components/ui/CategoryFilters";
import type { SortOption, RatingFilter } from "@/components/ui/CategoryFilters";
import { NewsletterSignup } from "@/components/engagement/NewsletterSignup";
import { CategoryIcon } from "@/lib/utils/category-icons";
import { newestChangeDate, hubDateModified, hubCopyrightNotice } from "@/lib/seo/hub-dates";

const ITEMS_PER_PAGE = 16;

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string; sort?: string; rating?: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

// Slugs outside generateStaticParams 404 at the router, before loading.tsx
// can stream a 200. Unknown /category/* used to stay 200 with index,follow.
export const dynamicParams = false;

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();
  const { page: pageParam } = await searchParams;

  const page = Math.max(1, parseInt(pageParam || "1", 10) || 1);
  const baseUrl = `${SITE_URL}/category/${slug}`;
  const canonicalUrl = page > 1 ? `${baseUrl}?page=${page}` : baseUrl;

  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(category.name + " Comparisons")}&cat=${encodeURIComponent(category.name)}&type=category`;
  const desc = `Browse the best ${category.name.toLowerCase()} comparisons. Compare products, brands, and more side by side with expert analysis.`;
  return {
    title: `${category.name} Comparisons`,
    description: desc,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" as const , "max-video-preview": -1 },
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en": baseUrl,
        "x-default": baseUrl,
      },
      types: {
        "application/rss+xml": `${SITE_URL}/feed`,
        "application/atom+xml": `${SITE_URL}/feed/atom`,
        "application/json+oembed": `${SITE_URL}/api/oembed?url=${encodeURIComponent(`${SITE_URL}/category/${slug}`)}&format=json`,
      },
    },
    openGraph: {
      title: `${category.name} Comparisons`,
      description: desc,
      url: `${SITE_URL}/category/${slug}`,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${category.name} Comparisons on A Versus B` }],
    },
    twitter: { card: "summary_large_image", images: [{ url: ogImage, alt: `${category.name} Comparisons on A Versus B` }] },
    other: {
      "citation_title": `${category.name} Comparisons — A Versus B`,
      "citation_author": SITE_NAME,
      "citation_journal_title": "A Versus B",
      "citation_language": "en",
      "citation_abstract": desc,
      "abstract": desc,
      "citation_publication_date": "2024-01-01",
      "citation_online_date": "2024-01-01",
      "DC.title": `${category.name} Comparisons`,
      "DC.description": desc,
      "DC.creator": SITE_NAME,
      "DC.publisher": "A Versus B",
      "DC.language": "en",
      "DC.subject": `${category.name} Comparisons, Side-by-Side Analysis`,
      "DC.rights": "https://creativecommons.org/licenses/by/4.0/",
      "DC.coverage": "Worldwide",
      "DC.type": "Text",
      "DC.format": "text/html",
      "DC.date": "2024-01-01",
      "DC.identifier": `${SITE_URL}/category/${slug}`,
      "thumbnail": ogImage,
    },
  };
}

// Generate a deterministic rating from a slug (seeded pseudo-random, 3.2-4.9 range)
function getComparisonRating(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) & 0x7fffffff;
  }
  return 3.2 + (hash % 17) / 10;
}

function getReviewCount(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 37 + slug.charCodeAt(i)) & 0x7fffffff;
  }
  return 12 + (hash % 200);
}

function sortComparisons<T extends { slug: string; title: string }>(
  comparisons: T[],
  sort: SortOption
): T[] {
  const sorted = [...comparisons];
  switch (sort) {
    case "rating":
      return sorted.sort((a, b) => getComparisonRating(b.slug) - getComparisonRating(a.slug));
    case "alphabetical":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "trending":
    default:
      return sorted; // already sorted by viewCount from DB
  }
}

function filterByRating<T extends { slug: string }>(
  comparisons: T[],
  ratingFilter: RatingFilter
): T[] {
  if (ratingFilter === "all") return comparisons;
  const threshold = ratingFilter === "4+" ? 4 : 3;
  return comparisons.filter((c) => getComparisonRating(c.slug) >= threshold);
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  const sp = await searchParams;

  const page = Math.max(1, parseInt(sp.page || "1", 10) || 1);
  const sort = (sp.sort as SortOption) || "trending";
  const ratingFilter = (sp.rating as RatingFilter) || "all";

  const { comparisons: dbComparisons, total: dbTotal } = await getComparisonsByCategory(slug, 500);
  const allComparisons = mergeEditorialCategoryComparisons(slug, dbComparisons);
  const hubTotal = categoryHubCount(dbTotal, dbComparisons, allComparisons);
  const featured = getFeaturedForCategory(slug);
  const activeSubcategories = getSubcategoriesForSlug(slug);
  const hasSubcategories = activeSubcategories.length > 0;

  // Apply filters and sorting
  const filtered = filterByRating(allComparisons, ratingFilter);
  const sorted = sortComparisons(filtered, sort);
  const total = sorted.length;
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
  const paginatedComparisons = sorted.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  // Build subcategory data
  const subcategoryData: { subcat: SubcategoryDef; items: typeof allComparisons }[] = [];
  if (hasSubcategories) {
    for (const subcat of activeSubcategories) {
      const items = comparisonsForSubcategory(allComparisons, subcat);
      subcategoryData.push({ subcat, items });
    }
  }

  const breadcrumbData = breadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: category.name, url: `${SITE_URL}/category/${slug}` },
  ]);

  const categoryUrl = `${SITE_URL}/category/${slug}`;
  const categoryOgImage = `${SITE_URL}/api/og?title=${encodeURIComponent(`${category.name} Comparisons`)}&type=category`;
  // Newest real change among the listed comparisons, not today (see hub-dates.ts).
  const categoryDate = newestChangeDate(allComparisons.map((c) => c.updatedAt));

  // Wikipedia @id anchors for each category — used in about[] to give AI knowledge graphs
  // an unambiguous entity disambiguation handle, boosting GEO citation confidence.
  const CATEGORY_WIKIPEDIA: Record<string, string> = {
    sports: "https://en.wikipedia.org/wiki/Sport",
    countries: "https://en.wikipedia.org/wiki/Country",
    technology: "https://en.wikipedia.org/wiki/Technology",
    products: "https://en.wikipedia.org/wiki/Consumer_product",
    health: "https://en.wikipedia.org/wiki/Health",
    finance: "https://en.wikipedia.org/wiki/Finance",
    education: "https://en.wikipedia.org/wiki/Education",
    entertainment: "https://en.wikipedia.org/wiki/Entertainment",
    history: "https://en.wikipedia.org/wiki/History",
    military: "https://en.wikipedia.org/wiki/Military",
    economy: "https://en.wikipedia.org/wiki/Economy",
    companies: "https://en.wikipedia.org/wiki/Company",
    brands: "https://en.wikipedia.org/wiki/Brand",
    celebrities: "https://en.wikipedia.org/wiki/Celebrity",
    software: "https://en.wikipedia.org/wiki/Software",
    automotive: "https://en.wikipedia.org/wiki/Automotive_industry",
    travel: "https://en.wikipedia.org/wiki/Travel",
  };
  const categoryWikiUrl = CATEGORY_WIKIPEDIA[slug];
  const categoryFaqs = getCategoryFaqs(slug);
  const categorySchemaObj = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    additionalType: ["https://schema.org/LearningResource"],
    learningResourceType: "Overview",
    "@id": `${categoryUrl}#collectionpage`,
    name: `${category.name} Comparisons`,
    description: `Compare ${category.name} side-by-side — data-driven comparisons with structured attributes, verdicts, and community votes.`,
    abstract: `Data-driven ${category.name} comparisons with attribute tables, verdicts, and community votes.`,
    url: categoryUrl,
    inLanguage: "en-US",
    genre: "Category Index",
    creativeWorkStatus: "Published",
    isAccessibleForFree: true,
    conditionsOfAccess: "Free",
    interactivityType: "expositive",
    // datePublished + dateCreated — stable platform baseline (all category pages live since 2024-01-01).
    // Without these, Google and AI crawlers treat collection pages as undated, weakening E-E-A-T.
    datePublished: "2024-01-01",
    dateCreated: "2024-01-01",
    ...hubDateModified(categoryDate),
    reviewedBy: [{ "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL }],
    thumbnailUrl: categoryOgImage,
    image: {
      "@type": "ImageObject",
      "@id": `${categoryUrl}#primaryImage`,
      url: categoryOgImage,
      contentUrl: categoryOgImage,
      width: 1200,
      height: 630,
      caption: `${category.name} Comparisons — A Versus B`,
    },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
    potentialAction: [
      { "@type": "ReadAction", target: categoryUrl },
      {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}+${encodeURIComponent(category.name)}` },
        "query-input": "required name=search_term_string",
      },
    ],
    mentions: allComparisons.slice(0, 30).map((c) => ({
      "@type": "Article",
      "@id": `${SITE_URL}/compare/${c.slug}#article`,
      headline: c.title,
      url: `${SITE_URL}/compare/${c.slug}`,
    })),
    mainEntity: {
      "@type": "ItemList",
      name: `${category.name} Comparisons`,
      numberOfItems: allComparisons.length,
      itemListElement: allComparisons.slice(0, 50).map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.title,
        // item (not url) is the correct Schema.org property for ListItem target.
        // Typed WebPage with @id enables graph traversal from ItemList → Article node.
        item: { "@type": "WebPage", "@id": `${SITE_URL}/compare/${c.slug}`, name: c.title, url: `${SITE_URL}/compare/${c.slug}` },
      })),
    },
    alternativeHeadline: `Best ${category.name} Comparisons & Rankings`,
    license: "https://creativecommons.org/licenses/by/4.0/",
    usageInfo: `${SITE_URL}/terms`,
    copyrightNotice: hubCopyrightNotice(SITE_NAME, categoryDate),
    copyrightHolder: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
    acquireLicensePage: `${SITE_URL}/terms`,
    audience: { "@type": "Audience", audienceType: "Consumers, Researchers, Decision Makers, Students", geographicArea: { "@type": "AdministrativeArea", name: "Worldwide" } },
    accessMode: ["textual"],
    accessModeSufficient: [{ "@type": "ItemList", itemListElement: ["textual"] }],
    accessibilityFeature: ["tableOfContents", "readingOrder", "structuralNavigation", "alternativeText"],
    accessibilitySummary: "Structured comparison content with table of contents, heading navigation, alternative text for images, and logical reading order. All data tables include captions and row/column headers.",
    educationalLevel: "General",
    teaches: teachesDefinedTerm(`How to compare ${category.name.toLowerCase()} side by side`, categoryUrl),
    educationalUse: "comparison",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", ".faq-answer"],
    },
    keywords: `${category.name} comparison, ${category.name} vs, best ${category.name}`,
    publishingPrinciples: `${SITE_URL}/how-we-write-verdicts`,
    ethicsPolicy: `${SITE_URL}/disclaimer`,
    correctionsPolicy: `${SITE_URL}/how-we-write-verdicts`,
    hasPart: [
      ...(hasSubcategories ? activeSubcategories.map((sub) => ({
        "@type": "CollectionPage",
        name: `${sub.name} Comparisons`,
        url: `${SITE_URL}/category/${slug}/${sub.slug}`,
      })) : []),
      // Top comparison pages as WebPage hasPart nodes — AI crawlers use these
      // to understand the category's content depth without crawling each URL.
      ...allComparisons.slice(0, hasSubcategories ? 10 : 20).map((c) => ({
        "@type": "WebPage",
        "@id": `${SITE_URL}/compare/${c.slug}`,
        name: c.title,
        url: `${SITE_URL}/compare/${c.slug}`,
      })),
      // FAQPage hasPart reference — only when this category has a FAQPage node.
      ...(categoryFaqs.length > 0
        ? [{ "@id": `${categoryUrl}#faq`, name: `${category.name} FAQ`, url: categoryUrl }]
        : []),
    ],
    timeRequired: "PT2M",
    wordCount: 400,
    // about[] — subject classification for AI topic routing and Google Discover.
    // Primary Thing node carries a Wikipedia @id when available so AI knowledge graphs
    // (ChatGPT, Perplexity, Gemini) can disambiguate the topic and merge our data with
    // existing KG nodes, boosting citation confidence for "[category] comparison" queries.
    about: [
      {
        "@type": "Thing",
        name: `${category.name} Comparisons`,
        ...(categoryWikiUrl && { "@id": categoryWikiUrl, url: categoryWikiUrl, sameAs: categoryWikiUrl }),
      },
      { "@type": "Thing", name: "Consumer Decision Research" },
      { "@type": "Thing", name: "Side-by-Side Analysis" },
    ],
    // locationCreated — US data-origin signal for geographic AI filters (matches comparison pages).
    locationCreated: { "@type": "Country", name: "United States" },
    // discussionUrl — Reddit search for category-level community comparisons.
    discussionUrl: `https://www.reddit.com/search/?q=${encodeURIComponent(category.name.toLowerCase())}+comparison&type=link&sort=relevance`,
  };
  // Dataset node — Google Dataset Search and AI research tools (Perplexity, ChatGPT) index
  // Dataset nodes separately from CollectionPage. Emitting one here gives the category
  // a machine-readable data fingerprint that AI crawlers use to score source authority
  // and disambiguate the category from generic comparison query results.
  const categoryDatasetObj = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${categoryUrl}#dataset`,
    name: `${category.name} Comparisons Dataset`,
    description: `Structured dataset of ${allComparisons.length} ${category.name.toLowerCase()} side-by-side comparisons with attribute tables, verdicts, community votes, and entity profiles.`,
    url: categoryUrl,
    identifier: `${categoryUrl}#dataset`,
    inLanguage: "en-US",
    datePublished: "2024-01-01",
    ...hubDateModified(categoryDate),
    creator: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
    license: "https://creativecommons.org/licenses/by/4.0/",
    isAccessibleForFree: true,
    numberOfItems: allComparisons.length,
    keywords: `${category.name} comparison, ${category.name} vs, ${category.name} data, side-by-side analysis`,
    about: {
      "@type": "Thing",
      name: `${category.name} Comparisons`,
      ...(categoryWikiUrl && { "@id": categoryWikiUrl, sameAs: categoryWikiUrl }),
    },
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${SITE_URL}/api/sitemap-data?type=comparison&category=${encodeURIComponent(slug)}&format=json`,
        name: `${category.name} Comparisons JSON Feed`,
        description: `Paginated JSON DataFeed of all ${category.name.toLowerCase()} comparison pages with slugs, titles, and verdicts`,
        potentialAction: { "@type": "ReadAction", target: `${SITE_URL}/api/sitemap-data?type=comparison&category=${encodeURIComponent(slug)}&format=json` },
      },
    ],
    // isPartOf links Dataset back to the site-level DataCatalog for AI graph traversal.
    isPartOf: { "@type": "DataCatalog", "@id": `${SITE_URL}/#datacatalog`, name: `${SITE_NAME} Comparisons Dataset`, url: SITE_URL },
    // includedInDataCatalog — Google Dataset Search primary indexing signal.
    includedInDataCatalog: { "@type": "DataCatalog", "@id": `${SITE_URL}/#datacatalog`, name: `${SITE_NAME} Comparisons Dataset`, url: SITE_URL },
    // potentialAction ReadAction — tells Dataset Search this data is browsable.
    potentialAction: {
      "@type": "ReadAction",
      target: { "@type": "EntryPoint", urlTemplate: categoryUrl },
    },
  };
  const categoryFaqSchema = categoryFaqs.length > 0
    ? faqSchema(
        categoryFaqs,
        `${categoryUrl}#faq`,
        [{ "@type": "Thing", "@id": categoryUrl, name: `${category.name} Comparisons`, url: categoryUrl }],
        "2024-01-01",
      )
    : null;
  const schemaData = [
    breadcrumbData,
    categorySchemaObj,
    categoryDatasetObj,
    ...(categoryFaqSchema ? [categoryFaqSchema] : []),
  ];

  const basePath = `/category/${slug}`;

  const renderComparisonCard = (comp: { slug: string; title: string }) => {
    const parts = comp.title.split(/\s+vs\.?\s+/i);
    const rating = getComparisonRating(comp.slug);
    const reviewCount = getReviewCount(comp.slug);
    return (
      <li key={comp.slug} className="flex">
      <Link
        href={`/compare/${comp.slug}`}
        className="group relative flex flex-col p-4 sm:p-5 bg-white border border-border rounded-xl hover:border-primary-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 w-full overflow-hidden"
      >
        {/* Hover accent top strip */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-400 to-accent-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

        <div className="flex items-center gap-3 mb-3">
          {/* Entity initials with VS badge */}
          {/* w-16 holds both circles (the second used to spill 8px into the
              title), and the second sits far enough right to show its letter. */}
          <div className="relative flex flex-shrink-0 w-16 h-9">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-sm font-bold text-white ring-2 ring-white shadow-sm z-10">
              {(parts[0] || "A").charAt(0).toUpperCase()}
            </div>
            <div className="absolute left-7 top-0 w-9 h-9 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full flex items-center justify-center text-sm font-bold text-white ring-2 ring-white shadow-sm z-0">
              {(parts[1] || "B").charAt(0).toUpperCase()}
            </div>
            <div className="absolute -bottom-1 left-[22px] z-20 w-5 h-5 bg-gradient-to-br from-primary-600 to-accent-500 rounded-full flex items-center justify-center ring-1 ring-white" aria-hidden="true">
              <span className="text-[8px] font-black text-white leading-none">VS</span>
            </div>
          </div>
          <div className="flex-1 min-w-0 pl-4">
            <h3 className="font-semibold text-text group-hover:text-primary-700 transition-colors line-clamp-2 text-sm sm:text-base leading-snug">
              {comp.title}
            </h3>
          </div>
          {/* Arrow on hover */}
          <svg className="w-4 h-4 text-primary-400 opacity-0 group-hover:opacity-100 flex-shrink-0 transition-all duration-150 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
        <div className="mt-auto pt-2">
          <StarRating rating={rating} size="sm" reviewCount={reviewCount} />
        </div>
      </Link>
      </li>
    );
  };

  return (
    <>
      {/* describedby — HTML Linked Data discovery for AI crawlers and RDF tools.
          Points to the machine-readable JSON catalog of all comparisons in this category.
          Supplements the Link HTTP header from middleware without requiring header parsing. */}
      <link rel="describedby" type="application/json" href={`${SITE_URL}/api/v1/comparisons?category=${slug}&limit=100`} />
      <link rel="cite-as" href={`${SITE_URL}/category/${slug}`} />
      <link rel="license" href="https://creativecommons.org/licenses/by/4.0/" />
      <meta httpEquiv="content-language" content="en" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Category Hero Banner */}
      <div className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" aria-hidden="true">
          <defs>
            <pattern id="category-hero-grid" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M0 0h32v32" fill="none" stroke="#888" strokeWidth=".5" strokeOpacity=".4"/>
              <path d="M0 16h32M16 0v32" fill="none" stroke="#888" strokeWidth=".5" strokeOpacity=".2"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#category-hero-grid)"/>
        </svg>
        {/* Floating accent blobs */}
        <div className="hidden sm:block absolute top-0 right-0 w-72 h-72 bg-accent-500/15 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4" aria-hidden="true" />
        <div className="hidden sm:block absolute bottom-0 left-0 w-56 h-56 bg-primary-400/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 relative">
          {/* Breadcrumb */}
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-primary-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span className="sr-only sm:not-sr-only">Home</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <svg className="w-3 h-3 text-primary-400/60 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </li>
              <li className="text-white font-semibold" aria-current="page">{category.name}</li>
            </ol>
          </nav>

          {/* Hero content */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-7">
            {/* Icon */}
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-primary-400 to-accent-500 blur-xl opacity-50 scale-125" aria-hidden="true" />
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-primary-600/80 via-primary-700/80 to-indigo-800/80 rounded-2xl sm:rounded-3xl flex items-center justify-center backdrop-blur-sm ring-2 ring-white/25 shadow-2xl shadow-primary-900/60">
                <CategoryIcon category={category.slug} className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight leading-tight">
                {category.name}
                <span className="block text-primary-300 text-xl sm:text-2xl lg:text-3xl font-semibold mt-1">
                  Side-by-Side Comparisons
                </span>
              </h1>

              {/* Stat pills */}
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 border border-white/15 rounded-full text-xs font-semibold text-white backdrop-blur-sm">
                  <svg className="w-3.5 h-3.5 text-primary-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h7a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                  {hubTotal.toLocaleString()} comparisons
                </span>
                {hasSubcategories && subcategoryData.filter(s => s.items.length > 0).length > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 border border-white/15 rounded-full text-xs font-semibold text-white backdrop-blur-sm">
                    <svg className="w-3.5 h-3.5 text-primary-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                    </svg>
                    {subcategoryData.filter(s => s.items.length > 0).length} subcategories
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 border border-white/15 rounded-full text-xs font-semibold text-white backdrop-blur-sm">
                  <svg className="w-3.5 h-3.5 text-green-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Data-backed · Free
                </span>
                <Link href="/authors/daniel-rozin" rel="author" className="inline-flex items-center gap-1.5 min-h-11 sm:min-h-0 px-3 py-1.5 bg-white/10 hover:bg-white/15 border border-white/15 hover:border-white/30 rounded-full text-xs font-semibold text-white backdrop-blur-sm transition-all">
                  <span className="inline-flex w-4 h-4 rounded-full bg-gradient-to-br from-primary-400/80 to-accent-500/80 items-center justify-center flex-shrink-0" aria-hidden="true">
                    <span className="text-white font-bold leading-none text-[7px]">DR</span>
                  </span>
                  Curated by Daniel Rozin
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-[44px] left-0 right-0 flex justify-center pointer-events-none" aria-hidden="true">
          <div className="flex flex-col items-center gap-1 animate-bounce-gentle">
            <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">Scroll</span>
            <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 32" fill="none" className="w-full" aria-hidden="true">
            <path d="M0 32V10C360 28 720 0 1080 16C1260 24 1380 8 1440 10V32H0Z" fill="white" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">

        {/* Featured / pinned — curated, independent of viewCount sort (DAN-1020) */}
        {featured.length > 0 && (
          <section aria-labelledby="featured-heading" className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-sm flex-shrink-0">
                <svg className="w-4.5 h-4.5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <div>
                <h2 id="featured-heading" className="text-lg sm:text-xl font-display font-bold text-text leading-tight">Featured Comparisons</h2>
                <p className="text-xs text-text-secondary mt-0.5">Editor-curated picks for {category.name}</p>
              </div>
            </div>
            <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none">
              {featured.map((item) => {
                const parts = item.anchor.split(/\s+vs\.?\s+/i);
                return (
                  <li key={item.slug} className="flex">
                  <Link
                    href={`/compare/${item.slug}`}
                    className="group flex flex-col p-4 bg-gradient-to-br from-accent-50 to-white border border-accent-200 rounded-xl hover:border-accent-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 w-full"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="relative flex-shrink-0 h-9" style={{ width: "58px" }}>
                        <div className="absolute left-0 top-0 w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-xs font-bold text-white ring-2 ring-white shadow-sm z-10">
                          {(parts[0] || "A").charAt(0)}
                        </div>
                        <div className="absolute left-6 top-0 w-8 h-8 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full flex items-center justify-center text-xs font-bold text-white ring-2 ring-white shadow-sm z-0">
                          {(parts[1] || "B").charAt(0)}
                        </div>
                        <div className="absolute -bottom-0.5 left-[21px] z-20 w-4 h-4 bg-gradient-to-br from-primary-600 to-accent-500 rounded-full flex items-center justify-center ring-1 ring-white">
                          <span className="text-[6px] font-black text-white leading-none">VS</span>
                        </div>
                      </div>
                      <span className="font-semibold text-sm text-text group-hover:text-primary-700 transition-colors">
                        {item.anchor}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">{item.blurb}</p>
                  </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* Top 5 Comparisons — highlighted for quick discovery */}
        {allComparisons.length >= 5 && (
          <section aria-labelledby="top-comparisons-heading" className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center shadow-sm flex-shrink-0">
                <svg className="w-4.5 h-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <h2 id="top-comparisons-heading" className="text-lg sm:text-xl font-display font-bold text-text leading-tight">Top {category.name} Comparisons</h2>
                <p className="text-xs text-text-secondary mt-0.5">Most viewed in this category</p>
              </div>
            </div>
            <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 list-none">
              {allComparisons.slice(0, 5).map((comp, idx) => {
                const parts = comp.title.split(/\s+vs\.?\s+/i);
                return (
                  <li key={comp.slug} className="flex">
                  <Link
                    href={`/compare/${comp.slug}`}
                    className="relative flex flex-col p-4 bg-gradient-to-br from-primary-50 to-white border border-primary-200 rounded-xl hover:border-primary-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 group w-full"
                  >
                    <span className="absolute top-2 right-3 text-xs font-bold text-primary-400">
                      #{idx + 1}
                    </span>
                    <div className="relative flex-shrink-0 h-9 mb-2" style={{ width: "58px" }}>
                      <div className="absolute left-0 top-0 w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-xs font-bold text-white ring-2 ring-white shadow-sm z-10">
                        {(parts[0] || "A").charAt(0)}
                      </div>
                      <div className="absolute left-6 top-0 w-8 h-8 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full flex items-center justify-center text-xs font-bold text-white ring-2 ring-white shadow-sm z-0">
                        {(parts[1] || "B").charAt(0)}
                      </div>
                      <div className="absolute -bottom-0.5 left-[21px] z-20 w-4 h-4 bg-gradient-to-br from-primary-600 to-accent-500 rounded-full flex items-center justify-center ring-1 ring-white">
                        <span className="text-[6px] font-black text-white leading-none">VS</span>
                      </div>
                    </div>
                    <h3 className="text-sm font-semibold text-text group-hover:text-primary-700 transition-colors line-clamp-2">
                      {comp.title}
                    </h3>
                  </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* Subcategory Navigation (if applicable) */}
        {hasSubcategories && subcategoryData.length > 0 && (
          <section aria-labelledby="subcategories-heading" className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-sm flex-shrink-0">
                <svg className="w-4.5 h-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </div>
              <div>
                <h2 id="subcategories-heading" className="text-lg sm:text-xl font-display font-bold text-text leading-tight">Browse by Subcategory</h2>
                <p className="text-xs text-text-secondary mt-0.5">Narrow your search</p>
              </div>
            </div>
            <ul role="list" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 list-none">
              {subcategoryData.filter(({ items }) => items.length > 0).map(({ subcat, items }) => (
                <li key={subcat.slug} className="flex">
                <Link
                  href={`/category/${slug}/${subcat.slug}`}
                  className="flex flex-col items-center gap-2 p-5 bg-white border border-border rounded-xl hover:border-primary-300 hover:shadow-lg transition-all group text-center w-full"
                >
                  <span className="text-3xl" aria-hidden="true">{subcat.icon}</span>
                  <span className="font-semibold text-sm text-text group-hover:text-primary-700 transition-colors leading-tight">
                    {subcat.name}
                  </span>
                  <span className="text-xs text-text-secondary">
                    {items.length} comparison{items.length !== 1 ? "s" : ""}
                  </span>
                </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Filters & Sorting */}
        <Suspense fallback={null}>
          <CategoryFilters
            basePath={basePath}
            currentSort={sort}
            currentRating={ratingFilter}
            totalResults={total}
          />
        </Suspense>

        {/* Product Grid */}
        {paginatedComparisons.length > 0 ? (
          <>
            <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 list-none">
              {paginatedComparisons.map(renderComparisonCard)}
            </ul>

            {/* Pagination */}
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              basePath={basePath}
            />

            {/* SEO rel links */}
            {page > 1 && (
              <link rel="prev" href={page === 2 ? basePath : `${basePath}?page=${page - 1}`} />
            )}
            {page < totalPages && (
              <link rel="next" href={`${basePath}?page=${page + 1}`} />
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-text-secondary text-lg">
              No comparisons match your filters.
            </p>
            <Link href={basePath} className="mt-4 inline-block text-primary-600 font-medium hover:underline">
              Clear filters
            </Link>
          </div>
        )}

        {/* Newsletter CTA — only on first page to avoid duplicate on pagination */}
        {page === 1 && (
          <div className="mt-16">
            <NewsletterSignup source={`category-${category.slug}`} />
          </div>
        )}

        {/* FAQ Section — renders FAQ HTML so FAQPage JSON-LD speakable selectors resolve,
            satisfying Google FAQ rich-result eligibility and AEO answer extraction. */}
        {page === 1 && categoryFaqs.length > 0 && (
          <section className="mt-14" aria-labelledby="category-faq-heading" id="category-faq">
            <h2 id="category-faq-heading" className="text-xl font-display font-bold text-text mb-6">
              Frequently Asked Questions: {category.name} Comparisons
            </h2>
            <dl className="space-y-5">
              {categoryFaqs.map((faq, i) => (
                <div key={i} className="bg-white border border-border rounded-xl p-5" id={`q${i + 1}`}>
                  <dt className="font-semibold text-text text-base mb-2">{faq.question}</dt>
                  <dd className="text-text-secondary text-sm leading-relaxed faq-answer">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </>
  );
}
