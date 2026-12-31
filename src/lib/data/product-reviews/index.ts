import { getEditorialComparison } from "@/lib/data/editorial-compares";
import { UX_PROFILES } from "@/lib/data/ux-reviews";
import { UX_PAIRS } from "@/lib/data/ux-reviews/pairs";
import type { UxProfile } from "@/lib/data/ux-reviews/types";
import { CURSOR_REVIEW } from "./ai";
import { FIGMA_REVIEW, MICROSOFT_TEAMS_REVIEW, SLACK_REVIEW } from "./design-and-chat";
import type { ProductReview } from "./types";
import { HOSTINGER_REVIEW, SHOPIFY_REVIEW, SQUARESPACE_REVIEW, WIX_REVIEW } from "./websites";
import { CLICKUP_REVIEW, MONDAY_COM_REVIEW, NOTION_REVIEW, TRELLO_REVIEW } from "./work";

/**
 * A product gets its own page only with a review written for it and at least two
 * comparisons with the user experience section. With one comparison, the page
 * would repeat what that comparison already says, so /reviews links there instead.
 */
export const MIN_COMPARISONS = 2;

export const PRODUCT_REVIEWS: readonly ProductReview[] = [
  MONDAY_COM_REVIEW,
  CLICKUP_REVIEW,
  NOTION_REVIEW,
  TRELLO_REVIEW,
  WIX_REVIEW,
  SQUARESPACE_REVIEW,
  SHOPIFY_REVIEW,
  HOSTINGER_REVIEW,
  FIGMA_REVIEW,
  SLACK_REVIEW,
  MICROSOFT_TEAMS_REVIEW,
  CURSOR_REVIEW,
];

export interface ProductComparison {
  slug: string;
  /** "Jira vs Monday.com", in the page's own order. */
  title: string;
  /** The comparison's own summary of how the two feel to use. */
  summary: string;
}

export interface ProductReviewPage {
  review: ProductReview;
  profile: UxProfile;
  comparisons: ProductComparison[];
}

/** Products whose profile exists and appears in at least one comparison, with those comparisons. */
const COVERED: readonly { slug: string; profile: UxProfile; comparisons: ProductComparison[] }[] = (() => {
  const profileOf = new Map(UX_PROFILES.flatMap((p) => [p.slug, ...(p.aliases ?? [])].map((slug) => [slug, p] as const)));
  const found = new Map<string, ProductComparison[]>();
  for (const [slug, pair] of Object.entries(UX_PAIRS)) {
    const entities: string[] = pair.databaseProducts ?? getEditorialComparison(slug)?.entities.map((e) => e.slug) ?? [];
    const products = entities.map((e) => profileOf.get(e)).filter((p): p is UxProfile => p !== undefined);
    if (products.length !== 2) continue;
    const comparison = { slug, title: `${products[0].name} vs ${products[1].name}`, summary: pair.summary };
    for (const product of products) found.set(product.slug, [...(found.get(product.slug) ?? []), comparison]);
  }
  return UX_PROFILES.flatMap((profile) => {
    const comparisons = found.get(profile.slug);
    return comparisons ? [{ slug: profile.slug, profile, comparisons }] : [];
  });
})();

export function getProductReview(slug: string): ProductReviewPage | null {
  const review = PRODUCT_REVIEWS.find((r) => r.slug === slug);
  const covered = COVERED.find((c) => c.slug === slug);
  if (!review || !covered || covered.comparisons.length < MIN_COMPARISONS) return null;
  return { review, profile: covered.profile, comparisons: covered.comparisons };
}

/** Everything on /reviews: products with a page, and the rest with their comparisons. */
export function listReviewedProducts(): { withPage: ProductReviewPage[]; inComparisons: typeof COVERED } {
  const withPage = PRODUCT_REVIEWS.flatMap((r) => getProductReview(r.slug) ?? []);
  const slugs = new Set(withPage.map((p) => p.review.slug));
  return { withPage, inComparisons: COVERED.filter((c) => !slugs.has(c.slug)) };
}

/** The day the newest review changed, for the sitemap. */
export function latestProductReviewDate(): string {
  return PRODUCT_REVIEWS.map((r) => r.updatedAt).sort().at(-1)!;
}
