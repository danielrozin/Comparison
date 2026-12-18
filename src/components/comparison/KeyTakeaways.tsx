import { buildKeyTakeaways } from "@/lib/seo/key-takeaways";
import type { KeyDifference } from "@/types";

interface KeyTakeawaysProps {
  differences: KeyDifference[];
  nameA: string;
  nameB: string;
}

/**
 * Server-rendered list of standalone factual sentences placed in the top third
 * of /compare pages, where AI Mode and other answer engines pick quotes from.
 * Plain synchronous component: /compare is Pages Router (no async components).
 */
export function KeyTakeaways({ differences, nameA, nameB }: KeyTakeawaysProps) {
  const items = buildKeyTakeaways(differences, nameA, nameB);
  if (items.length === 0) return null;
  return (
    <section
      id="key-takeaways"
      aria-labelledby="key-takeaways-heading"
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 scroll-mt-28"
      data-testid="key-takeaways"
    >
      {/* Collapsed (C2, Dec 2026): the verdict now sits under the title, and
          the open list pushed it further down. The items stay in the HTML. */}
      <details className="group max-w-3xl mx-auto rounded-xl border border-border bg-white p-4 sm:p-5">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
          <h2 id="key-takeaways-heading" className="text-base font-bold text-text">
            {nameA} vs {nameB}: key takeaways
          </h2>
          <span className="shrink-0 text-xs font-semibold text-primary-600">
            <span className="group-open:hidden">Show {items.length}</span>
            <span className="hidden group-open:inline">Hide</span>
          </span>
        </summary>
        <ul className="mt-2 list-disc pl-5 space-y-1.5 text-sm sm:text-base text-text-secondary">
          {items.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </details>
    </section>
  );
}
