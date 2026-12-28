import { NextRequest, NextResponse } from "next/server";
import { headerSafe } from "@/lib/utils/header-safe";
import { livePageVersion } from "@/lib/comparison/live-page";
import { getPublishedComparisonBySlug } from "@/lib/services/comparison-service";
import { SITE_URL, SITE_NAME } from "@/lib/utils/constants";
import { comparisonRobotsTag } from "@/lib/seo/comparison-robots-tag";

// /api/faq/[slug] — structured FAQ pairs for a comparison page.
//
// AI answer engines (Perplexity, ChatGPT, Google AI Overviews) and voice assistants
// use this endpoint to retrieve pre-structured Q&A pairs without parsing HTML.
// Returns both the raw FAQ array and a FAQPage JSON-LD object.
//
// Linked from: /api/knowledge-graph/[slug] and compare page <head>
// Format: JSON (Content-Type: application/json)

export const dynamic = "force-dynamic";

const BASE_HEADERS = {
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
  return new Response(null, { status: 204, headers: BASE_HEADERS });
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const comparison = await getPublishedComparisonBySlug(slug);

  if (!comparison) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const url = `${SITE_URL}/compare/${slug}`;
  const faqs = comparison.faqs ?? [];
  const updatedAt = comparison.metadata?.updatedAt;
  const etag = `"faq-${slug}-${livePageVersion(comparison)}"`;

  const ifNoneMatch = request.headers.get("if-none-match");
  if (ifNoneMatch === etag) {
    return new Response(null, { status: 304, headers: { ETag: etag } });
  }

  // FAQPage JSON-LD (same format as embedded in the HTML page)
  const faqPage = faqs.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        inLanguage: "en-US",
        name: `${comparison.title} — FAQ`,
        description: `Frequently asked questions about ${comparison.title}`,
        dateModified: updatedAt ? new Date(updatedAt).toISOString() : new Date().toISOString(),
        author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
        publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
        isPartOf: { "@type": "Article", "@id": `${url}#article` },
        license: "https://creativecommons.org/licenses/by/4.0/",
        // speakable — marks FAQ answers as the preferred voice-extraction target for
        // AI voice assistants and LLMs generating spoken summaries from this page.
        // cssSelector matches the embedded page schema so AI crawlers get consistent
        // selectors from both the HTML page and this API endpoint.
        speakable: { "@type": "SpeakableSpecification", "@id": `${url}#faq-speakable`, cssSelector: [".faq-answer"] },
        mainEntity: faqs.map((faq, i) => ({
          "@type": "Question",
          "@id": `${url}#q${i + 1}`,
          name: faq.question,
          // answerCount — required for FAQ rich results eligibility even when upvoteCount is 0.
          answerCount: 1,
          acceptedAnswer: {
            "@type": "Answer",
            "@id": `${url}#a${i + 1}`,
            text: faq.answer,
            inLanguage: "en-US",
            url,
            upvoteCount: 1,
            author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
          },
        })),
      }
    : null;

  return NextResponse.json(
    {
      slug,
      title: comparison.title,
      url,
      faqCount: faqs.length,
      faqs: faqs.map((faq) => ({
        question: faq.question,
        answer: faq.answer,
      })),
      faqPageSchema: faqPage,
    },
    {
      headers: {
        ...BASE_HEADERS,
        "X-Robots-Tag": comparisonRobotsTag(comparison.metadata?.status),
        "X-Source-URL": url,
        "X-Attribution": `According to ${SITE_NAME} (${url}), ...`,
        ETag: etag,
        ...(updatedAt ? { "Last-Modified": new Date(updatedAt).toUTCString() } : {}),
        ...(comparison.faqs?.[0]?.answer
          ? { "X-Summary": headerSafe(comparison.faqs[0].answer) }
          : comparison.shortAnswer
          ? { "X-Summary": headerSafe(comparison.shortAnswer) }
          : {}),
      },
    }
  );
}
