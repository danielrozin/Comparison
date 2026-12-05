import Link from "next/link";
import { formatCheckDate, sourceDomain, type FactCheckEntry } from "@/lib/data/fact-check-log";

/**
 * "Sources checked" block for pages with hand-checked corrections. Plain server
 * markup (no hooks, no async) so it is safe in both the Pages Router compare
 * template and App Router blog posts. Google's attribution/factuality guidance
 * asks for visible sourcing; the claims stay as text, not hidden in a widget.
 */
export function FactCheckSources({ entry }: { entry: FactCheckEntry | null }) {
  if (!entry || entry.sources.length === 0) return null;
  const checked = formatCheckDate(entry.checkedOn);
  const VISIBLE = 6;
  const first = entry.sources.slice(0, VISIBLE);
  const rest = entry.sources.slice(VISIBLE);

  const item = (s: { claim: string; url: string }) => (
    <li key={`${s.claim}|${s.url}`} className="text-sm leading-relaxed">
      <span className="text-text">{s.claim}</span>{" "}
      <a
        href={s.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block py-1 text-blue-700 underline underline-offset-2 hover:text-blue-900 break-words"
      >
        {sourceDomain(s.url)}
        <span className="sr-only"> (opens in new tab)</span>
      </a>
    </li>
  );

  return (
    <section
      id="sources-checked"
      aria-labelledby="sources-checked-heading"
      className="scroll-mt-28 bg-white rounded-2xl shadow-sm border border-border p-6"
    >
      <h2 id="sources-checked-heading" className="text-xl font-display font-bold text-text">
        Sources checked
      </h2>
      <p className="text-sm text-text-secondary mt-1">
        Facts on this page were checked against these sources on{" "}
        <time dateTime={entry.checkedOn}>{checked}</time>. Spotted something out of date?{" "}
        <Link href="/corrections" className="text-blue-700 underline underline-offset-2">
          See our corrections log
        </Link>
        .
      </p>
      {entry.credit && (
        <p className="text-sm text-text-secondary mt-2">
          Thanks to {entry.credit.name} for reporting an out-of-date figure. See their{" "}
          <a
            href={entry.credit.url}
            target="_blank"
            rel="noopener"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
          >
            {entry.credit.label}
          </a>
          .
        </p>
      )}
      <ul className="mt-4 space-y-2 list-disc pl-5">{first.map(item)}</ul>
      {rest.length > 0 && (
        <details className="mt-3">
          <summary className="cursor-pointer text-sm font-medium text-blue-700">
            {rest.length} more source{rest.length === 1 ? "" : "s"}
          </summary>
          <ul className="mt-2 space-y-2 list-disc pl-5">{rest.map(item)}</ul>
        </details>
      )}
    </section>
  );
}
