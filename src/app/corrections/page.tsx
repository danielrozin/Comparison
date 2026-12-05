import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/utils/constants";
import { breadcrumbSchema } from "@/lib/seo/schema";
import {
  formatCheckDate,
  listFactChecks,
  sourceDomain,
  NOV_2026_CHECK_DATE,
} from "@/lib/data/fact-check-log";

const PAGE_URL = `${SITE_URL}/corrections`;
const PAGE_TITLE = "Corrections & Fact-Check Log";
const PAGE_DESC =
  "Every fact we corrected on A Versus B, the page it was on, and the source we checked it against. Prices, limits and stats change; this log shows what we updated and when.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: PAGE_TITLE, description: PAGE_DESC, url: PAGE_URL, type: "article", siteName: SITE_NAME },
  robots: { index: true, follow: true },
};

export default function CorrectionsPage() {
  const entries = listFactChecks();
  const totalSources = entries.reduce((n, e) => n + e.sources.length, 0);
  const comparePages = entries.filter((e) => e.kind === "compare").length;
  const blogPages = entries.length - comparePages;

  const breadcrumb = breadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: PAGE_TITLE, url: PAGE_URL },
  ]);
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE_URL}#webpage`,
    name: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_URL,
    dateModified: NOV_2026_CHECK_DATE,
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: entries.length,
      itemListElement: entries.map((e, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}${e.path}`,
        name: e.title,
      })),
    },
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <nav aria-label="Breadcrumb" className="text-sm text-text-secondary mb-4">
        <Link href="/" className="hover:underline">Home</Link> <span aria-hidden="true">/</span> Corrections
      </nav>

      <h1 className="text-3xl sm:text-4xl font-display font-bold text-text">{PAGE_TITLE}</h1>
      <p id="page-intro" className="mt-4 text-lg text-text-secondary leading-relaxed">
        Prices, limits and stats change all the time. When we find a fact on A Versus B that is wrong or out of
        date, we fix the page and list the correction here with the source we checked it against.{" "}
        <strong className="text-text">
          {totalSources} facts on {entries.length} pages
        </strong>{" "}
        ({comparePages} comparisons, {blogPages} articles) were re-checked on{" "}
        <time dateTime={NOV_2026_CHECK_DATE}>{formatCheckDate(NOV_2026_CHECK_DATE)}</time>.
      </p>

      <section className="mt-8 rounded-2xl border border-border bg-white p-6">
        <h2 className="text-xl font-display font-bold text-text">How we check facts</h2>
        <ul className="mt-3 list-disc pl-5 space-y-2 text-text-secondary">
          <li>We start with the pages people see most in Google Search, using Search Console impressions.</li>
          <li>
            Each price, limit or statistic is checked against the company&apos;s own page, an official filing or
            release, or a major news outlet. Third-party trackers are used only when no first-party page exists,
            and the figure is then shown as approximate.
          </li>
          <li>If we can&apos;t verify a claim, we leave it out rather than guess.</li>
          <li>
            We only change a page&apos;s &quot;updated&quot; date when its content actually changes. Read more about how
            verdicts are written in{" "}
            <Link href="/how-we-write-verdicts" className="text-blue-700 underline underline-offset-2">
              How We Write Verdicts
            </Link>
            .
          </li>
        </ul>
        <p className="mt-4 text-sm text-text-secondary">
          Found something wrong?{" "}
          <Link href="/contact" className="text-blue-700 underline underline-offset-2">
            Tell us
          </Link>{" "}
          and we&apos;ll check it.
        </p>
      </section>

      <div className="mt-10 space-y-6">
        {entries.map((e) => (
          <section
            key={e.path}
            aria-labelledby={`fc-${e.kind}-${e.slug}`}
            className="rounded-2xl border border-border bg-white p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              {e.kind === "compare" ? "Comparison" : "Article"} · checked{" "}
              <time dateTime={e.checkedOn}>{formatCheckDate(e.checkedOn)}</time> · {e.sources.length} sources
            </p>
            <h2 id={`fc-${e.kind}-${e.slug}`} className="mt-1 text-lg font-display font-bold text-text">
              <Link href={e.path} className="hover:underline">
                {e.title}
              </Link>
            </h2>
            {e.credit && (
              <p className="mt-1 text-sm text-text-secondary">
                Reported by {e.credit.name} (
                <a href={e.credit.url} target="_blank" rel="noopener" className="text-blue-700 underline underline-offset-2">
                  {e.credit.label}
                </a>
                )
              </p>
            )}
            <ul className="mt-3 space-y-1.5 list-disc pl-5 text-sm">
              {e.sources.map((s) => (
                <li key={`${s.claim}|${s.url}`}>
                  <span className="text-text">{s.claim}</span>{" "}
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 underline underline-offset-2 break-words"
                  >
                    {sourceDomain(s.url)}
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
