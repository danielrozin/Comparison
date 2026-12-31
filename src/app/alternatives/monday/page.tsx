import type { Metadata } from "next";
import Link from "next/link";
import { CompareLink } from "@/components/comparison/CompareLink";
import { AlternativeCompareLink } from "@/components/comparison/AlternativeCompareLink";
import { compareLinksByProduct } from "@/lib/seo/compare-links";
import {
  MONDAY_ALTERNATIVES,
  MONDAY_ALTERNATIVES_FAQS,
  MONDAY_ALTERNATIVES_PUBLISHED,
  MONDAY_ALTERNATIVES_SOURCES,
  MONDAY_ALTERNATIVES_UPDATED,
} from "@/lib/data/monday-alternatives";
import { SITE_URL, SITE_NAME } from "@/lib/utils/constants";
import { NewsletterSignup } from "@/components/engagement/NewsletterSignup";

const PAGE_URL = `${SITE_URL}/alternatives/monday`;
const PAGE_TITLE = "Best Monday.com Alternatives in 2026: 7 Project Management Apps Compared";
const PAGE_DESCRIPTION =
  "ClickUp, Asana, Trello, Notion, Jira, Linear and Smartsheet against Monday.com: December 2026 prices, free plans, and which one fits your team.";
const OG_IMAGE = `${SITE_URL}/api/og?title=${encodeURIComponent(
  "Best Monday.com Alternatives in 2026",
)}&a=${encodeURIComponent("Monday.com")}&b=${encodeURIComponent("Alternatives")}&type=comparison`;

export const revalidate = 3600;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" as const, "max-video-preview": -1 },
  },
  alternates: {
    canonical: PAGE_URL,
    languages: { "en": PAGE_URL, "x-default": PAGE_URL },
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    type: "article",
    locale: "en_US",
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Best Monday.com Alternatives in 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  other: {
    "citation_title": PAGE_TITLE,
    "citation_author": SITE_NAME,
    "citation_journal_title": "A Versus B",
    "citation_language": "en",
    "citation_abstract": PAGE_DESCRIPTION,
    "citation_publication_date": MONDAY_ALTERNATIVES_PUBLISHED,
    "citation_online_date": MONDAY_ALTERNATIVES_UPDATED,
    "DC.title": PAGE_TITLE,
    "DC.creator": SITE_NAME,
    "DC.publisher": "A Versus B",
    "DC.language": "en",
    "DC.type": "Text",
    "DC.format": "text/html",
    "DC.date": MONDAY_ALTERNATIVES_UPDATED,
    "DC.identifier": PAGE_URL,
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Best Monday.com Alternatives in 2026",
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  numberOfItems: MONDAY_ALTERNATIVES.length,
  itemListElement: MONDAY_ALTERNATIVES.map((alt, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "SoftwareApplication",
      name: alt.name,
      applicationCategory: alt.category,
      operatingSystem: alt.systems,
      offers: { "@type": "Offer", price: alt.price, priceCurrency: "USD" },
      url: alt.url,
    },
  })),
};

// The FAQ below and this schema read the same text from monday-alternatives.ts.
// Dev caveat (DAN-608 / DAN-701 carryforward): FAQPage is emitted for
// semantic/AIO completeness only. Google's Aug 2023 change disqualifies
// non-gov/non-health domains from FAQ rich results; do not track FAQ
// rich-result impressions as a KPI on this page.
const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MONDAY_ALTERNATIVES_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const breadcrumbListSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${PAGE_URL}#breadcrumbs`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: { "@type": "WebPage", "@id": `${SITE_URL}/`, name: "Home", url: `${SITE_URL}/` } },
    {
      "@type": "ListItem",
      position: 2,
      name: "Alternatives",
      item: { "@type": "WebPage", "@id": `${SITE_URL}/alternatives/`, name: "Alternatives", url: `${SITE_URL}/alternatives/` },
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Monday.com Alternatives",
      item: { "@type": "WebPage", "@id": PAGE_URL, name: "Monday.com Alternatives", url: PAGE_URL },
    },
  ],
};

const collectionPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${PAGE_URL}#collectionpage`,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  genre: "Alternatives Guide",
  inLanguage: "en-US",
  interactivityType: "expositive",
  isAccessibleForFree: true,
  conditionsOfAccess: "Free",
  datePublished: MONDAY_ALTERNATIVES_PUBLISHED,
  dateModified: MONDAY_ALTERNATIVES_UPDATED,
  contentReferenceTime: MONDAY_ALTERNATIVES_UPDATED,
  thumbnailUrl: OG_IMAGE,
  image: { "@type": "ImageObject", "@id": `${PAGE_URL}#primaryImage`, url: OG_IMAGE, contentUrl: OG_IMAGE, width: 1200, height: 630, caption: "Best Monday.com Alternatives in 2026 — A Versus B" },
  license: "https://creativecommons.org/licenses/by/4.0/",
  usageInfo: `${SITE_URL}/terms`,
  copyrightNotice: `© ${new Date().getFullYear()} ${SITE_NAME}. Licensed under CC BY 4.0.`,
  copyrightHolder: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
  acquireLicensePage: `${SITE_URL}/terms`,
  audience: { "@type": "Audience", audienceType: "Teams and managers comparing project management tools", geographicArea: { "@type": "AdministrativeArea", name: "Worldwide" } },
  accessMode: ["textual"],
  accessibilityFeature: ["tableOfContents", "readingOrder", "structuralNavigation", "alternativeText"],
  accessibilitySummary: "Structured comparison content with table of contents, heading navigation, alternative text for images, and logical reading order. All data tables include captions and row/column headers.",
  publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
  isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
  publishingPrinciples: `${SITE_URL}/how-we-write-verdicts`,
  ethicsPolicy: `${SITE_URL}/disclaimer`,
  correctionsPolicy: `${SITE_URL}/how-we-write-verdicts`,
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", ".alternatives-intro"] },
  potentialAction: { "@type": "ReadAction", target: PAGE_URL },
  timeRequired: "PT4M",
  wordCount: 850,
};

const TABLE_ROWS = MONDAY_ALTERNATIVES.map((alt, i) => ({ ...alt, rank: i + 1 }));

export default async function MondayAlternativesPage() {
  const compareLinks = await compareLinksByProduct(
    { name: "Monday.com" },
    TABLE_ROWS.map((row) => row.name),
  );
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumbs */}
        <nav className="mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-text-secondary flex-wrap">
            <li>
              <Link href="/" className="hover:text-primary-600 transition-colors flex items-center gap-1">
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="sr-only sm:not-sr-only">Home</span>
              </Link>
            </li>
            <li aria-hidden="true">
              <svg className="w-3 h-3 text-border flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li>
              {/* No /alternatives index page exists; plain text, not a 404 link. */}
              <span>Alternatives</span>
            </li>
            <li aria-hidden="true">
              <svg className="w-3 h-3 text-border flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="text-text font-medium" aria-current="page">Monday.com Alternatives</li>
          </ol>
        </nav>

        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-text leading-tight">
            Best Monday.com Alternatives in 2026: 7 Project Management Apps Compared
          </h1>
          <p className="mt-3 text-sm text-text-secondary">
            Updated December 30, 2026. Prices are per person a month for yearly billing, except
            Jira&rsquo;s, which are for monthly billing, read on each maker&rsquo;s own pricing page.
          </p>
        </header>

        <section aria-labelledby="monday-why-look-for-a" className="prose-section">
          <h2 id="monday-why-look-for-a" className="text-2xl font-bold text-text mt-10 mb-4">
            Why look for a Monday.com alternative?
          </h2>
          <p className="text-text leading-relaxed mb-4">
            Three limits send teams looking. The free plan is for 2 people. Gantt charts and
            automations start at Standard, $12 a seat, and Standard stops at 250 automation actions
            a month. And seats are sold in steps of 3, 5, 10 and 15, so a team of 4 pays for 5.
          </p>
          <p className="text-text leading-relaxed mb-4">
            For most teams, <strong>ClickUp</strong> is the first one to try: $9 a person with Gantt
            charts and automations, and a free plan for any number of people. The other six are
            better for one kind of team each. Every product in the table links to a full comparison
            with Monday.com.
          </p>
        </section>

        {/* Comparison table */}
        <section aria-labelledby="monday-the-7-best-monday" className="mt-10">
          <h2 id="monday-the-7-best-monday" className="text-2xl font-bold text-text mb-4">
            The 7 best Monday.com alternatives at a glance
          </h2>

          {/* Desktop / tablet */}
          <div className="hidden sm:block overflow-x-auto rounded-xl border border-border bg-white" tabIndex={0} role="region" aria-label="Scrollable table">
            <table className="min-w-full text-sm" aria-label="Best Monday.com alternatives at a glance">
              <thead className="bg-surface-alt text-text-secondary">
                <tr>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">#</th>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">Alternative</th>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">Best for</th>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">Free tier</th>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">Paid (entry)</th>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">
                    Key advantage over Monday.com
                  </th>
                </tr>
              </thead>
              <tbody>
                {TABLE_ROWS.map((row) => (
                  <tr key={row.rank} className="border-t border-border align-top">
                    <td className="px-3 py-3 font-semibold text-text">{row.rank}</td>
                    <td className="px-3 py-3 font-bold text-text">
                      {row.name}
                      <AlternativeCompareLink link={compareLinks[row.name]} />
                    </td>
                    <td className="px-3 py-3 text-text">{row.bestFor}</td>
                    <td className="px-3 py-3 text-text">{row.freeTier}</td>
                    <td className="px-3 py-3 text-text">{row.paidEntry}</td>
                    <td className="px-3 py-3 text-text">{row.advantage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: stacked cards */}
          <div className="sm:hidden flex flex-col gap-3">
            {TABLE_ROWS.map((row) => (
              <div
                key={row.rank}
                className="rounded-xl border border-border bg-white p-4"
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-semibold text-text-secondary">
                    #{row.rank}
                  </span>
                  <h3 className="text-base font-bold text-text">{row.name}</h3>
                </div>
                <AlternativeCompareLink link={compareLinks[row.name]} size="card" />
                <dl className="mt-3 grid grid-cols-1 gap-2 text-sm">
                  <div>
                    <dt className="text-text-secondary text-xs uppercase tracking-wide">Best for</dt>
                    <dd className="text-text">{row.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="text-text-secondary text-xs uppercase tracking-wide">Free tier</dt>
                    <dd className="text-text">{row.freeTier}</dd>
                  </div>
                  <div>
                    <dt className="text-text-secondary text-xs uppercase tracking-wide">Paid (entry)</dt>
                    <dd className="text-text">{row.paidEntry}</dd>
                  </div>
                  <div>
                    <dt className="text-text-secondary text-xs uppercase tracking-wide">Key advantage over Monday.com</dt>
                    <dd className="text-text">{row.advantage}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        {MONDAY_ALTERNATIVES.map((alt, i) => {
          const id = `monday-${alt.name.toLowerCase()}`;
          return (
            <section key={alt.name} aria-labelledby={id} className="mt-12">
              <h2 id={id} className="text-2xl font-bold text-text mb-3">
                {i + 1}. {alt.heading}
              </h2>
              <p className="text-text leading-relaxed mb-4">{alt.why}</p>
              <h3 className="font-semibold text-text mt-4 mb-2">Choose {alt.name} if:</h3>
              <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
                {alt.choose.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3 className="font-semibold text-text mt-4 mb-2">Stay with Monday.com if:</h3>
              <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
                {alt.stay.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="text-text leading-relaxed mb-3">
                <strong>Pricing:</strong> {alt.pricing}
              </p>
              <p className="text-text">
                Full comparison:{" "}
                <CompareLink
                  href={`/compare/${alt.compareSlug}`}
                  className="text-primary-600 font-semibold hover:underline"
                >
                  {alt.compareLabel}
                </CompareLink>
              </p>
            </section>
          );
        })}

        {/* How to choose */}
        <section aria-labelledby="monday-how-to-choose-the" className="mt-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-sm flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 id="monday-how-to-choose-the" className="text-2xl font-bold text-text">How to choose the right Monday.com alternative</h2>
          </div>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1">
            <li>
              <strong>No budget:</strong> ClickUp (any number of people), Trello or Jira (10 people), or Linear (250 issues)
            </li>
            <li>
              <strong>Gantt charts for the least money:</strong> ClickUp Core or Smartsheet Pro, both $9
            </li>
            <li>
              <strong>Unlimited automations:</strong> Asana Starter ($10.99) or Trello Premium ($10)
            </li>
            <li>
              <strong>Documents and tasks together:</strong> Notion Plus ($10) or ClickUp Core ($9)
            </li>
            <li>
              <strong>Software sprints:</strong> Jira (free for 10 people) or Linear (free to 250 issues)
            </li>
            <li>
              <strong>Time tracking:</strong> stay on Monday.com Pro ($19), which is cheaper than Asana Advanced ($24.99)
            </li>
          </ul>
        </section>

        {/* FAQ */}
        <section aria-labelledby="monday-frequently-asked-questions" className="mt-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-sm flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 id="monday-frequently-asked-questions" className="text-2xl font-bold text-text">Frequently asked questions</h2>
          </div>

          <div className="space-y-6">
            {MONDAY_ALTERNATIVES_FAQS.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-bold text-text mb-2">{faq.question}</h3>
                <p className="text-text leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Other comparisons between the tools on this page */}
        <section aria-labelledby="monday-related-comparisons" className="mt-12">
          <h2 id="monday-related-comparisons" className="text-2xl font-bold text-text mb-4">
            Comparing two of these with each other?
          </h2>
          <ul className="space-y-2 text-text">
            {[
              ["/compare/asana-vs-clickup", "Asana vs ClickUp"],
              ["/compare/clickup-vs-notion", "ClickUp vs Notion"],
              ["/compare/clickup-vs-trello", "ClickUp vs Trello"],
              ["/compare/notion-vs-smartsheet", "Notion vs Smartsheet"],
              ["/compare/linear-vs-shortcut", "Linear vs Shortcut"],
              ["/compare/azure-devops-vs-jira", "Azure DevOps vs Jira"],
            ].map(([href, label]) => (
              <li key={href}>
                <CompareLink href={href} className="text-primary-600 font-semibold hover:underline">
                  {label}
                </CompareLink>
              </li>
            ))}
            <li>
              <Link href="/alternatives/notion" className="text-primary-600 font-semibold hover:underline">
                Notion alternatives
              </Link>
            </li>
          </ul>
        </section>

        <section aria-labelledby="monday-sources" className="mt-12">
          <h2 id="monday-sources" className="text-2xl font-bold text-text mb-4">Sources</h2>
          <ul className="list-disc pl-6 space-y-1 text-sm text-text-secondary">
            {MONDAY_ALTERNATIVES_SOURCES.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener nofollow" className="text-primary-600 hover:underline">
                  {source.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-text-secondary">Drafted with AI from web research.</p>
        </section>

        <div className="mt-12">
          <NewsletterSignup source="alternatives" referrerSlug="monday" />
        </div>
      </div>
    </>
  );
}
