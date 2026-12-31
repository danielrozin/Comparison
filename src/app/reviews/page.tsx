import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterSignup } from "@/components/engagement/NewsletterSignup";
import { listReviewedProducts } from "@/lib/data/product-reviews";
import { groupBySlug } from "@/lib/data/product-reviews/groups";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { SITE_NAME, SITE_URL } from "@/lib/utils/constants";

const TITLE = "Software Reviews: What Each Tool Is Like to Use";
const DESCRIPTION =
  "Plain reviews of work, website, design and chat tools: what using them involves, what each plan leaves out and who they suit. No star scores.";
const URL = `${SITE_URL}/reviews`;
const OG_IMAGE = `${SITE_URL}/api/og?title=${encodeURIComponent("Software reviews")}&type=reviews`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: { en: URL, "x-default": URL } },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export default function ReviewsPage() {
  const { withPage, inComparisons } = listReviewedProducts();
  const reviews = groupBySlug(
    withPage.map(({ review, profile, comparisons }) => ({
      slug: review.slug,
      name: review.title ?? profile.name,
      feel: profile.feel,
      comparisons: comparisons.length,
    })),
  );
  const others = groupBySlug(
    inComparisons.map(({ slug, profile, comparisons }) => ({ slug, name: profile.name, comparison: comparisons[0] })),
  );
  const names = [...new Set([...reviews, ...others].map((g) => g.name))];

  const schemas = [
    breadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: "Reviews", url: URL },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${URL}#collectionpage`,
      name: TITLE,
      description: DESCRIPTION,
      url: URL,
      inLanguage: "en-US",
      isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
      publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: withPage.length,
        itemListElement: reviews
          .flatMap((g) => g.items)
          .map((r, i) => ({ "@type": "ListItem", position: i + 1, name: `${r.name} review`, url: `${URL}/${r.slug}` })),
      },
    },
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <section
        aria-labelledby="reviews-heading"
        className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-700 to-accent-700 text-white"
      >
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-primary-200">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="inline-block py-1 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-white">
                Reviews
              </li>
            </ol>
          </nav>
          <h1 id="reviews-heading" className="font-display text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            Software reviews
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-primary-100 sm:text-lg">
            What each tool is like to use, what its plans leave out, and who should pick something else.
          </p>
        </div>
        <svg viewBox="0 0 1440 24" fill="none" className="absolute inset-x-0 bottom-0 w-full" aria-hidden="true">
          <path d="M0 24V8C360 20 720 0 1080 12C1260 18 1380 6 1440 8V24H0Z" fill="white" />
        </svg>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {names.map((name) => {
          const cards = reviews.find((g) => g.name === name)?.items ?? [];
          const more = others.find((g) => g.name === name)?.items ?? [];
          const id = `group-${name.toLowerCase().replace(/[^a-z]+/g, "-")}`;
          return (
            <section key={name} aria-labelledby={id} className="mb-12">
              <h2 id={id} className="font-display text-2xl font-bold text-text">
                {name}
              </h2>
              {cards.length > 0 && (
                <ul role="list" className="mt-4 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {cards.map((card) => (
                    <li key={card.slug} className="flex">
                      <Link
                        href={`/reviews/${card.slug}`}
                        className="group flex w-full flex-col rounded-xl border border-border bg-white p-5 transition-all hover:border-primary-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                      >
                        <span className="text-lg font-semibold text-text transition-colors group-hover:text-primary-700">
                          {card.name} review
                        </span>
                        <span className="mt-1.5 text-sm leading-relaxed text-text-secondary">{card.feel}</span>
                        <span className="mt-auto pt-3 text-sm font-medium text-primary-600">
                          Compared with {card.comparisons} rivals
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {more.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-sm font-semibold text-text">
                    {cards.length > 0 ? "Also reviewed inside a comparison" : "Reviewed inside a comparison"}
                  </h3>
                  <ul role="list" className="mt-1 flex list-none flex-wrap gap-x-5 text-sm">
                    {more.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/compare/${item.comparison.slug}#user-experience`}
                          className="inline-flex min-h-11 items-center text-blue-700 underline underline-offset-2 hover:text-blue-900 sm:min-h-8"
                        >
                          {item.name}
                          <span className="sr-only"> in {item.comparison.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          );
        })}

        <section aria-labelledby="how-heading" className="max-w-3xl border-t border-border pt-8">
          <h2 id="how-heading" className="font-display text-2xl font-bold text-text">
            How these reviews are made
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-text">
            <li>
              They are drafted with AI from each maker&apos;s own guides, price lists and help pages. Every figure links to
              its source, with the day it was read.
            </li>
            <li>We haven&apos;t tested these products ourselves. If we do, the review will say who used it and how.</li>
            <li>There are no star scores. We don&apos;t copy ratings from other sites or make up our own.</li>
            <li>Some pages have affiliate links, which are labeled. They don&apos;t change what we write.</li>
          </ul>
        </section>

        <div className="mt-12">
          <NewsletterSignup source="reviews-listing" />
        </div>
      </div>
    </>
  );
}
