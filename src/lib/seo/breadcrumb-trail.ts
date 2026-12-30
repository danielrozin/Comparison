/**
 * Category levels of a breadcrumb, shared by the visible bar and the
 * BreadcrumbList structured data so the two always match.
 *
 * Dec 2026: comparison pages showed "Home > Software > Monday.com vs Trello".
 * The Software page has sub-pages ("Productivity & PM" and so on), but the
 * bar only looked for one under Products, and the structured data linked the
 * raw stored value (`/category/gaming`, `/category/general`), which is not
 * always a page. This module returns only levels that are real pages.
 */

import { CATEGORIES, CATEGORY_SUBCATEGORIES, type SubcategoryDef } from "@/lib/utils/constants";
import { categoryPagePath } from "@/lib/seo/category-page-path";
import { isSubcategoryHubExcluded } from "@/lib/categories/subcategory-keywords";

export type BreadcrumbLevel = { name: string; path: string };

const CATEGORY_NAMES: ReadonlyMap<string, string> = new Map(
  CATEGORIES.map((category) => [category.slug, category.name]),
);

function isAlnum(ch: string | undefined): boolean {
  return !!ch && /[a-z0-9]/i.test(ch);
}

/**
 * The keyword stands on its own in the text: not inside a longer word
 * ("max" in "maximum", "ring" in "spring"). Keywords that start or end with
 * "-" (such as "-vs-chrome") already carry their own boundary on that side.
 */
function hasWholeKeyword(text: string, keyword: string): boolean {
  const kw = keyword.toLowerCase();
  let from = 0;
  for (;;) {
    const at = text.indexOf(kw, from);
    if (at < 0) return false;
    const before = text[at - 1];
    const after = text[at + kw.length];
    const startOk = !isAlnum(kw[0]) || !isAlnum(before);
    const endOk = !isAlnum(kw[kw.length - 1]) || !isAlnum(after);
    if (startOk && endOk) return true;
    from = at + 1;
  }
}

/**
 * The sub-page of `categorySlug` that fits this page best, or null.
 *
 * Subcategory hubs list a comparison when one of the sub-page's keywords
 * appears anywhere in its title or slug. A breadcrumb needs a firmer fit, so
 * here a keyword must stand as a whole word. Every pick is therefore also
 * listed on the hub it links to. The sub-page with the most matching keywords
 * wins; a tie goes to the one listed first, as on the category page.
 */
export function bestSubcategory(
  categorySlug: string,
  page: { title?: string | null; slug?: string | null },
): SubcategoryDef | null {
  const subs = CATEGORY_SUBCATEGORIES[categorySlug];
  if (!subs?.length) return null;
  const text = `${page.title ?? ""} ${page.slug ?? ""}`.toLowerCase();
  let best: SubcategoryDef | null = null;
  let bestScore = 0;
  for (const sub of subs) {
    if (page.slug && isSubcategoryHubExcluded(sub.slug, page.slug)) continue;
    const score = new Set(sub.keywords.filter((kw) => hasWholeKeyword(text, kw)).map((kw) => kw.toLowerCase())).size;
    if (score > bestScore) {
      best = sub;
      bestScore = score;
    }
  }
  return best;
}

/**
 * Category levels between Home and the page itself, each a real page.
 *
 *   software + "Monday.com vs Trello" → Software, Productivity & PM
 *   gaming (an old stored value)       → Products, Gaming
 *   general / null                     → []
 */
export function categoryLevels(
  category: string | null | undefined,
  page: { title?: string | null; slug?: string | null } = {},
): BreadcrumbLevel[] {
  const path = categoryPagePath(category);
  if (!path) return [];
  const match = path.match(/^\/category\/([^/]+)(?:\/([^/]+))?$/);
  if (!match) return [];
  const parent = match[1] ?? "";
  const parentName = CATEGORY_NAMES.get(parent);
  if (!parentName) return [];
  const levels: BreadcrumbLevel[] = [{ name: parentName, path: `/category/${parent}` }];

  const fixedSub = match[2];
  const sub = fixedSub
    ? (CATEGORY_SUBCATEGORIES[parent] ?? []).find((s) => s.slug === fixedSub) ?? null
    : bestSubcategory(parent, page);
  if (sub) levels.push({ name: sub.name, path: `/category/${parent}/${sub.slug}` });
  return levels;
}

/** Home, the category levels, then the page: the form breadcrumbSchema() takes. */
export function breadcrumbSchemaItems(
  siteUrl: string,
  levels: BreadcrumbLevel[],
  current: { name: string; url: string },
): { name: string; url: string }[] {
  return [
    { name: "Home", url: siteUrl },
    ...levels.map((level) => ({ name: level.name, url: `${siteUrl}${level.path}` })),
    current,
  ];
}

/** Shown when a comparison has no category page: the all-comparisons index. */
export const ALL_COMPARISONS_LEVEL: BreadcrumbLevel = { name: "Comparisons", path: "/compare" };

/**
 * A comparison page's levels between Home and the page. Never empty, so the
 * trail always has a middle step, in the bar and in the structured data.
 */
export function comparisonBreadcrumbLevels(
  category: string | null | undefined,
  page: { title?: string | null; slug?: string | null },
): BreadcrumbLevel[] {
  const levels = categoryLevels(category, page);
  return levels.length ? levels : [ALL_COMPARISONS_LEVEL];
}
