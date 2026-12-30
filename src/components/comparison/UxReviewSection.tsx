"use client";

import { useState } from "react";
import Image from "next/image";
import { UX_TOPICS, type UxProfile, type UxReview, type UxSource } from "@/lib/data/ux-reviews/types";
import { trackUxDemoPlay } from "@/lib/utils/analytics";

const LINK = "text-blue-700 underline underline-offset-2 hover:text-blue-900";

/**
 * "User experience" on software comparisons: both products side by side, then
 * what using them involves, each statement with its source. Content and rules:
 * src/lib/data/ux-reviews/.
 */
export function UxReviewSection({ review, slug }: { review: UxReview; slug: string }) {
  const [playing, setPlaying] = useState<string | null>(null);
  const [a, b] = review.products;
  const sources = numberSources(review);
  const playingProduct = review.products.find((p) => p.slug === playing);

  return (
    <section
      id="user-experience"
      aria-labelledby="user-experience-heading"
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 scroll-mt-28"
    >
      <h2 id="user-experience-heading" className="text-2xl font-display font-bold text-text">
        User experience: {a.name} vs {b.name}
      </h2>
      <p className="mt-2 text-base text-text leading-relaxed">{review.summary}</p>
      {review.reviewers && (
        <p className="mt-2 text-base text-text leading-relaxed">
          {review.reviewers.text} <SourceLink source={review.reviewers.source} />
        </p>
      )}

      {playingProduct?.media.kind === "drawing-video" && (
        <div
          ref={focusPlayer}
          tabIndex={-1}
          className="relative mt-5 w-full aspect-video scroll-mt-28 overflow-hidden rounded-xl bg-slate-900"
        >
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${playingProduct.media.youtubeId}?autoplay=1&rel=0`}
            title={playingProduct.media.videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-6">
        {review.products.map((product) => (
          <ProductLook
            key={product.slug}
            product={product}
            onPlay={() => {
              if (playing === product.slug) return;
              setPlaying(product.slug);
              trackUxDemoPlay(slug, product.slug);
            }}
          />
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border">
        <table className="w-full table-fixed text-sm">
          <caption className="sr-only">
            What using {a.name} and {b.name} involves
          </caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-1/2 px-3 py-3 text-left font-semibold text-text sm:px-4">
                {a.name}
              </th>
              <th scope="col" className="w-1/2 border-l border-border px-3 py-3 text-left font-semibold text-text sm:px-4">
                {b.name}
              </th>
            </tr>
          </thead>
          {UX_TOPICS.map(({ key, label }) => (
            <tbody key={key} className="border-b border-border last:border-b-0">
              <tr className="bg-surface-alt">
                <th scope="rowgroup" colSpan={2} className="px-3 py-2 text-left font-semibold text-text sm:px-4">
                  {label}
                </th>
              </tr>
              <tr>
                {review.products.map((product, i) => (
                  <td
                    key={product.slug}
                    className={`px-3 py-3 align-top leading-relaxed text-text sm:px-4 ${i === 1 ? "border-l border-border" : ""}`}
                  >
                    {product.notes[key].text}
                    {product.notes[key].sources.map((id) => {
                      const source = product.sources[id];
                      const n = sources.indexOf(source) + 1;
                      return (
                        <a
                          key={id}
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-1 inline-block px-1.5 py-1 text-xs text-blue-700 hover:underline"
                        >
                          [{n}]<span className="sr-only"> {source.name} (opens in new tab)</span>
                        </a>
                      );
                    })}
                  </td>
                ))}
              </tr>
            </tbody>
          ))}
        </table>
      </div>

      <div className="mt-4 text-sm text-text-secondary leading-relaxed">
        <p>
          Drafted with AI from each maker&apos;s own guides and help pages, as they stood on{" "}
          <time dateTime={review.checkedOn}>{formatDay(review.checkedOn)}</time>
          {review.reviewers && ", and from the user reviews linked above"}. We haven&apos;t tested either product
          ourselves.
        </p>
        <details className="mt-2">
          <summary className="cursor-pointer py-1 font-medium text-text">Sources ({sources.length})</summary>
          <ol className="mt-1 list-decimal space-y-1 pl-6">
            {sources.map((source) => (
              <li key={source.url}>
                <SourceLink source={source} />
              </li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  );
}

function ProductLook({ product, onPlay }: { product: UxProfile; onPlay: () => void }) {
  const { media } = product;
  const [failed, setFailed] = useState(false);

  return (
    <figure className="min-w-0">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-surface-alt">
        {media.kind === "image" ? (
          failed ? (
            <p className="flex h-full items-center justify-center p-3 text-center text-xs text-text-secondary">
              Picture not available right now
            </p>
          ) : (
            <a
              href={media.src}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary-500"
            >
              <Image
                src={media.src}
                alt={media.alt}
                fill
                sizes="(min-width: 1024px) 470px, 50vw"
                className="object-cover"
                onError={() => setFailed(true)}
              />
              <span className="sr-only"> (opens full size in new tab)</span>
            </a>
          )
        ) : (
          <>
            <ColumnsBoardDrawing label={media.alt} />
            <button
              type="button"
              onClick={onPlay}
              aria-label={`Play video: ${media.videoTitle}`}
              className="group absolute inset-0 h-full w-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary-500"
            >
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900/80 group-hover:bg-slate-900 sm:h-14 sm:w-14">
                  <svg className="ml-0.5 h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </span>
              </span>
            </button>
          </>
        )}
      </div>
      <figcaption>
        <p className="mt-3 text-base font-semibold text-text">{product.name}</p>
        <p className="mt-1 text-sm sm:text-base text-text leading-relaxed">{product.feel}</p>
        <p className="mt-2 text-xs text-text-secondary leading-relaxed">
          {media.caption} <SourceLink source={media.credit} />
        </p>
      </figcaption>
    </figure>
  );
}

/** A plain three-column board. Generic on purpose: it copies no product's screen. */
function ColumnsBoardDrawing({ label }: { label: string }) {
  const columns = [
    { title: "To do", cards: 3 },
    { title: "In progress", cards: 2 },
    { title: "Done", cards: 3 },
  ];
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={label} className="absolute inset-0 h-full w-full">
      {columns.map((column, c) => {
        const x = 14 + c * 99;
        return (
          <g key={column.title}>
            <rect x={x} y="14" width="94" height="152" rx="6" className="fill-slate-200" />
            <text x={x + 8} y="31" fontSize="11" fontWeight="600" className="fill-slate-700">
              {column.title}
            </text>
            {Array.from({ length: column.cards }, (_, i) => (
              <g key={i}>
                <rect x={x + 6} y={40 + i * 41} width="82" height="35" rx="4" className="fill-white" />
                <rect x={x + 12} y={47 + i * 41} width={i % 2 ? 48 : 62} height="5" rx="2.5" className="fill-slate-400" />
                <rect x={x + 12} y={59 + i * 41} width="24" height="8" rx="2" className="fill-slate-300" />
                <circle cx={x + 79} cy={64 + i * 41} r="5" className="fill-slate-400" />
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function SourceLink({ source }: { source: UxSource }) {
  return (
    <a href={source.url} target="_blank" rel="noopener noreferrer" className={LINK}>
      {source.name}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}

/** Every source used, once: first the notes in reading order (the numbers in the table), then the review site. */
function numberSources(review: UxReview): UxSource[] {
  const list: UxSource[] = [];
  for (const { key } of UX_TOPICS) {
    for (const product of review.products) {
      for (const id of product.notes[key].sources) {
        if (!list.includes(product.sources[id])) list.push(product.sources[id]);
      }
    }
  }
  if (review.reviewers) list.push(review.reviewers.source);
  return list;
}

/** The player opens above the cards, so move the reader (and the page) to it. */
function focusPlayer(player: HTMLDivElement | null) {
  player?.focus();
}

function formatDay(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
