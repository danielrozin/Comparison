import { relatedComparisonSlugs } from "@/lib/compare-slug-resolution";
import { getConsolidatedCompareSlug } from "@/lib/redirects/compare-redirects";
import { isThinCompareNoindex } from "@/lib/seo/thin-compare-noindex";
import { resolveCanonicalComparisonSlugs } from "@/lib/services/comparison-service";
import { slugify } from "@/lib/utils/slugify";

/**
 * Finds the comparison page for two products, from their names.
 *
 * The alternatives pages used to name one slug by hand ("/compare/monday-vs-asana")
 * or build one from two slugs. Both miss a page that exists under the other word
 * order or a shorter name, and both stop linking without a sign when a page is
 * retired or hidden from Google. This looks at every spelling of the pair and
 * returns a page only when it is live and Google may index it.
 */
export interface ProductRef {
  name: string;
  slug?: string;
}

/** Spellings our own comparison slugs use, where they differ from the product's name. */
const SLUG_SPELLINGS: Record<string, string[]> = {
  "adobe-photoshop": ["photoshop"],
  "amazon-prime-video": ["prime-video"],
  "charles-schwab": ["schwab"],
  gcp: ["google-cloud"],
  "google-cloud": ["gcp"],
  "google-gemini": ["gemini"],
  "hemingway-editor": ["hemingway"],
  "mercedes-benz": ["mercedes"],
  "microsoft-dynamics-365": ["microsoft-dynamics", "dynamics-365"],
  "microsoft-teams": ["teams"],
  "mistral-le-chat": ["mistral"],
  "playstation-5": ["ps5"],
  "proton-vpn": ["protonvpn"],
  protonvpn: ["proton-vpn"],
  ps5: ["playstation-5"],
};

/** "Claude (Anthropic)" is written "Claude" in a link. */
export function shortProductName(name: string): string {
  return name.replace(/\s*\([^)]*\)/g, "").trim();
}

function slugForms(product: ProductRef): string[] {
  const name = shortProductName(product.name);
  const forms = new Set<string>();
  for (const form of [
    product.slug,
    slugify(name.replace(/\./g, "-").replace(/\+/g, " plus")),
    slugify(name),
  ]) {
    if (!form) continue;
    forms.add(form);
    for (const other of SLUG_SPELLINGS[form] ?? []) forms.add(other);
  }
  return [...forms];
}

/** Every slug that could hold this pair, both word orders, retired slugs folded into their survivor. */
export function pairSlugCandidates(a: ProductRef, b: ProductRef): string[] {
  const out = new Set<string>();
  for (const left of slugForms(a)) {
    for (const right of slugForms(b)) {
      if (left === right) continue;
      for (const slug of relatedComparisonSlugs(`${left}-vs-${right}`)) {
        out.add(getConsolidatedCompareSlug(slug) ?? slug);
      }
    }
  }
  return [...out];
}

/** Live comparison slug Google may index, per product, or null. One catalog query. */
export async function findIndexableCompareSlugs(
  subject: ProductRef,
  products: ProductRef[],
): Promise<(string | null)[]> {
  const candidates = products.map((product) => pairSlugCandidates(subject, product));
  const live = await resolveCanonicalComparisonSlugs([...new Set(candidates.flat())]);
  return candidates.map(
    (slugs) => slugs.find((slug) => live.has(slug) && !isThinCompareNoindex(slug)) ?? null,
  );
}

export interface CompareLinkTarget {
  href: string;
  label: string;
}

/** Links for the hand-written alternatives tables, keyed by the row's product name. */
export async function compareLinksByProduct(
  subject: ProductRef,
  productNames: string[],
): Promise<Record<string, CompareLinkTarget>> {
  const slugs = await findIndexableCompareSlugs(subject, productNames.map((name) => ({ name })));
  const links: Record<string, CompareLinkTarget> = {};
  productNames.forEach((name, i) => {
    const slug = slugs[i];
    if (!slug) return;
    links[name] = {
      href: `/compare/${slug}`,
      label: `${shortProductName(subject.name)} vs ${shortProductName(name)}`,
    };
  });
  return links;
}
