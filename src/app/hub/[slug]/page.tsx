import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL, SITE_NAME } from "@/lib/utils/constants";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { getComparisonBySlug } from "@/lib/services/comparison-service";
import { applyCompareContentOverride } from "@/lib/data/compare-content-overrides";
import { filterLiveCompareSlugs } from "@/lib/seo/resolve-internal-links";
import { hubSchemas } from "@/lib/seo/hub-schemas";
import type { ComparisonPageData } from "@/types";
import { NewsletterSignup } from "@/components/engagement/NewsletterSignup";
import { TEMPLATE_CONTENT_YEAR } from "@/lib/seo/content-dates";
import { PartnerLinksBox } from "@/components/affiliate/PartnerLinksBox";
import { partnerLinksForNames } from "@/lib/affiliate/programs";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(HUB_CONFIG).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = HUB_CONFIG[slug];
  if (!hub) return { title: "Not Found" };

  const canonicalUrl = `${SITE_URL}/hub/${hub.slug}`;
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(hub.h1)}&type=hub`;
  return {
    title: hub.title,
    description: hub.description,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" as const , "max-video-preview": -1 },
    },
    alternates: {
      canonical: canonicalUrl,
      languages: { "en": canonicalUrl, "x-default": canonicalUrl },
    },
    openGraph: {
      title: hub.title,
      description: hub.description,
      url: canonicalUrl,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${hub.h1} — A Versus B comparison hub` }],
    },
    twitter: {
      card: "summary_large_image",
      title: hub.title,
      description: hub.description,
      images: [{ url: ogImage, alt: `${hub.h1} — A Versus B comparison hub` }],
    },
    other: {
      "citation_title": hub.title,
      "citation_author": SITE_NAME,
      "citation_journal_title": "A Versus B",
      "citation_language": "en",
      "citation_abstract": hub.description,
      "abstract": hub.description,
      "citation_publication_date": "2024-01-01",
      "DC.title": hub.title,
      "DC.description": hub.description,
      "DC.creator": SITE_NAME,
      "DC.publisher": "A Versus B",
      "DC.language": "en",
      "DC.subject": `${hub.h1}, Comparison Hub`,
      "DC.rights": "https://creativecommons.org/licenses/by/4.0/",
      "DC.coverage": "Worldwide",
      "DC.type": "Text",
      "DC.format": "text/html",
      "DC.date": "2024-01-01",
      "DC.identifier": canonicalUrl,
      "thumbnail": ogImage,
      "twitter:label1": "Content Type",
      "twitter:data1": "Topic Hub",
      "twitter:label2": "Platform",
      "twitter:data2": "A Versus B",
    },
  };
}

export default async function HubPage({ params }: PageProps) {
  const { slug } = await params;
  const hub = HUB_CONFIG[slug];
  if (!hub) notFound();

  // DAN-2581: "did getComparisonBySlug return a row?" is not the same question as
  // "will /compare/{slug} render?". That service call has no status filter and falls
  // back to the mock catalog, so archived rows and fixtures passed this guard and the
  // hub linked them straight into the DAN-2065 404 gate. Resolve against the canonical
  // catalog first, then hydrate only the survivors.
  const liveSlugs = await filterLiveCompareSlugs(hub.comparisonSlugs);
  const spokeResults = await Promise.allSettled(
    liveSlugs.map((s) => getComparisonBySlug(s))
  );
  // The compare page applies hand-checked corrections (compare-content-overrides.ts)
  // on top of the stored row; the hub cards show the same short answer, so apply
  // them here too. Without this, ps5-pro-vs-xbox-series-x's card still quoted the
  // row's old "$499 vs $699" while the page itself said $799.99 vs $899.99.
  const spokes = spokeResults
    .map((r) => (r.status === "fulfilled" ? r.value : null))
    .filter((c): c is ComparisonPageData => c !== null)
    .map((c) => applyCompareContentOverride(c.slug, c));

  const schemas = hubSchemas(hub, spokes);
  // Approved partner programs for the brands compared here (programs.ts). Usually empty.
  const partnerLinks = partnerLinksForNames(spokes.flatMap((spoke) => spoke.entities.map((entity) => entity.name)));

  // ROO-275: optional dated lineup blocks; every link passes the same live gate.
  const lineupBlocks = await Promise.all(
    (hub.lineupBlocks ?? []).map(async (block) => {
      const live = new Set(await filterLiveCompareSlugs(block.links.map((link) => link.slug)));
      return { ...block, links: block.links.filter((link) => live.has(link.slug)) };
    })
  );

  return (
    <>
      {hub.categoryAnchor && (
        <link rel="up" href={`${SITE_URL}/category/${hub.categoryAnchor}`} title={`${hub.h1} category`} />
      )}
      <link rel="cite-as" href={`${SITE_URL}/hub/${hub.slug}`} />
      <link rel="license" href="https://creativecommons.org/licenses/by/4.0/" />
      <meta httpEquiv="content-language" content="en" />
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Hub Hero */}
      <div className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" aria-hidden="true">
          <defs>
            <pattern id="hub-hero-grid" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M0 0h32v32" fill="none" stroke="#888" strokeWidth=".5" strokeOpacity=".4"/>
              <path d="M0 16h32M16 0v32" fill="none" stroke="#888" strokeWidth=".5" strokeOpacity=".2"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hub-hero-grid)"/>
        </svg>
        <div className="hidden sm:block absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" aria-hidden="true" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 relative">
          <nav aria-label="breadcrumb" className="text-sm text-primary-200 mb-5">
            <ol className="flex items-center gap-2 flex-wrap">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-primary-400">/</li>
              <li className="text-white font-medium" aria-current="page">{hub.h1}</li>
            </ol>
          </nav>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight mb-3">{hub.h1}</h1>
          <p id="page-intro" className="text-primary-200 text-sm sm:text-base max-w-2xl">{hub.intro}</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 24" fill="none" className="w-full" aria-hidden="true">
            <path d="M0 24V8C360 20 720 0 1080 12C1260 18 1380 6 1440 8V24H0Z" fill="white" />
          </svg>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        {/* Spoke comparison cards */}
        <section aria-labelledby="comparisons-heading" className="mb-12">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center shadow-sm flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <h2 id="comparisons-heading" className="text-xl font-display font-bold text-text">Featured Comparisons</h2>
          </div>
          {spokes.length === 0 ? (
            <p className="text-text-secondary">Comparisons are being generated. Check back soon.</p>
          ) : (
            <ul role="list" className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none">
              {/* Iterate the resolved spokes, not the raw config slugs: a retired slug
                  is folded onto its survivor, so a config-slug lookup would miss it. */}
              {spokes.map((comp) => {
                const parts = comp.title.split(/\s+vs\.?\s+/i);
                return (
                  <li key={comp.slug} className="flex">
                  <Link
                    href={`/compare/${comp.slug}`}
                    className="flex items-start gap-4 p-5 rounded-xl border border-border hover:border-primary-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 bg-white group relative overflow-hidden w-full"
                  >
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-400 via-accent-500 to-primary-400 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                    <div className="relative flex-shrink-0 mt-0.5 h-10" style={{ width: "64px" }}>
                      <div className="absolute left-0 top-0 w-9 h-9 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-sm font-bold text-white ring-2 ring-white shadow-sm z-10">
                        {(parts[0] || "A").charAt(0)}
                      </div>
                      <div className="absolute left-7 top-0 w-9 h-9 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full flex items-center justify-center text-sm font-bold text-white ring-2 ring-white shadow-sm z-0">
                        {(parts[1] || "B").charAt(0)}
                      </div>
                      <div className="absolute -bottom-0.5 left-[24px] z-20 w-4 h-4 bg-gradient-to-br from-primary-600 to-accent-500 rounded-full flex items-center justify-center ring-1 ring-white">
                        <span className="text-[6px] font-black text-white leading-none">VS</span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-text group-hover:text-primary-700 mb-1 leading-snug transition-colors">
                        {comp.title}
                      </h3>
                      {comp.shortAnswer && (
                        <p className="text-sm text-text-secondary line-clamp-2">{comp.shortAnswer}</p>
                      )}
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary-600 group-hover:text-primary-700 transition-colors">
                        Compare
                        <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-150" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <PartnerLinksBox links={partnerLinks} page={`hub-${hub.slug}`} />

        {/* ROO-275: lineup blocks (links only; no FAQs, no schema) */}
        {lineupBlocks
          .filter((block) => block.links.length + (block.articles?.length ?? 0) > 0)
          .map((block) => (
            <section key={block.id} id={block.id} aria-labelledby={`${block.id}-heading`} className="mb-12">
              <h2 id={`${block.id}-heading`} className="text-xl font-display font-bold text-text mb-3">
                {block.heading}
              </h2>
              <p className="text-sm text-text-secondary mb-1 max-w-3xl">{block.intro}</p>
              <p className="text-xs text-text-secondary mb-4">
                Updated <time dateTime={block.updated}>{block.updated}</time>
              </p>
              <ul role="list" className="grid grid-cols-1 md:grid-cols-3 gap-3 list-none mb-4">
                {block.links.map((link) => (
                  <li key={link.slug} className="flex">
                    <Link
                      href={`/compare/${link.slug}`}
                      className="block w-full p-4 rounded-xl border border-border hover:border-primary-300 hover:shadow-md transition-all bg-white"
                    >
                      <span className="block font-semibold text-text leading-snug">{link.label}</span>
                      <span className="block text-xs text-text-secondary mt-1">{link.note}</span>
                    </Link>
                  </li>
                ))}
                {(block.articles ?? []).map((article) => (
                  <li key={article.href} className="flex">
                    <Link
                      href={article.href}
                      className="block w-full p-4 rounded-xl border border-border hover:border-primary-300 hover:shadow-md transition-all bg-white"
                    >
                      <span className="block font-semibold text-text leading-snug">{article.label}</span>
                      <span className="block text-xs text-text-secondary mt-1">{article.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {block.sources.length > 0 && (
                <div className="text-xs text-text-secondary">
                  <span className="font-semibold">Sources</span>
                  <ul className="list-disc pl-5 mt-1 space-y-0.5">
                    {block.sources.map((source) => (
                      <li key={source.url}>
                        <a href={source.url} rel="noopener" target="_blank" className="hover:underline">
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}

        {/* FAQ section */}
        <section aria-labelledby="faq-heading" className="mb-8">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-sm flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 id="faq-heading" className="text-xl font-display font-bold text-text">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-2">
            {hub.faqs.map((faq, i) => (
              <details key={i} className="group border border-border rounded-xl overflow-hidden bg-surface-alt/40 open:bg-white open:shadow-sm transition-all">
                <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer select-none font-semibold text-text list-none">
                  <span>{faq.q}</span>
                  <svg className="w-4 h-4 flex-shrink-0 text-text-secondary transition-transform duration-200 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-4 pt-0 text-sm text-text-secondary leading-relaxed border-t border-border">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Cite this hub */}
        <section aria-labelledby="hub-cite-heading" className="mt-10 pt-8 border-t border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-slate-500 to-gray-600 flex items-center justify-center shadow-sm flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h2 id="hub-cite-heading" className="text-base font-display font-bold text-text">Cite This Guide</h2>
          </div>
          <p className="text-xs text-text-secondary mb-3">Free to use with attribution (CC BY 4.0).</p>
          <pre className="whitespace-pre-wrap break-words rounded-xl bg-surface-alt border border-border px-4 py-3 text-xs text-text font-mono select-all leading-relaxed">
            {`A Versus B, "${hub.h1}," aversusb.net, ${TEMPLATE_CONTENT_YEAR}. https://aversusb.net/hub/${slug}`}
          </pre>
        </section>

        {/* Category back-link */}
        {hub.categoryAnchor && (
          <div className="mt-8 pt-6 border-t border-border">
            <Link
              href={`/category/${hub.categoryAnchor}`}
              className="text-primary-600 hover:text-primary-700 hover:underline text-sm font-medium transition-colors"
            >
              <span aria-hidden="true">← </span>Browse all {hub.h1.replace(" Hub (2026)", "").replace(" Comparison", "")} comparisons
            </Link>
          </div>
        )}

        <div className="mt-12">
          <NewsletterSignup source={`hub-${slug}`} />
        </div>
      </div>
    </>
  );
}
