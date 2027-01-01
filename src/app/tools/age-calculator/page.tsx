import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/utils/constants";
import { filterLiveInternalLinks } from "@/lib/seo/resolve-internal-links";
import { AgeCalculator } from "./AgeCalculator";

// Replaces the database guide that used to answer at this address: it had no
// calculator, sent readers to another site's (now a dead link) and carried
// wrong sums. Dec 27 2026, from a visitor's report.
const SLUG = "age-calculator";
const TITLE = "Age Calculator: Exact Age in Years, Months and Days";
const DESCRIPTION =
  "Free age calculator: enter a date of birth to get the exact age in years, months and days, total weeks and days, and the date of the next birthday. Handles leap years and February 29 birthdays.";
const CANONICAL = `${SITE_URL}/tools/${SLUG}`;
const PUBLISHED = "2026-07-11";
/** Moves only when this page's content changes. */
const MODIFIED = "2026-12-27";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" as const, "max-video-preview": -1 },
  },
  alternates: { canonical: CANONICAL, languages: { en: CANONICAL, "x-default": CANONICAL } },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const FAQ: [string, string][] = [
  [
    "How is exact age worked out?",
    "Count the whole years from the date of birth to the last birthday, then the whole months since that birthday, then the days left over. The calculator does this on the calendar, so months of 28, 30 and 31 days and leap years are all counted as they fall.",
  ],
  [
    "How do I find my age in days?",
    "Enter your date of birth and leave the second date on today. Total days counts every day from the date of birth up to the second date, including each February 29 in between.",
  ],
  [
    "What about someone born on February 29?",
    "In years without a February 29, people and organisations differ on whether the birthday falls on February 28 or March 1. When the date of birth is February 29, the calculator asks which one to use. For a legal or official age, check the rule where you live.",
  ],
  [
    "What if someone was born on the 31st?",
    "In a month with fewer days, the monthly anniversary falls on the last day of that month. Someone born on January 31 is one month older on February 28 (or February 29 in a leap year).",
  ],
  [
    "Why might another calculator show a different age by one day?",
    "Some count the time of birth or a time zone. This calculator uses calendar dates only, the way passports and most official forms do, so the age changes at the start of the birthday.",
  ],
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL}#breadcrumbs`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: { "@type": "WebPage", "@id": SITE_URL, url: SITE_URL } },
        { "@type": "ListItem", position: 2, name: "Tools", item: { "@type": "WebPage", "@id": `${SITE_URL}/tools`, url: `${SITE_URL}/tools` } },
        { "@type": "ListItem", position: 3, name: "Age Calculator", item: { "@type": "WebPage", "@id": CANONICAL, url: CANONICAL } },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isAccessibleForFree: true,
      datePublished: PUBLISHED,
      dateModified: MODIFIED,
      isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
      breadcrumb: { "@id": `${CANONICAL}#breadcrumbs` },
      mainEntity: { "@id": `${CANONICAL}#app` },
    },
    {
      "@type": "WebApplication",
      "@id": `${CANONICAL}#app`,
      name: "Age Calculator",
      url: CANONICAL,
      description: DESCRIPTION,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "All",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "Exact age in years, months and days",
        "Total months, weeks and days",
        "Next birthday and days until it",
        "February 29 birthdays",
      ],
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      inLanguage: "en-US",
      isAccessibleForFree: true,
    },
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL}#faq`,
      mainEntity: FAQ.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

// Worked examples: every figure here is checked in src/lib/tools/__tests__/age-page.test.ts.
const UNITS_ROWS: [string, string][] = [
  ["Years, months, days", "26 years, 6 months, 10 days"],
  ["Months", "318"],
  ["Weeks", "1,384"],
  ["Days", "9,688"],
  ["Hours", "232,512"],
  ["Seconds", "837,043,200"],
];

const RELATED_LINKS = [
  { href: "/tools/days-between-dates", label: "Days Between Dates Calculator" },
  { href: "/compare/social-security-retirement-ages", label: "Social Security Retirement Ages" },
  { href: "/compare/roth-ira-vs-traditional-ira", label: "Roth IRA vs Traditional IRA" },
  { href: "/compare/medicare-vs-medicaid", label: "Medicare vs Medicaid" },
  { href: "/compare/term-life-vs-whole-life-insurance", label: "Term Life vs Whole Life Insurance" },
];

export default async function AgeCalculatorPage() {
  const relatedLinks = await filterLiveInternalLinks(RELATED_LINKS);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="relative bg-gradient-to-br from-violet-900 to-purple-800 text-white overflow-hidden">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-violet-200">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-violet-400">›</li>
              <li><Link href="/tools" className="hover:text-white transition-colors">Tools</Link></li>
              <li aria-hidden="true" className="text-violet-400">›</li>
              <li className="text-white font-medium">Age Calculator</li>
            </ol>
          </nav>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">Age Calculator</h1>
          <p className="text-lg text-violet-100 leading-relaxed max-w-2xl">
            Enter a date of birth to get the exact age in years, months and days, the total weeks and days, and
            the date of the next birthday.
          </p>
        </div>
        <div className="relative h-12 overflow-hidden">
          <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M0,48 C360,0 1080,0 1440,48 L1440,48 L0,48 Z" fill="var(--color-background, #f9fafb)" />
          </svg>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
        <AgeCalculator />

        <section>
          <h2 className="text-2xl font-bold text-text mb-4 pb-2 border-b border-border">How the calculator counts age</h2>
          <div className="space-y-4 text-text-secondary leading-relaxed">
            <p>
              It counts whole years up to the most recent birthday, then whole months since that birthday, then
              the days left over. If the birthday hasn&apos;t come yet this year, the year count is one lower than
              the difference between the two years.
            </p>
            <p>
              <strong className="text-text">Example:</strong> someone born on September 4, 1991 is 34 years,
              10 months and 7 days old on July 11, 2026. Their last birthday was September 4, 2025 (their 34th),
              ten whole months take them to July 4, 2026, and seven more days reach July 11.
            </p>
            <p>
              Leap years are counted as they fall: a year from a date before a February 29 to the same date the
              next year has 366 days. Years divisible by 4 are leap years, except century years not divisible by
              400, so 2000 was a leap year and 1900 was not.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text mb-4 pb-2 border-b border-border">Age in other units</h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            Someone born on January 1, 2000 is, on July 11, 2026:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th scope="col" className="bg-primary-50 px-4 py-3 text-left font-semibold text-text border-b border-border">Unit</th>
                  <th scope="col" className="bg-primary-50 px-4 py-3 text-left font-semibold text-text border-b border-border">Age</th>
                </tr>
              </thead>
              <tbody>
                {UNITS_ROWS.map(([unit, value]) => (
                  <tr key={unit} className="border-b border-border">
                    <th scope="row" className="px-4 py-3 text-left font-medium text-text">{unit}</th>
                    <td className="px-4 py-3 text-text-secondary tabular-nums">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-text-secondary mt-3">
            Hours and seconds count whole days from midnight to midnight; they don&apos;t include the time of birth.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text mb-4 pb-2 border-b border-border">Next birthday</h2>
          <p className="text-text-secondary leading-relaxed">
            The next birthday is the same month and day in the coming year, or this year if it hasn&apos;t passed.
            For someone born on April 22, 1985, on July 11, 2026 the next birthday is April 22, 2027, when they
            turn 42, 285 days away.
          </p>
        </section>

        <section className="faq">
          <h2 className="text-2xl font-bold text-text mb-6 pb-2 border-b border-border">Frequently asked questions</h2>
          <dl className="space-y-6">
            {FAQ.map(([q, a]) => (
              <div key={q}>
                <dt className="font-semibold text-text mb-1.5">{q}</dt>
                <dd className="text-text-secondary leading-relaxed">{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {relatedLinks.length > 0 && (
          <aside className="p-6 bg-surface-alt rounded-xl border border-border">
            <h2 className="text-lg font-bold text-text mb-4">Related</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {relatedLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="flex items-center gap-2 min-h-11 sm:min-h-0 text-primary-600 hover:text-primary-700 text-sm font-medium">
                    <span aria-hidden="true" className="text-primary-400">→</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </>
  );
}
