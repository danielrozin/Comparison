import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/utils/constants";
import { breadcrumbSchema, contentAuthorArray } from "@/lib/seo/schema";
import {
  BUNDLES,
  PRICES_CHECKED_ON,
  STREAMING_SERVICES,
  annualSaving,
  cheapestPlan,
  studyFigures,
  usd,
} from "@/lib/data/streaming-prices-dec-2026";
import { formatCheckDate } from "@/lib/data/fact-check-log";

const PATH = "/studies/streaming-prices-december-2026";
const CANONICAL = `${SITE_URL}${PATH}`;
const PUBLISHED = "2026-12-03";
const TITLE = "Streaming Prices December 2026: Every Plan Compared";
const H1 = "Streaming Prices in December 2026: What Each Service Costs Now";

const f = studyFigures();
const DESCRIPTION = `Netflix, Disney+, HBO Max, Paramount+ and Peacock prices, every plan, checked ${formatCheckDate(PRICES_CHECKED_ON)}. All five from ${usd(f.cheapestMonthly)}/month. See yearly totals.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "article",
    siteName: SITE_NAME,
    images: [
      {
        url: `${SITE_URL}/api/og?title=${encodeURIComponent("Streaming Prices, December 2026")}&type=trending`,
        width: 1200,
        height: 630,
        alt: "Streaming prices for December 2026",
      },
    ],
  },
};

const FAQS = [
  {
    q: "What is the cheapest major streaming service in December 2026?",
    a: `${f.tiedAtLowest.map((t) => `${t.name} ${t.plan.name}`).join(", ")} all start at ${usd(f.lowest)} a month. Over a full year, Paramount+ Essential on the annual plan (${usd(89.99)}) is the cheapest price we verified.`,
  },
  {
    q: "How much do Netflix, Disney+, HBO Max, Paramount+ and Peacock cost together?",
    a: `${usd(f.cheapestMonthly)} a month (${usd(f.cheapestYearly)} a year) on each service's cheapest plan. On each top plan the total is ${usd(f.topMonthly)} a month, or ${usd(f.topYearly)} a year.`,
  },
  {
    q: "What is the cheapest way to get all five services?",
    a: `Use the Disney+, Hulu, HBO Max bundle with ads (${usd(f.bundleAds)}/month), Paramount+ Essential on the annual plan, and Netflix and Peacock on their cheapest monthly plans. That costs ${usd(f.smartYearly)} a year, about ${usd(f.smartMonthlyEffective)} a month, and saves ${usd(f.smartSavingYearly)} a year while adding Hulu.`,
  },
  {
    q: "Which streaming plan is the most expensive?",
    a: `${f.priciest.name} ${f.priciest.plan.name} at ${usd(f.priciest.plan.monthly)} a month. It is also the only Netflix plan with 4K.`,
  },
  {
    q: "Are annual streaming plans worth it?",
    a: "Paramount+ and Peacock annual plans cost about 17% less than paying monthly for 12 months. We did not verify annual prices for Netflix, Disney+ or HBO Max, so they are not shown here.",
  },
];

export default function StreamingPricesStudy() {
  const checked = formatCheckDate(PRICES_CHECKED_ON);
  const breadcrumb = breadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Studies", url: `${SITE_URL}/studies` },
    { name: "Streaming Prices, December 2026", url: CANONICAL },
  ]);
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${CANONICAL}#article`,
    headline: H1,
    description: DESCRIPTION,
    url: CANONICAL,
    mainEntityOfPage: CANONICAL,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: contentAuthorArray(),
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
    citation: [...STREAMING_SERVICES.map((s) => s.source.url), ...BUNDLES.map((b) => b.source.url)],
  };
  const dataset = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "US streaming service prices, December 2026",
    description: `Monthly and annual US prices for every plan of Netflix, Disney+, HBO Max, Paramount+ and Peacock, checked ${checked}.`,
    url: CANONICAL,
    creator: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    license: "https://creativecommons.org/licenses/by/4.0/",
    isAccessibleForFree: true,
    datePublished: PUBLISHED,
    temporalCoverage: PRICES_CHECKED_ON,
    spatialCoverage: { "@type": "Place", name: "United States" },
    variableMeasured: "Plan price in US dollars (monthly and annual)",
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };

  return (
    <article className="max-w-4xl mx-auto px-4 py-10">
      {[breadcrumb, article, dataset, faqSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <nav aria-label="Breadcrumb" className="text-sm text-text-secondary mb-4">
        <Link href="/" className="hover:underline">Home</Link> <span aria-hidden="true">/</span>{" "}
        <Link href="/studies" className="hover:underline">Studies</Link> <span aria-hidden="true">/</span> Streaming prices
      </nav>

      <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
        Price tracker · prices checked <time dateTime={PRICES_CHECKED_ON}>{checked}</time>
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-display font-bold text-text">{H1}</h1>

      <div id="page-intro" className="mt-5 rounded-2xl border border-border bg-white p-6">
        <h2 className="text-lg font-display font-bold text-text">Key findings</h2>
        <ul className="mt-3 list-disc pl-5 space-y-2 text-text">
          <li>
            Netflix, Disney+, HBO Max, Paramount+ and Peacock together cost <strong>{usd(f.cheapestMonthly)} a month</strong>{" "}
            on the cheapest plans, or {usd(f.cheapestYearly)} a year.
          </li>
          <li>
            On every top plan, the same five cost <strong>{usd(f.topMonthly)} a month</strong> ({usd(f.topYearly)} a year).
          </li>
          <li>
            {f.tiedAtLowest.map((t) => t.name).join(", ")} share the lowest entry price: <strong>{usd(f.lowest)}</strong>.
          </li>
          <li>
            The Disney+, Hulu, HBO Max ad bundle costs {usd(f.bundleAds)}, which is {usd(f.bundleSavingMonthly)} less than
            Disney+ and HBO Max bought separately ({usd(f.disneyPlusHboSeparately)}), and it adds Hulu.
          </li>
          <li>
            The cheapest way to get all five costs <strong>{usd(f.smartYearly)} a year</strong> (about{" "}
            {usd(f.smartMonthlyEffective)} a month), saving {usd(f.smartSavingYearly)} compared with paying each monthly.
          </li>
        </ul>
      </div>

      <section className="mt-10" aria-labelledby="all-plans">
        <h2 id="all-plans" className="text-2xl font-display font-bold text-text">Every plan and price</h2>
        <p className="mt-2 text-text-secondary">US prices before tax. Annual prices are shown only where the service sells an annual plan and we verified it.</p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-white">
          <table className="w-full text-sm">
            <caption className="sr-only">Streaming plan prices, checked {checked}</caption>
            <thead className="bg-surface text-left">
              <tr>
                <th scope="col" className="px-4 py-3">Service</th>
                <th scope="col" className="px-4 py-3">Plan</th>
                <th scope="col" className="px-4 py-3 text-right">Monthly</th>
                <th scope="col" className="px-4 py-3 text-right">12 months</th>
                <th scope="col" className="px-4 py-3 text-right">Annual plan</th>
              </tr>
            </thead>
            <tbody>
              {STREAMING_SERVICES.flatMap((s) =>
                s.plans.map((p, i) => {
                  const save = annualSaving(p);
                  return (
                    <tr key={`${s.id}-${p.name}`} className="border-t border-border">
                      {i === 0 && (
                        <th scope="rowgroup" rowSpan={s.plans.length} className="px-4 py-3 align-top font-semibold text-text">
                          {s.name}
                        </th>
                      )}
                      <td className="px-4 py-3">{p.name}</td>
                      <td className="px-4 py-3 text-right tabular-nums">{usd(p.monthly)}</td>
                      <td className="px-4 py-3 text-right tabular-nums">{usd(p.monthly * 12)}</td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        {p.annual != null ? (
                          <>
                            {usd(p.annual)}
                            {save && <span className="block text-xs text-green-700">saves {usd(save.dollars)} ({save.pct}%)</span>}
                          </>
                        ) : (
                          <span className="text-text-secondary">—</span>
                        )}
                      </td>
                    </tr>
                  );
                }),
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="by-service">
        <h2 id="by-service" className="text-2xl font-display font-bold text-text">Service by service</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {STREAMING_SERVICES.map((s) => (
            <div key={s.id} className="rounded-2xl border border-border bg-white p-5">
              <h3 className="text-lg font-display font-bold text-text">{s.name}</h3>
              <p className="mt-1 text-sm text-text">
                From {usd(cheapestPlan(s).monthly)}/month ({cheapestPlan(s).name}). {s.note}
              </p>
              <p className="mt-2 text-xs text-text-secondary">
                Source:{" "}
                <a href={s.source.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline underline-offset-2">
                  {s.source.label}
                </a>
              </p>
              <p className="mt-3 text-sm">
                {s.comparePages.map((c, i) => (
                  <span key={c.slug}>
                    {i > 0 && " · "}
                    <Link href={`/compare/${c.slug}`} className="text-blue-700 underline underline-offset-2">
                      {c.label}
                    </Link>
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="bundles">
        <h2 id="bundles" className="text-2xl font-display font-bold text-text">Bundles</h2>
        <ul className="mt-4 space-y-3">
          {BUNDLES.map((b) => (
            <li key={b.name} className="rounded-2xl border border-border bg-white p-5">
              <h3 className="font-semibold text-text">{b.name}</h3>
              <p className="mt-1 text-sm text-text">
                {b.tiers.map((t) => `${t.name}: ${usd(t.monthly)}/month`).join(" · ")}. {b.note}{" "}
                <a href={b.source.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline underline-offset-2">
                  {b.source.label}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="faq">
        <h2 id="faq" className="text-2xl font-display font-bold text-text">Questions people ask</h2>
        <div className="mt-4 space-y-4">
          {FAQS.map((x) => (
            <div key={x.q} className="rounded-2xl border border-border bg-white p-5">
              <h3 className="font-semibold text-text">{x.q}</h3>
              <p className="mt-2 text-text">{x.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-border bg-white p-6" aria-labelledby="method">
        <h2 id="method" className="text-xl font-display font-bold text-text">How we built this</h2>
        <p className="mt-2 text-sm text-text-secondary leading-relaxed">
          We checked each plan price on {checked} against the source linked next to it while fact-checking our streaming
          comparisons. Totals and savings are calculated from those prices; we did not estimate any figure. Prices are US,
          before tax, and change often. If you see a newer price, our{" "}
          <Link href="/corrections" className="text-blue-700 underline underline-offset-2">corrections log</Link> explains how to
          tell us. This dataset is free to cite under CC BY 4.0 with a link to this page.
        </p>
      </section>
    </article>
  );
}
