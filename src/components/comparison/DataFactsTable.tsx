import type { ComparisonAttribute, ComparisonEntityData } from "@/types";
import { shownNumber } from "@/lib/utils/shown-number";

interface DataFactsTableProps {
  attributes: ComparisonAttribute[];
  entityA: ComparisonEntityData;
  entityB: ComparisonEntityData;
  /**
   * When this page's data last changed (ISO date). Shown as the data's month.
   * With no date the line has none: it used to print the current month on
   * every render, which claimed fresh data that nobody had checked.
   */
  asOf?: string | null;
}

function dataMonth(asOf?: string | null): { iso: string; label: string } | null {
  if (!asOf) return null;
  const d = new Date(asOf);
  if (Number.isNaN(d.getTime())) return null;
  return {
    iso: d.toISOString().slice(0, 7),
    label: d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" }),
  };
}

export function DataFactsTable({ attributes, entityA, entityB, asOf }: DataFactsTableProps) {
  const month = dataMonth(asOf);
  // Filter to only numeric attributes with real values — these are the "hard facts"
  const numericAttrs = attributes.filter(
    (attr) =>
      attr.dataType === "number" &&
      attr.values.some((v) => v.valueNumber != null)
  );

  if (numericAttrs.length === 0) return null;

  return (
    <section id="key-facts" aria-labelledby="key-facts-heading" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 scroll-mt-28">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-sm flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h2 id="key-facts-heading" className="text-2xl font-display font-bold text-text">Key Facts &amp; Figures</h2>
            <p className="text-xs text-text-secondary mt-0.5">{numericAttrs.length} numeric metric{numericAttrs.length !== 1 ? "s" : ""} compared</p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border shadow-sm" tabIndex={0} role="region" aria-label="Key facts table — scroll to see all columns">
          <table className="w-full text-sm" aria-label={`${entityA.name} vs ${entityB.name} — key numeric facts`}>
            <thead>
              <tr className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 text-white">
                <th scope="col" className="text-left px-2.5 sm:px-4 py-3 text-xs font-semibold uppercase tracking-wider">
                  Metric
                </th>
                <th scope="col" className="text-center px-2.5 sm:px-4 py-3 text-xs font-semibold uppercase tracking-wider">
                  {entityA.name}
                </th>
                <th scope="col" className="text-center px-2.5 sm:px-4 py-3 text-xs font-semibold uppercase tracking-wider">
                  {entityB.name}
                </th>
                <th scope="col" className="text-center px-2.5 sm:px-4 py-3 text-xs font-semibold uppercase tracking-wider w-16 sm:w-20">
                  Ratio
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {numericAttrs.map((attr) => {
                const valA = attr.values.find((v) => v.entityId === entityA.id);
                const valB = attr.values.find((v) => v.entityId === entityB.id);
                // Fallback: use position-based matching
                const aVal = valA || attr.values[0];
                const bVal = valB || attr.values[1];
                const numA = aVal?.valueNumber;
                const numB = bVal?.valueNumber;

                // The percent and the bar use the numbers the reader sees. A
                // row that stores a yearly price but shows "$3.99/month"
                // printed "-95%" next to $2.19 vs $3.99; such rows get no ratio.
                const sameKind =
                  showsLimitRatio(
                    attr.name,
                    aVal?.valueText ?? "",
                    bVal?.valueText ?? "",
                  ) &&
                  shownNumber(numA, aVal?.valueText) != null &&
                  shownNumber(numB, bVal?.valueText) != null;
                let diff: string | null = null;
                let diffColor = "text-text-secondary";
                if (sameKind && numA != null && numB != null && numB !== 0) {
                  const pct = ((numA - numB) / Math.abs(numB)) * 100;
                  if (Math.abs(pct) >= 1) {
                    const sign = pct > 0 ? "+" : "";
                    diff = `${sign}${pct.toFixed(0)}%`;
                    if (attr.higherIsBetter === true) {
                      diffColor = pct > 0 ? "text-green-600" : "text-red-500";
                    } else if (attr.higherIsBetter === false) {
                      diffColor = pct < 0 ? "text-green-600" : "text-red-500";
                    }
                  }
                }

                const aWins = aVal?.winner === true;
                const bWins = bVal?.winner === true;

                const rowIdx = numericAttrs.indexOf(attr);
                return (
                  <tr key={attr.id} className={`group/row hover:bg-primary-50/40 hover:shadow-[inset_2px_0_0_0_rgba(99,102,241,0.15)] transition-all duration-150 ${rowIdx % 2 === 1 ? "bg-surface-alt/50" : ""}`}>
                    <th scope="row" className="px-2.5 sm:px-4 py-3 text-text font-medium text-left">
                      {attr.name}
                      {attr.unit && (
                        <span className="text-text-secondary text-xs ml-1">({attr.unit})</span>
                      )}
                    </th>
                    <td className={`px-2.5 sm:px-4 py-3 text-center tabular-nums ${aWins ? "font-bold text-green-700 bg-green-50/60" : "text-text-secondary"}`}>
                      <span className="inline-flex items-center gap-1">
                        {aVal?.valueText || (numA != null ? formatNumber(numA) : "—")}
                        {aWins && <WinnerBadge />}
                      </span>
                    </td>
                    <td className={`px-2.5 sm:px-4 py-3 text-center tabular-nums ${bWins ? "font-bold text-green-700 bg-green-50/60" : "text-text-secondary"}`}>
                      <span className="inline-flex items-center gap-1">
                        {bVal?.valueText || (numB != null ? formatNumber(numB) : "—")}
                        {bWins && <WinnerBadge />}
                      </span>
                    </td>
                    <td className="px-2.5 sm:px-4 py-3 w-16 sm:w-24">
                      {sameKind && numA != null && numB != null ? (
                        <div className="flex flex-col items-center gap-1" aria-hidden="true">
                          <div className="w-full h-2 rounded-full overflow-hidden bg-surface-alt flex">
                            {(() => {
                              const sum = numA + numB;
                              if (sum === 0) return <div className="w-full h-full bg-border" />;
                              const aW = Math.round((numA / sum) * 100);
                              return (
                                <>
                                  <div className={`h-full transition-all ${aWins ? "bg-green-400" : "bg-primary-400"}`} style={{ width: `${aW}%` }} />
                                  <div className={`h-full transition-all ${bWins ? "bg-green-400" : "bg-accent-400"}`} style={{ width: `${100 - aW}%` }} />
                                </>
                              );
                            })()}
                          </div>
                          {diff && (
                            <span className={`text-xs font-semibold tabular-nums ${diffColor}`}>{diff}</span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-text-secondary text-center block">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      <p className="text-xs text-text-secondary mt-2 text-right">
        Sourced from publicly available data
        {month && (
          <>
            {" · "}
            <time dateTime={month.iso}>{month.label}</time>
          </>
        )}
      </p>
    </section>
  );
}

function WinnerBadge() {
  return (
    <svg className="w-3 h-3 inline ml-1 text-green-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  );
}

/** Cap / maximum rows. "Market cap" matches too; same-kind dollar caps still get a ratio. */
const LIMIT_METRIC = /\b(maximum|maxima|limit|limits|ceiling|cap)\b/i;

/**
 * A percent in the Ratio column compares two numbers of the same kind.
 * A limit row whose cells are different kinds of cap — a monthly limit next
 * to a per-item maximum, or "any amount" next to a hard cap — has no ratio.
 * Other rows, and limits of the same kind, keep the percent.
 */
export function showsLimitRatio(name: string, left: string, right: string): boolean {
  if (!LIMIT_METRIC.test(name)) return true;
  return limitKind(left) === limitKind(right);
}

function limitKind(text: string): string {
  const value = text.toLowerCase();
  const kinds: string[] = [];
  if (/\bany amount\b|\bunlimited\b|\bno (?:maximum|limit|cap)\b/.test(value)) kinds.push("unbounded");
  if (/\ba month\b|\bper month\b|\bmonthly\b/.test(value)) kinds.push("month");
  if (/\ba year\b|\bper year\b|\byearly\b|\bannually\b|\bannual\b/.test(value)) kinds.push("year");
  if (/\ba day\b|\bper day\b|\bdaily\b/.test(value)) kinds.push("day");
  if (/\ba week\b|\bper week\b|\bweekly\b/.test(value)) kinds.push("week");
  if (/\beach\b/.test(value)) kinds.push("each");
  return kinds.length > 0 ? kinds.sort().join("+") : "plain";
}

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return n % 1 === 0 ? String(n) : n.toFixed(2);
}
