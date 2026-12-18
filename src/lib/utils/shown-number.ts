/**
 * The number a reader sees in a cell, checked against the number we store.
 *
 * Some rows store one number and show another: NordVPN's "Annual Subscription
 * Price" reads "$3.99/month" but stores the yearly 47.88, so the ratio column
 * printed "-95%" next to $2.19 vs $3.99. A bar or a percent built from a
 * number the reader can't see is wrong on its face, so callers use this to
 * leave those out. The cell text itself is never changed.
 */

const SCALE: Record<string, number> = {
  k: 1e3,
  thousand: 1e3,
  m: 1e6,
  million: 1e6,
  mn: 1e6,
  b: 1e9,
  bn: 1e9,
  billion: 1e9,
  t: 1e12,
  tn: 1e12,
  trillion: 1e12,
};

const NUMBER_RE =
  /(-?\d[\d,]*(?:\.\d+)?)\s*(thousand|million|billion|trillion|mn|bn|tn|[kmbt])?(?![a-z])/i;

/** First number written in a cell ("$2.19/month" -> 2.19, "6,500+" -> 6500, "1.2B" -> 1.2e9). */
export function numberInText(text: string | null | undefined): number | null {
  const parts = readNumber(text);
  return parts ? parts.base * parts.scale : null;
}

function readNumber(text: string | null | undefined): { base: number; scale: number } | null {
  if (!text) return null;
  const m = text.match(NUMBER_RE);
  if (!m) return null;
  const base = Number(m[1].replace(/,/g, ""));
  if (!Number.isFinite(base)) return null;
  const scale = m[2] ? SCALE[m[2].toLowerCase()] ?? 1 : 1;
  return { base, scale };
}

function close(a: number, b: number): boolean {
  if (a === b) return true;
  const big = Math.max(Math.abs(a), Math.abs(b));
  return Math.abs(a - b) <= big * 0.02;
}

/**
 * The stored number when it agrees with what the cell shows, else null.
 * A cell with no number in its text ("Yes", "—") keeps the stored number.
 * "45%" stored as 0.45 counts as agreeing.
 */
export function shownNumber(
  valueNumber: unknown,
  valueText: string | null | undefined,
): number | null {
  const n = typeof valueNumber === "string" ? Number(valueNumber) : valueNumber;
  if (typeof n !== "number" || !Number.isFinite(n)) return null;
  const parts = readNumber(valueText);
  if (!parts) return n;
  const written = parts.base * parts.scale;
  if (close(n, written)) return n;
  // "$1.2B" stored as 1.2 with the scale in the unit.
  if (close(n, parts.base)) return n;
  if (/%/.test(valueText ?? "") && close(n * 100, written)) return n;
  return null;
}
