import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { PartnerLinksBox } from "@/components/affiliate/PartnerLinksBox";
import { ProductReviewMedia } from "@/components/reviews/ProductReviewMedia";
import { partnerLinksForNames } from "@/lib/affiliate/programs";
import { getProductReview, listReviewedProducts, type ProductReviewPage } from "@/lib/data/product-reviews";
import { UX_TOPICS, type UxSource } from "@/lib/data/ux-reviews/types";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { SITE_NAME, SITE_URL } from "@/lib/utils/constants";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Products without a review answer 404 at the router. */
export const dynamicParams = false;

export function generateStaticParams() {
  return listReviewedProducts().withPage.map(({ review }) => ({ slug: review.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getProductReview(slug);
  if (!page) return { title: "Not Found" };
  const { review, profile } = page;
  const name = review.title ?? profile.name;
  const title = `${name} Review: Ease of Use and Plans`;
  const url = `${SITE_URL}/reviews/${slug}`;
  const image = `${SITE_URL}/api/og?title=${encodeURIComponent(`${name} review`)}&type=reviews`;
  return {
    title,
    description: review.metaDescription,
    alternates: { canonical: url, languages: { en: url, "x-default": url } },
    openGraph: {
      title,
      description: review.metaDescription,
      url,
      type: "article",
      siteName: SITE_NAME,
      locale: "en_US",
      publishedTime: review.publishedAt,
      modifiedTime: review.updatedAt,
      images: [{ url: image, width: 1200, height: 630, alt: `${name} review` }],
    },
    twitter: { card: "summary_large_image", title, description: review.metaDescription, images: [image] },
  };
}

export default async function ProductReviewRoute({ params }: PageProps) {
  const { slug } = await params;
  const page = getProductReview(slug);
  if (!page) notFound();
  const { review, profile, comparisons } = page;
  const name = review.title ?? profile.name;
  const url = `${SITE_URL}/reviews/${slug}`;
  const sources = listSources(page);
  const cite = (list: UxSource[]) => <Cites list={list} all={sources} />;
  const fromReview = (keys: string[]) => keys.map((key) => review.sources[key]);
  const partnerLinks = partnerLinksForNames([profile.name], `review-${slug}`);

  const schemas = [
    breadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: "Reviews", url: `${SITE_URL}/reviews` },
      { name, url },
    ]),
    // An Article, not a Review: Google asks a Review for a rating, and we give none.
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: `${name} review`,
      description: review.metaDescription,
      url,
      mainEntityOfPage: url,
      inLanguage: "en-US",
      datePublished: review.publishedAt,
      dateModified: review.updatedAt,
      author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
      publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
      // Not a SoftwareApplication: Search Console wants a price and a rating on every one of those.
      about: { "@type": "Thing", name: profile.name },
      citation: sources.map((s) => s.url),
    },
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <nav aria-label="Breadcrumb" className="text-sm text-text-secondary">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="inline-block py-1 hover:text-text">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/reviews" className="inline-block py-1 hover:text-text">
              Reviews
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-text">
            {name}
          </li>
        </ol>
      </nav>

      <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-text sm:text-4xl">{name} review</h1>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        Updated <Day iso={review.updatedAt} />. Analysis, drafted with AI from web research: the maker&apos;s own guides,
        price lists and help pages. {!review.handsOn && `We haven't tested ${profile.name} ourselves.`}
      </p>

      <p className="mt-5 text-lg leading-relaxed text-text">{review.verdict}</p>

      <div className="mt-5">
        <p className="text-sm font-semibold text-text" id="compare-with">
          Compare it with
        </p>
        <ul role="list" aria-labelledby="compare-with" className="mt-2 flex list-none flex-wrap gap-2">
          {comparisons.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/compare/${c.slug}`}
                className="inline-flex min-h-11 items-center rounded-full border border-border bg-white px-4 text-sm font-medium text-text transition-colors hover:border-primary-300 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                {rivalName(c.title, profile.name)}
                <span className="sr-only">: {c.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <FitList heading="A good fit if" items={review.goodFit} tone="good" />
        <FitList heading="Look elsewhere if" items={review.lookElsewhere} tone="caution" />
      </div>

      <Section id="look" title="What it looks like">
        <ProductReviewMedia product={profile} />
      </Section>

      {review.handsOn && (
        <Section id="hands-on" title="Our hands-on notes">
          <p className="text-sm text-text-secondary">
            {review.handsOn.by}, <Day iso={review.handsOn.usedOn} />. {review.handsOn.setup}
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-text">
            {review.handsOn.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="start" title="What to know before you start">
        <dl className="space-y-4">
          {review.beforeYouStart.map((point) => (
            <div key={point.title}>
              <dt className="text-base font-semibold text-text">{point.title}</dt>
              <dd className="mt-1 text-base leading-relaxed text-text">
                {point.text}
                {cite(fromReview(point.sources))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="use" title="What it's like to use">
        <dl className="divide-y divide-border rounded-xl border border-border">
          {UX_TOPICS.map(({ key, label }) => (
            <div key={key} className="px-4 py-3 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt className="text-sm font-semibold text-text">{label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-text sm:mt-0">
                {profile.notes[key].text}
                {cite(profile.notes[key].sources.map((id) => profile.sources[id]))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="plans" title="What it costs">
        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">{name} plans and prices</caption>
            <thead className="bg-surface-alt">
              <tr>
                <th scope="col" className="px-3 py-2 font-semibold text-text sm:px-4">
                  Plan
                </th>
                <th scope="col" className="px-3 py-2 font-semibold text-text sm:px-4">
                  Price
                </th>
                <th scope="col" className="px-3 py-2 font-semibold text-text sm:px-4">
                  What you get
                </th>
              </tr>
            </thead>
            <tbody>
              {review.plans.map((plan) => (
                <tr key={plan.name} className="border-t border-border align-top">
                  <th scope="row" className="px-3 py-3 font-semibold text-text sm:px-4">
                    {plan.name}
                  </th>
                  <td className="whitespace-nowrap px-3 py-3 text-text sm:px-4">{plan.price}</td>
                  <td className="px-3 py-3 leading-relaxed text-text sm:px-4">{plan.gets}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {review.plansNote} Read on <Day iso={review.checkedOn} />.{cite(fromReview(review.plansSources))}
        </p>
        <div className="mt-5">
          <PartnerLinksBox links={partnerLinks} page={`review-${slug}`} />
        </div>
      </Section>

      <Section id="versus" title={`${profile.name} or something else?`}>
        <ul role="list" className="list-none space-y-3">
          {comparisons.map((c) => (
            <li key={c.slug} className="rounded-xl border border-border p-4">
              <Link
                href={`/compare/${c.slug}`}
                className="inline-block py-1 text-base font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
              >
                {c.title}
              </Link>
              <p className="mt-1 text-base leading-relaxed text-text">{review.versus[c.slug] ?? c.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="sources" title={`Sources (${sources.length})`}>
        <p className="text-sm leading-relaxed text-text-secondary">
          Prices and limits were read on <Day iso={review.checkedOn} />. The notes on using it come from copies of the
          maker&apos;s pages from <Day iso={profile.checkedOn} /> or later.
        </p>
        <ol className="mt-3 list-decimal space-y-1 pl-6 text-sm">
          {sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
              >
                {source.name}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
          ))}
        </ol>
      </Section>
    </article>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="mt-10">
      <h2 id={`${id}-heading`} className="mb-4 scroll-mt-28 font-display text-2xl font-bold text-text">
        {title}
      </h2>
      {children}
    </section>
  );
}

function FitList({ heading, items, tone }: { heading: string; items: string[]; tone: "good" | "caution" }) {
  const style = tone === "good" ? "border-green-200 bg-green-50" : "border-amber-200 bg-amber-50";
  return (
    <section className={`rounded-xl border p-4 ${style}`}>
      <h2 className="text-base font-semibold text-text">{heading}</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-text sm:text-base">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function Cites({ list, all }: { list: UxSource[]; all: UxSource[] }) {
  return list.map((source) => (
    <a
      key={source.url}
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="ml-1 inline-block px-1.5 py-1 text-xs text-blue-700 hover:underline"
    >
      [{all.findIndex((s) => s.url === source.url) + 1}]<span className="sr-only"> {source.name} (opens in new tab)</span>
    </a>
  ));
}

function Day({ iso }: { iso: string }) {
  return (
    <time dateTime={iso}>
      {new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      })}
    </time>
  );
}

/** Every source once, numbered in reading order; those without a number in the text come last. */
function listSources({ review, profile }: ProductReviewPage): UxSource[] {
  const inOrder = [
    ...review.beforeYouStart.flatMap((p) => p.sources.map((key) => review.sources[key])),
    ...UX_TOPICS.flatMap(({ key }) => profile.notes[key].sources.map((id) => profile.sources[id])),
    ...review.plansSources.map((key) => review.sources[key]),
    ...Object.values(review.sources),
  ];
  return [...new Map(inOrder.map((s) => [s.url, s] as const)).values()];
}

/** "Jira vs Monday.com" on the Monday.com page gives "Jira". */
function rivalName(title: string, name: string): string {
  return title.split(" vs ").find((part) => part !== name) ?? title;
}
