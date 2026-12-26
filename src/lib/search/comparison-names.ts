/**
 * Match the names people use to the comparisons we have.
 *
 * "Hulu Live TV" never appears in the slug `youtube-tv-vs-hulu-live` or in the
 * title "YouTube TV vs Hulu + Live TV", so substring search missed a live page.
 * Names are reduced to plain words first ("Hulu + Live TV" → "hulu live tv")
 * and compared whole, so "iPhone 16" never matches "iPhone 16 Pro".
 */

import { canonicalSlug } from "@/lib/services/entity-aliases";
import { parseComparisonSlug } from "@/lib/utils/slugify";

export interface NamedComparison {
  slug: string;
  title: string;
  entities: { name: string; slug: string }[];
}

const DROPPED_WORDS = new Set(["the", "and"]);

/** Makers people add to or leave off a product name ("Galaxy S25", "Samsung Galaxy S25"). */
const BRANDS = ["apple", "samsung", "google", "microsoft", "sony", "amazon", "meta"];

/** A name as plain words: "Disney+" → "disney plus", "Macy's" → "macys", "PS5" → "playstation 5". */
export function nameKey(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/([a-z0-9])\+/g, "$1 plus ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\b(?!(?:series|model|class) )([a-z]{2,}) s\b/g, "$1s")
    .replace(/\bps ?([1-6])\b/g, "playstation $1")
    .split(" ")
    .filter((word) => word && !DROPPED_WORDS.has(word))
    .join(" ");
}

/** Every way one name can be written: whole, without brackets, the brackets alone, and its curated alias. */
function nameKeys(name: string): string[] {
  const keys = new Set<string>();
  const add = (value: string) => {
    const key = nameKey(value);
    if (!key) return;
    keys.add(key);
    const alias = nameKey(canonicalSlug(key.replace(/ /g, "-")).replace(/-/g, " "));
    if (alias) keys.add(alias);
  };
  add(name);
  // "Max (HBO Max)" goes by both names. "BMW 3 Series (2026)" does not go by "2026".
  const brackets = [...name.matchAll(/\(([^)]+)\)/g)].map((m) => m[1]);
  if (brackets.length > 0) {
    add(name.replace(/\([^)]*\)/g, " "));
    brackets.filter((text) => /[a-z]{2}/i.test(text)).forEach(add);
  }
  return [...keys];
}

type Sides = [string[], string[]] | null;

/** Reading a name takes a dozen replacements, and a search looks at every live page. */
const sideKeysOf = new WeakMap<NamedComparison, Sides>();

function sideKeys(comparison: NamedComparison): Sides {
  let sides = sideKeysOf.get(comparison);
  if (sides === undefined) {
    sides = readSideKeys(comparison);
    sideKeysOf.set(comparison, sides);
  }
  return sides;
}

/** Names of each side of a two-sided comparison: entity name, entity slug, and its part of the URL. */
function readSideKeys(comparison: NamedComparison): Sides {
  if (comparison.entities.length !== 2) return null;
  const [a, b] = comparison.entities.map(
    (entity) => new Set([...nameKeys(entity.name), ...nameKeys(entity.slug.replace(/-/g, " "))]),
  );
  const parts = parseComparisonSlug(comparison.slug)?.entities ?? [];
  if (parts.length === 2) {
    const [left, right] = parts.map((part) => nameKeys(part.replace(/-/g, " ")));
    // URL order and entity order can differ, so give each part to the side it shares more words with.
    const straight = sharedWords(left, a) + sharedWords(right, b);
    const swapped = sharedWords(left, b) + sharedWords(right, a);
    if (straight !== swapped) {
      const [forA, forB] = straight > swapped ? [left, right] : [right, left];
      forA.forEach((key) => a.add(key));
      forB.forEach((key) => b.add(key));
    }
  }
  return [[...a], [...b]];
}

function sharedWords(keys: string[], names: Set<string>): number {
  const words = new Set([...names].flatMap((name) => name.split(" ")));
  return Math.max(0, ...keys.map((key) => key.split(" ").filter((word) => words.has(word)).length));
}

/** 2 same name, 1 same name with or without the maker, 0 different. */
function nameScore(query: string[], names: string[]): number {
  if (query.some((q) => names.includes(q))) return 2;
  const sameButBrand = (long: string, short: string) => BRANDS.some((brand) => long === `${brand} ${short}`);
  return query.some((q) => names.some((n) => sameButBrand(q, n) || sameButBrand(n, q))) ? 1 : 0;
}

/** 0 when the comparison is not about exactly these two things, else 2 (loose) to 4 (exact). */
export function pairScore(itemA: string, itemB: string, comparison: NamedComparison): number {
  const sides = sideKeys(comparison);
  if (!sides) return 0;
  const a = nameKeys(itemA);
  const b = nameKeys(itemB);
  const both = (x: number, y: number) => (x > 0 && y > 0 ? x + y : 0);
  return Math.max(
    both(nameScore(a, sides[0]), nameScore(b, sides[1])),
    both(nameScore(a, sides[1]), nameScore(b, sides[0])),
  );
}

/** The side of the comparison that is this item, with how sure the match is. */
export function matchSide(item: string, comparison: NamedComparison): { index: 0 | 1; score: number } | null {
  const sides = sideKeys(comparison);
  if (!sides) return null;
  const keys = nameKeys(item);
  const scores = [nameScore(keys, sides[0]), nameScore(keys, sides[1])];
  if (scores[0] === 0 && scores[1] === 0) return null;
  const index = scores[1] > scores[0] ? 1 : 0;
  return { index, score: scores[index] };
}

const QUERY_FILLER = new Set(["vs", "versus", "v", "or", "compare", "compared", "comparison", "to", "with", "between"]);

/** True when every word of the query is in the title, the names or the URL. */
export function hasAllWords(query: string, comparison: NamedComparison): boolean {
  const words = nameKey(query).split(" ").filter((word) => word && !QUERY_FILLER.has(word));
  if (words.length === 0) return false;
  const have = new Set(
    [comparison.title, comparison.slug.replace(/-/g, " "), ...comparison.entities.map((entity) => entity.name)]
      .flatMap((text) => nameKey(text).split(" ")),
  );
  return words.every((word) => have.has(word));
}
