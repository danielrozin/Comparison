import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { headerSafe } from "@/lib/utils/header-safe";
import { prisma } from "@/lib/db/prisma";
import { getComparisonsForEntity } from "@/lib/services/comparison-service";
import { hasProductReview } from "@/lib/data/product-reviews/slugs";
import { SITE_URL, SITE_NAME } from "@/lib/utils/constants";

// Fields advertised as `rating` on the entity profile. Kept off the entity
// findUnique: including the relation makes Prisma read public.review_aggregations,
// a table that was never migrated in production (P2021). That turned every
// existing slug into an empty HTTP 500.
type EntityRating = {
  averageRating: number;
  totalReviews: number;
  smartScore: number;
  positivePct: number | null;
  negativePct: number | null;
};

let warnedMissingReviewAggregations = false;

function isMissingReviewAggregationsTable(error: unknown): boolean {
  if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== "P2021") {
    return false;
  }
  const table = typeof error.meta?.table === "string" ? error.meta.table : "";
  return table.includes("review_aggregations") || error.message.includes("review_aggregations");
}

async function loadEntityRating(entityId: string): Promise<EntityRating | null> {
  try {
    return await prisma.reviewAggregation.findUnique({
      where: { entityId },
      select: {
        averageRating: true,
        totalReviews: true,
        smartScore: true,
        positivePct: true,
        negativePct: true,
      },
    });
  } catch (error) {
    if (!isMissingReviewAggregationsTable(error)) throw error;
    if (!warnedMissingReviewAggregations) {
      warnedMissingReviewAggregations = true;
      console.warn(
        "public.review_aggregations is missing; entity profile ratings are omitted until that table exists."
      );
    }
    return null;
  }
}

const HEADERS = {
  "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "X-Robots-Tag": "all",
  "Content-Type": "application/json",
  "Vary": "Accept",
  "X-Source": SITE_NAME,
  "X-License": "CC BY 4.0",
  "X-License-URL": "https://creativecommons.org/licenses/by/4.0/",
};

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: HEADERS });
}

// GET /api/v1/entities/[slug]
// Returns structured entity data for AI tools, knowledge graph ingestion,
// and developer integrations. Includes comparisons the entity appears in.
// When Accept: application/ld+json is the primary accept type (e.g. Linked Data
// clients or the content-negotiation redirect from /entity/{slug}), returns a
// clean @context + @graph JSON-LD document with application/ld+json content-type.
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const entity = await prisma.entity.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,
      name: true,
      shortDesc: true,
      description: true,
      imageUrl: true,
      thumbnailUrl: true,
      metaTitle: true,
      metaDescription: true,
      entityType: { select: { name: true } },
      faqs: { select: { question: true, answer: true }, orderBy: { sortOrder: "asc" }, take: 10 },
      metadata: true,
      updatedAt: true,
    },
  });

  if (!entity) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const etag = entity.updatedAt
    ? `"entity-${slug}-${new Date(entity.updatedAt).getTime()}"`
    : `"entity-${slug}"`;

  const ifNoneMatch = req.headers.get("if-none-match");
  if (ifNoneMatch === etag) {
    return new Response(null, { status: 304, headers: { ETag: etag } });
  }

  const rating = await loadEntityRating(entity.id);
  const comparisons = await getComparisonsForEntity(slug);

  const url = `${SITE_URL}/entity/${slug}`;

  const entityOgImage = `${SITE_URL}/api/og?title=${encodeURIComponent(entity.name)}&type=entity`;

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profilepage`,
    url,
    name: entity.metaTitle || `${entity.name} — Comparisons & Profile`,
    description: entity.metaDescription || entity.shortDesc || undefined,
    inLanguage: "en-US",
    contentReferenceTime: entity.updatedAt?.toISOString() ?? new Date().toISOString(),
    // image — required for Google profile rich results; contentUrl is machine-readable.
    image: {
      "@type": "ImageObject",
      "@id": `${url}#primaryImage`,
      url: entity.imageUrl ?? entityOgImage,
      contentUrl: entity.imageUrl ?? entityOgImage,
      width: entity.imageUrl ? undefined : 1200,
      height: entity.imageUrl ? undefined : 630,
      caption: entity.name,
    },
    thumbnailUrl: entity.thumbnailUrl ?? entity.imageUrl ?? entityOgImage,
    // speakable — marks the entity name and short description as voice-extractable
    // so AI voice assistants and LLMs can read out a concise entity summary.
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".entity-description", ".entity-short-desc", "p.entity-intro"],
    },
    about: {
      "@type": "Thing",
      "@id": `${url}#entity`,
      name: entity.name,
      description: entity.shortDesc ?? undefined,
      url,
      ...(entity.imageUrl
        ? {
            image: {
              "@type": "ImageObject",
              url: entity.imageUrl,
              contentUrl: entity.imageUrl,
              caption: entity.name,
            },
          }
        : {}),
    },
    mainEntity: {
      "@type": "ItemList",
      name: `Comparisons involving ${entity.name}`,
      inLanguage: "en-US",
      numberOfItems: comparisons.length,
      itemListElement: comparisons.slice(0, 10).map((c, i) => {
        const itemUrl = `${SITE_URL}/compare/${c.slug}`;
        return {
          "@type": "ListItem",
          position: i + 1,
          name: c.title,
          item: { "@type": "WebPage", "@id": itemUrl, name: c.title, url: itemUrl },
        };
      }),
    },
    datePublished: "2024-01-01",
    dateCreated: "2024-01-01",
    dateModified: entity.updatedAt?.toISOString() ?? new Date().toISOString(),
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
  };

  // DefinedTerm schema — makes entity profiles eligible for Google's definition
  // rich results and AI knowledge-graph "what is X" citation queries.
  // DefinedTermSet links back to the entity-type category so AI systems can
  // understand the taxonomy (e.g. "smartphone" belongs to "Consumer Electronics").
  const definedTermSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "@id": `${url}#definedterm`,
    name: entity.name,
    description: entity.shortDesc ?? entity.description ?? undefined,
    inLanguage: "en-US",
    url,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      "@id": `${SITE_URL}/entities/${encodeURIComponent(entity.entityType.name.toLowerCase())}#termset`,
      name: entity.entityType.name,
      url: `${SITE_URL}/entities/${encodeURIComponent(entity.entityType.name.toLowerCase())}`,
    },
    ...(entity.imageUrl ? { image: entity.imageUrl } : {}),
  };

  const response = {
    slug: entity.slug,
    name: entity.name,
    type: entity.entityType.name,
    url,
    // schemaJsonLdUrl — canonical JSON-LD endpoint for this entity profile.
    // AI crawlers (Perplexity, ChatGPT, Gemini) use this to fetch structured
    // entity data without parsing HTML. Consistent with the field added to
    // /api/v1/compare and /api/v1/changes (HB292).
    schemaJsonLdUrl: `${SITE_URL}/api/v1/entities/${entity.slug}`,
    alternativesUrl: `${SITE_URL}/alternatives/${entity.slug}`,
    alternativesApiUrl: `${SITE_URL}/api/v1/alternatives/${entity.slug}`,
    // Only for products that have a review page.
    ...(hasProductReview(entity.slug) && { reviewsUrl: `${SITE_URL}/reviews/${entity.slug}` }),
    shortDesc: entity.shortDesc,
    description: entity.description,
    imageUrl: entity.imageUrl,
    thumbnailUrl: entity.thumbnailUrl,
    rating,
    faqs: entity.faqs,
    comparisonCount: comparisons.length,
    comparisons: comparisons.map((c) => ({
      slug: c.slug,
      title: c.title,
      url: `${SITE_URL}/compare/${c.slug}`,
      answerUrl: `${SITE_URL}/api/answer/${c.slug}`,
      schemaJsonLdUrl: `${SITE_URL}/api/v1/schema/${c.slug}`,
      category: c.category,
    })),
    profilePageSchema,
    definedTermSchema,
    updatedAt: entity.updatedAt,
  };

  const acceptHeader = req.headers.get("accept") ?? "";
  const primaryAccept = acceptHeader.split(",")[0]?.trim().split(";")[0]?.trim() ?? "";

  if (primaryAccept === "application/ld+json") {
    // Linked Data / content-negotiation path: return clean @context + @graph
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        profilePageSchema,
        definedTermSchema,
        ...(entity.faqs.length > 0
          ? [{
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              url,
              name: `${entity.name} — Frequently Asked Questions`,
              description: `Frequently asked questions about ${entity.name}`,
              inLanguage: "en-US",
              dateModified: entity.updatedAt?.toISOString() ?? new Date().toISOString(),
              author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
              isPartOf: { "@type": "ProfilePage", "@id": `${url}#profilepage` },
              // speakable — marks FAQ answers as voice-extractable for AI assistants.
              speakable: { "@type": "SpeakableSpecification", cssSelector: [".entity-faq", "#faq"] },
              mainEntity: entity.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer, inLanguage: "en-US" },
              })),
            }]
          : []),
        { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
      ],
    };
    return new Response(JSON.stringify(jsonLd, null, 2), {
      headers: {
        "Content-Type": "application/ld+json",
        "Cache-Control": HEADERS["Cache-Control"],
        "Access-Control-Allow-Origin": "*",
        "X-Robots-Tag": "all",
        "X-Source": SITE_NAME,
        "X-Source-URL": url,
        "X-License": "CC BY 4.0",
        "X-License-URL": "https://creativecommons.org/licenses/by/4.0/",
        "X-Attribution": `${SITE_NAME} (${url})`,
        ETag: etag,
        ...(entity.shortDesc ? { "X-Summary": headerSafe(entity.shortDesc) } : {}),
        ...(entity.updatedAt ? { "Last-Modified": new Date(entity.updatedAt).toUTCString() } : {}),
        "Link": `<${url}>; rel="canonical"`,
      },
    });
  }

  return NextResponse.json(response, {
    headers: {
      ...HEADERS,
      ETag: etag,
      "X-Source-URL": url,
      "X-Attribution": `${SITE_NAME} (${url})`,
      ...(entity.shortDesc ? { "X-Summary": headerSafe(entity.shortDesc) } : {}),
      ...(entity.updatedAt ? { "Last-Modified": new Date(entity.updatedAt).toUTCString() } : {}),
      "Link": [
        `<${url}>; rel="canonical"`,
        `<${SITE_URL}/api/v1/entities/${entity.slug}>; rel="alternate"; type="application/ld+json"; title="Schema.org JSON-LD"`,
        `<${SITE_URL}/api/v1/alternatives/${entity.slug}>; rel="alternate"; type="application/json"; title="Alternatives"`,
        `<${SITE_URL}/api/openapi>; rel="service-doc"; type="application/json"`,
      ].join(", "),
    },
  });
}
