"use client";

import { getOwnProductNote, ownProductHref } from "@/lib/data/own-product-notes";
import { trackEvent } from "@/lib/utils/analytics";

/**
 * A link to one of the founders' own products, with the ownership beside it.
 * Renders only on the slugs listed in own-product-notes.ts, otherwise nothing.
 */
export function OwnProductNote({ slug }: { slug: string }) {
  const note = getOwnProductNote(slug);
  if (!note) return null;

  return (
    <aside
      aria-labelledby="own-product-note-heading"
      data-testid="own-product-note"
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
    >
      <div className="bg-white border border-border rounded-2xl shadow-sm px-5 sm:px-7 py-5">
        <h2 id="own-product-note-heading" className="text-lg font-display font-bold text-text">
          {note.heading}
        </h2>
        <p className="mt-2 text-sm sm:text-base leading-relaxed text-text-secondary">{note.body}</p>
        <p className="mt-3 text-sm sm:text-base">
          <a
            href={ownProductHref(note, slug)}
            target="_blank"
            rel="noopener"
            onClick={() =>
              trackEvent("own_product_click", {
                source_page: slug,
                project: note.project,
                target_page: note.href,
                placement: "after_analysis",
              })
            }
            className="font-semibold text-indigo-700 underline underline-offset-2 hover:text-indigo-900 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {note.linkText}
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </p>
        <p className="mt-2 text-sm text-text-secondary">{note.ownership}</p>
      </div>
    </aside>
  );
}
