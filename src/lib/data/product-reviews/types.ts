import type { UxSource } from "@/lib/data/ux-reviews/types";

/**
 * Product reviews at /reviews/{slug}.
 *
 * A review joins three things: the product's user experience profile
 * (../ux-reviews/, one source of truth, never copied here), the comparisons that
 * profile appears in, and what is written here for this page alone: the verdict,
 * who it suits, what to know before starting, and the plans.
 *
 * Rules: every figure has a source on the page and is read on `checkedOn`. No
 * star scores, ours or borrowed: Google bars ratings gathered from other sites,
 * and we have not tested these products.
 */

export interface ReviewPoint {
  title: string;
  text: string;
  /** Keys into the review's own `sources`. At least one. */
  sources: string[];
}

export interface ReviewPlan {
  name: string;
  /** As shown, such as "$12" or "On request". */
  price: string;
  /** What this plan adds, in a few words. */
  gets: string;
}

/** Notes from the site's owner after using the product. Shown only when filled in. */
export interface HandsOnNotes {
  by: string;
  /** Day of the last session (YYYY-MM-DD). */
  usedOn: string;
  /** What was used and for how long, such as "Standard plan, two weeks, five people". */
  setup: string;
  notes: string[];
}

export interface ProductReview {
  /** The slug of the product's profile in ../ux-reviews/. */
  slug: string;
  /** When the page covers one product of the brand, such as "Hostinger AI Builder". Otherwise the profile's name. */
  title?: string;
  /** Two to four sentences: what it is good at, and what it costs you. */
  verdict: string;
  /** Finishes "A good fit if…". */
  goodFit: string[];
  /** Finishes "Look elsewhere if…". */
  lookElsewhere: string[];
  /** What a buyer should know before starting, that the comparisons don't put together. */
  beforeYouStart: ReviewPoint[];
  plans: ReviewPlan[];
  /** Currency, billing period and tax behind the prices. */
  plansNote: string;
  /** Keys into `sources`. */
  plansSources: string[];
  /** One line per comparison, by comparison slug. A comparison without one shows its own summary. */
  versus: Record<string, string>;
  /** Every source is listed on the page. Those behind the verdict and the lists of fits have no number in the text. */
  sources: Record<string, UxSource>;
  /** Day every figure above was last read at its source. */
  checkedOn: string;
  publishedAt: string;
  /** Moves only when the text here changes. */
  updatedAt: string;
  metaDescription: string;
  /** The owner's own notes. With them the page drops "We haven't tested…"; change the same line in UxReviewSection too. */
  handsOn?: HandsOnNotes;
}
