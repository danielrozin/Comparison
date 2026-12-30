/* GA4 + Google Ads + Meta Pixel + Clarity + PostHog Event Tracking */

import { landingSourcePage } from "@/lib/analytics/internal-source";
import {
  tagComparisonView as clarityTagComparison,
  tagSearchQuery as clarityTagSearch,
  tagExperimentVariant as clarityTagExperiment,
  tagUserAction as clarityTagAction,
  tagEngagement as clarityTagEngagement,
} from "@/lib/services/clarity-service";
import posthog from "posthog-js";
import { analyticsAllowed } from "@/lib/analytics/analytics-allowed";
import { isAutomatedClient } from "@/lib/analytics/automated-client";
import { sanitizeCheckoutDistinctId } from "@/lib/analytics/checkout-identity";
import { captureComparisonViewed } from "@/lib/analytics/comparison-view-capture";
import type { MissingLandingMode, MissingLandingReferrerType } from "@/lib/analytics/missing-comparison-landing";
import { capturePricingViewed } from "@/lib/analytics/pricing-view-capture";
import {
  normalizeQuery,
  type SearchDestination,
  type SearchSurface,
} from "@/lib/search/search-session";

/**
 * GA event names whose action is already sent to PostHog by a direct
 * `posthog.capture` (sometimes under a different name). Mirroring these from
 * `trackEvent` would double-count. Call sites are unchanged; this set is the
 * guard.
 *
 * Same name: pricing_cta_click, checkout_clicked, checkout_canceled,
 * checkout_thanks_viewed, related_comparison_click, comparison_generated,
 * ux_study_banner_shown, pricing_viewed, custom_compare_viewed,
 * custom_compare_gated, custom_compare_error.
 * Different PostHog name: affiliate_click, comparison_vote, newsletter_signup,
 * share_click, comparison_search, comparison_view, comment_submission,
 * track_comparison_submit, verdict_feedback_vote_up/down,
 * ux_study_banner_click, ux_study_banner_dismiss.
 */
const ALREADY_CAPTURED_IN_POSTHOG = new Set([
  "affiliate_click",
  "pricing_viewed",
  "pricing_cta_click",
  "checkout_clicked",
  "checkout_canceled",
  "checkout_thanks_viewed",
  "comparison_vote",
  "newsletter_signup",
  "share_click",
  "related_comparison_click",
  "comparison_search",
  "comparison_generated",
  "compare_not_found",
  "generation_requested",
  "generation_fallback_shown",
  "generation_fallback_click",
  "search_parsed",
  "search_submitted",
  "search_results_shown",
  "search_result_clicked",
  "compare_missing_viewed",
  "matchup_requested",
  "not_found_viewed",
  "custom_compare_viewed",
  "custom_compare_gated",
  "custom_compare_error",
  "search_page_opened",
  "comparison_search_performed",
  "comparison_view",
  "comment_submission",
  "track_comparison_submit",
  "verdict_feedback_vote_up",
  "verdict_feedback_vote_down",
  "ux_study_banner_shown",
  "ux_study_banner_click",
  "ux_study_banner_dismiss",
]);

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

function getDataLayer(): Record<string, unknown>[] {
  if (typeof window === "undefined") return [];
  if (!Array.isArray(window.dataLayer)) {
    window.dataLayer = [];
  }
  return window.dataLayer;
}

function trackEvent(eventName: string, params: Record<string, string | number>) {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    // gtag.js mode: gtag() pushes to dataLayer internally
    window.gtag("event", eventName, params);
  } else {
    // GTM mode or pre-load: push to dataLayer (queued until GTM/gtag.js loads)
    getDataLayer().push({ event: eventName, ...params });
  }

  // Same event name and properties, for events that have no direct capture.
  // posthog.capture is a no-op until init, and init only runs when this gate
  // passes — check it here too so a later reject on the same page stops
  // further events without waiting for a reload.
  if (ALREADY_CAPTURED_IN_POSTHOG.has(eventName)) return;
  if (!analyticsAllowed()) return;
  posthog.capture(eventName, params);
}

/** Track a Google Ads conversion (e.g. 'AW-XXXXXXX/YYYYYY') */
export function trackGoogleAdsConversion(conversionLabel: string, value?: number, currency?: string) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: conversionLabel,
      ...(value !== undefined ? { value, currency: currency || "USD" } : {}),
    });
  }
}

/** Track a Meta Pixel standard event */
export function trackMetaEvent(eventName: string, params?: Record<string, string | number>) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    if (params) {
      window.fbq("track", eventName, params);
    } else {
      window.fbq("track", eventName);
    }
  }
}

/** Track a Meta Pixel custom event */
export function trackMetaCustomEvent(eventName: string, params?: Record<string, string | number>) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    if (params) {
      window.fbq("trackCustom", eventName, params);
    } else {
      window.fbq("trackCustom", eventName);
    }
  }
}

/** Affiliate / shop CTA click — GA `affiliate_click` + PostHog `affiliate_link_clicked`.
 *  `position` is the UI placement (e.g. hero_cta, where_to_buy, sticky_cta, left/right).
 *  `page` is the comparison slug (or pathname fallback). Extra props (url, partner, …)
 *  are forwarded to both GA and PostHog. */
function pageEarlyCommerce(): number {
  if (typeof document === "undefined") return 0;
  const row = document.querySelector('[data-placement="under-verdict"][data-early-commerce]');
  return row?.getAttribute("data-early-commerce") === "true" ? 1 : 0;
}

export function trackAffiliateClick(
  product: string,
  position: string,
  page: string,
  extra?: Record<string, string | number | undefined>,
) {
  const props: Record<string, string | number> = {
    product,
    position,
    page,
    comparison_slug: page,
    placement: position,
  };
  if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      if (value !== undefined) props[key] = value;
    }
  }
  // ROO-411: every affiliate_link_clicked carries early_commerce (0/1, same
  // type as affiliate_cta_viewed). Placements that don't pass it read the
  // compare page's under-verdict row, which states the treatment.
  if (props.early_commerce === undefined) {
    props.early_commerce = pageEarlyCommerce();
  }
  trackEvent("affiliate_click", props);
  clarityTagAction("affiliate_click");
  clarityTagEngagement("converted");
  posthog.capture("affiliate_link_clicked", props);
}

/**
 * A shop row was actually on screen. Not a click and not a conversion.
 *
 * Does not use `trackEvent`. That helper pushes every name to `gtag` or
 * `dataLayer` before `analyticsAllowed()` runs. Consent Mode still lets a
 * denied Google tag send a cookieless ping, and a `dataLayer` push waits
 * for GTM. The container that would drop this custom event is not in the
 * repo, so this signal must not touch Google at all.
 *
 * PostHog is only initialized at page start when analytics is already
 * allowed. This function does not initialize it. If the visitor accepts
 * later on the same view, the call stays a no-op and the impression is not
 * replayed. That undercounts; replaying it would need a new init.
 *
 * Returns true only when a capture was handed to an already-loaded PostHog.
 */
export function trackAffiliateCtaViewed(
  placement: string,
  page: string,
  extra?: Record<string, string | number | undefined>,
): boolean {
  if (typeof window === "undefined") return false;
  if (!analyticsAllowed()) return false;
  if ((posthog as { __loaded?: boolean }).__loaded !== true) return false;

  const props: Record<string, string | number> = {
    placement,
    page,
    comparison_slug: page,
  };
  if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      if (value !== undefined) props[key] = value;
    }
  }
  posthog.capture("affiliate_cta_viewed", props);
  return true;
}

/**
 * Presses that lead to the AI connector (/connectors).
 *   connector_address_copied: { assistant }  the address or a command was copied
 *   connector_link_clicked: { assistant, kind }  a link out to an assistant
 *   connector_promo_clicked: { surface }  a link to /connectors from the menu or home page
 *
 * PostHog only, and only when analytics is allowed. Visits are the page's
 * ordinary pageviews. Real use is counted on the server (`mcp_tool_called`).
 */
export function trackConnectorAction(
  event: "connector_address_copied" | "connector_link_clicked" | "connector_promo_clicked",
  props: Record<string, string>,
) {
  if (typeof window === "undefined" || !analyticsAllowed()) return;
  posthog.capture(event, props);
}

/**
 * Merge the anonymous browsing identity into the email identity the server
 * events use as distinctId. This is what stitches pageview → signup →
 * welcome email → pricing → checkout into ONE person in PostHog.
 */
export function identifySubscriber(email: string) {
  const normalized = email.toLowerCase().trim();
  if (!normalized) return;
  posthog.identify(normalized, { email: normalized });
}

/**
 * The distinct id this browser is already sending with pricing_viewed and
 * checkout_clicked. Read it before identify() — identify swaps the id to the
 * email, and the Checkout Session must carry the id those earlier events used.
 */
export function getCheckoutDistinctId(): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    return sanitizeCheckoutDistinctId(posthog.get_distinct_id());
  } catch {
    return undefined;
  }
}

/** Pricing page viewed — top of the monetization funnel. `src` is the surface
 *  that sent the visitor (header, footer, requests, compare-{slug}, direct).
 *
 *  Funnel: pricing_viewed → checkout_clicked → checkout_started → purchase
 *  (webhook, with `$revenue`). Side paths: checkout_canceled (Stripe cancel_url),
 *  checkout_thanks_viewed (success_url), subscription_canceled (webhook).
 *
 *  `pricing_cta_click` is the lander link (SoftPricingLine), not this page.
 *  The buy button on `/pricing` is `checkout_clicked`.
 *
 *  PostHog capture is shared with the bootstrap (ROO-54). The hydrated call
 *  on the same full page load is a no-op so the event is not counted twice. */
export function trackPricingViewed(src: string) {
  trackEvent("pricing_viewed", { src });
  clarityTagAction("pricing_viewed");
  capturePricingViewed(src);
}

/**
 * Soft pricing CTA click on a lander, before `/pricing` mounts.
 * `src` is the same value as `?src=` on the href, so `pricing_viewed`
 * (fired on the pricing page) can be broken down by lander.
 * `placement` is which control was clicked (`soft-line`, `pro-upsell`, `under-verdict-pro`,
 * `verdict-trial`, `missing-building`, `missing-fallback`).
 */
export function trackPricingCtaClick(src: string, placement = "soft-line") {
  const props = { src, placement };
  trackEvent("pricing_cta_click", props);
  clarityTagAction("pricing_cta_click");
  posthog.capture("pricing_cta_click", props);
}

/** Buy button clicked on /pricing — before the checkout/reservation POST, so
 *  drop-off between click and completed request is visible.
 *
 *  Sent immediately with sendBeacon. A normal batched capture sits in memory
 *  until the flush interval, and the Stripe redirect unloads the page before
 *  that flush — so checkout_started (server) was landing with no click. */
export function trackCheckoutClicked(plan: string, interval: string, src: string) {
  trackEvent("checkout_clicked", { plan, interval, src });
  clarityTagAction("checkout_clicked");
  clarityTagEngagement("converted");
  posthog.capture(
    "checkout_clicked",
    { plan, interval, src },
    { send_instantly: true, transport: "sendBeacon" },
  );
}

/** Stripe cancel_url (`/pricing?canceled=1`) — abandon after checkout_started. */
export function trackCheckoutCanceled(src: string) {
  trackEvent("checkout_canceled", { src });
  clarityTagAction("checkout_canceled");
  posthog.capture("checkout_canceled", { src });
}

/** Stripe success_url (`/pricing/thanks`) — client confirmation of paid return. */
export function trackCheckoutThanksViewed(sessionId?: string) {
  const props: Record<string, string> = {};
  if (sessionId) props.stripe_session_id = sessionId;
  trackEvent("checkout_thanks_viewed", props);
  clarityTagAction("checkout_thanks_viewed");
  posthog.capture("checkout_thanks_viewed", props);
}

/** A maker's demo video started from the user experience section. */
export function trackUxDemoPlay(comparisonSlug: string, product: string) {
  trackEvent("ux_demo_play", { comparison_slug: comparisonSlug, product });
}

export function trackComparisonVote(entityA: string, entityB: string, choice: string) {
  trackEvent("comparison_vote", { entity_a: entityA, entity_b: entityB, choice });
  clarityTagAction("vote");
  clarityTagEngagement("engaged");
  posthog.capture("comparison_poll_voted", { entity_a: entityA, entity_b: entityB, choice });
}

/** ROO-242: the compare-page change-alert capture scrolled into view (once per view). */
export function trackCompareChangeAlertViewed(compareSlug: string) {
  trackEvent("compare_change_alert_viewed", { compare_slug: compareSlug, placement: "after_verdict" });
}

/** ROO-242: change-alert signup on a compare page. Same events as the newsletter, plus compare_slug. */
export function trackMissingCompareNotifySignup(compareSlug: string) {
  trackEvent("newsletter_signup", { page: compareSlug, placement: "missing_compare_notify", compare_slug: compareSlug });
  trackEvent("generate_lead", { lead_source: "newsletter", page: compareSlug, placement: "missing_compare_notify" });
  trackMetaEvent("Lead", { content_name: "newsletter", content_category: "missing_compare_notify" });
  posthog.capture("missing_compare_notify_signup", { compare_slug: compareSlug });
}

export function trackCompareChangeAlertSignup(compareSlug: string) {
  trackEvent("newsletter_signup", { page: compareSlug, placement: "compare_change_alert", compare_slug: compareSlug });
  trackEvent("generate_lead", { lead_source: "newsletter", page: compareSlug, placement: "compare_change_alert" });
  trackMetaEvent("Lead", { content_name: "newsletter", content_category: "compare_change_alert" });
  posthog.capture("newsletter_signup_submitted", {
    page: compareSlug,
    placement: "compare_change_alert",
    compare_slug: compareSlug,
  });
}

export function trackNewsletterSignup(page: string, placement: string) {
  trackEvent("newsletter_signup", { page, placement });
  trackEvent("generate_lead", { lead_source: "newsletter", page, placement });
  trackMetaEvent("Lead", { content_name: "newsletter", content_category: placement });
  // client-side intent event; the server fires the canonical
  // "newsletter_subscribed" — distinct names so PostHog never double-counts
  posthog.capture("newsletter_signup_submitted", { page, placement });
}

/**
 * Highest-intent lead event — contact form submission.
 * Fires GA4 `generate_lead` (importable as a Google Ads conversion) and Meta `Lead`.
 * Also fires a dedicated Google Ads conversion when a conversion label is configured;
 * no-ops until NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL is set (e.g. 'AW-XXXXXXXXX/abc123'),
 * so this is fully credential-free until the ad account goes live.
 */
export function trackContactFormSubmit(subject: string) {
  trackEvent("contact_form_submit", { subject });
  trackEvent("generate_lead", { lead_source: "contact_form", subject });
  trackMetaEvent("Lead", { content_name: "contact_form", content_category: subject });

  const adsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL;
  if (adsLabel) {
    trackGoogleAdsConversion(adsLabel);
  }
}

export function trackShareClick(platform: string, page: string) {
  trackEvent("share_click", { platform, page });
  posthog.capture("share_clicked", { platform, page });
}

export type RelatedComparisonClickExtra = {
  /** Where on the site the link sits, e.g. blog_inline_card or blog_body_link. */
  placement?: string;
  /** top = after the first heading, mid = about 60% down the article. */
  position?: string;
  /** Blog article slug, separate from source_page which is the full /blog/ path. */
  article_slug?: string;
  /** ROO-180: the /compare slug clicked (same as target_page for blog links). */
  comparison_slug?: string;
  /** ROO-180: true when the link opens the on-demand builder (no live page yet). */
  generated?: boolean;
  /** ROO-224: set when the card links a non-compare page (an /entity fallback). */
  target_href?: string;
};

export function trackRelatedComparisonClick(
  sourcePage: string,
  targetPage: string,
  extra?: RelatedComparisonClickExtra,
) {
  const props: Record<string, string> = {
    source_page: sourcePage,
    target_page: targetPage,
  };
  // Only attach the extra fields when a caller sets them, so older clicks
  // keep the original two properties.
  if (extra?.placement) props.placement = extra.placement;
  if (extra?.position) props.position = extra.position;
  if (extra?.article_slug) props.article_slug = extra.article_slug;
  if (extra?.comparison_slug) props.comparison_slug = extra.comparison_slug;
  if (typeof extra?.generated === "boolean") props.generated = String(extra.generated);
  if (extra?.target_href) props.target_href = extra.target_href;

  trackEvent("related_comparison_click", props);
  // ROO-30: was GA-only — PostHog never saw blog-hub/home CTA clicks
  posthog.capture(
    "related_comparison_click",
    typeof extra?.generated === "boolean" ? { ...props, generated: extra.generated } : props,
  );
}

export function trackReviewSubmission(product: string, rating: number) {
  trackEvent("review_submission", { product, rating });
  trackEvent("generate_lead", { lead_source: "review", product, value: rating });
}

export function trackExperimentView(experimentId: string, experimentName: string, variant: string) {
  trackEvent("experiment_view", { experiment_id: experimentId, experiment_name: experimentName, variant });
  clarityTagExperiment(experimentId, variant);
}


export function trackFunnelStep(step: string, page: string, value?: number) {
  trackEvent("funnel_step", { step, page, ...(value !== undefined ? { value } : {}) });
}

type CaptureValue = string | number | boolean | string[] | null;

function captureClient(
  eventName: string,
  params: Record<string, CaptureValue>,
  options?: { ga?: boolean; sendInstantly?: boolean },
) {
  if (typeof window === "undefined" || isAutomatedClient()) return;
  if (options?.ga !== false) {
    const gaParams: Record<string, string | number> = {};
    for (const [key, value] of Object.entries(params)) {
      if (value === null) continue;
      if (typeof value === "boolean") gaParams[key] = value ? 1 : 0;
      else if (Array.isArray(value)) gaParams[key] = value.join(",");
      else gaParams[key] = value;
    }
    trackEvent(eventName, gaParams);
  }
  if (!analyticsAllowed()) return;
  // Bouncers often leave before the default flush. send_instantly keeps a
  // page-view or a failed submit from disappearing with the tab. Omit the
  // third argument otherwise so existing capture assertions stay two-arg.
  if (options?.sendInstantly) {
    posthog.capture(eventName, params, { send_instantly: true });
    return;
  }
  posthog.capture(eventName, params);
}

export function trackComparisonSearch(
  query: string,
  resultType: string,
  resultCount?: number,
  surface?: SearchSurface,
) {
  const result_count = resultCount ?? 0;
  trackEvent("comparison_search", { search_term: query, result_type: resultType });
  trackMetaEvent("Search", { search_string: query, content_category: resultType });
  clarityTagSearch(query, result_count);
  // PostHog goes through the same bot + consent gate as the newer search
  // events. `ga: false` keeps the existing GA name (`comparison_search`)
  // instead of also sending `comparison_search_performed` to GA.
  captureClient(
    "comparison_search_performed",
    {
      search_term: query,
      result_type: resultType,
      result_count,
      ...(surface ? { surface } : {}),
    },
    { ga: false },
  );
}

export interface SearchSubmittedProps {
  search_id: string;
  query_raw: string;
  surface: SearchSurface;
  parsed: boolean;
  parsed_slug: string | null;
  /** False when the slug is not in this query's results. Null when those results are not in yet. */
  canonical_slug_exists: boolean | null;
  destination: SearchDestination;
  dropdown_result_count: number;
  source_page?: string;
}

/** ROO-155 — "Compare something else" box under the verdict on a compare page. */
export function trackCompareNextSearch(query: string, sourceSlug: string) {
  captureClient("comparison_search_performed", {
    search_term: query,
    result_type: "compare_next_form",
    placement: "compare_next",
    source_page: `/compare/${sourceSlug}`,
  }, { ga: false });
}

/** One event per submitted query: what they typed, where, and where it went. */
export function trackSearchSubmitted(props: SearchSubmittedProps) {
  const trimmed = props.query_raw.trim();
  captureClient("search_submitted", {
    search_id: props.search_id,
    query_raw: props.query_raw,
    query_normalized: normalizeQuery(props.query_raw),
    surface: props.surface,
    parsed: props.parsed,
    parsed_slug: props.parsed_slug ?? "",
    canonical_slug_exists: props.canonical_slug_exists,
    destination: props.destination,
    dropdown_result_count: props.dropdown_result_count,
    source_page: props.source_page ?? "",
    query_length: trimmed.length,
    word_count: trimmed ? trimmed.split(/\s+/).length : 0,
  });
}

export interface SearchResultsShownProps {
  search_id: string;
  query_raw: string;
  surface: SearchSurface;
  result_count: number;
  top_slugs: string[];
  latency_ms: number;
}

/** Real result count. `zero_result` is the content-gap flag. */
export function trackSearchResultsShown(props: SearchResultsShownProps) {
  captureClient("search_results_shown", {
    search_id: props.search_id,
    query_raw: props.query_raw,
    query_normalized: normalizeQuery(props.query_raw),
    surface: props.surface,
    result_count: props.result_count,
    zero_result: props.result_count === 0,
    top_slugs: props.top_slugs.slice(0, 5),
    latency_ms: props.latency_ms,
  });
}

export type SearchResultKind = "comparison" | "category" | "create_new";

export interface SearchResultClickedProps {
  search_id: string;
  query_raw: string;
  surface: SearchSurface;
  slug: string;
  position: number;
  result_count: number;
  result_kind: SearchResultKind;
}

/** A click or Enter on a shown result, including "Create this comparison". */
export function trackSearchResultClicked(props: SearchResultClickedProps) {
  captureClient("search_result_clicked", {
    search_id: props.search_id,
    query_raw: props.query_raw,
    query_normalized: normalizeQuery(props.query_raw),
    surface: props.surface,
    slug: props.slug,
    position: props.position,
    result_count: props.result_count,
    result_kind: props.result_kind,
  });
}

export interface CompareMissingViewedProps {
  slug: string;
  canonical_slug: string;
  mode: "request" | "plain" | "build";
  generation_enabled: boolean;
  from_search: boolean;
  search_id: string;
  query_raw: string;
  referrer_path: string;
}

/** The generic App Router 404 mounted in a browser. Bots are dropped by captureClient. */
export function trackNotFoundViewed(path: string, referrer: string) {
  captureClient("not_found_viewed", { path, referrer });
}

/**
 * Someone opened a /compare URL we don't have. Fires in every 404 mode,
 * including when visitor generation is off.
 */
export function trackCompareMissingViewed(props: CompareMissingViewedProps) {
  captureClient("compare_missing_viewed", {
    slug: props.slug,
    canonical_slug: props.canonical_slug,
    mode: props.mode,
    generation_enabled: props.generation_enabled,
    from_search: props.from_search,
    search_id: props.search_id,
    query_raw: props.query_raw,
    referrer_path: props.referrer_path,
  });
}

/** ROO-193: a /compare URL with no live page (404 shell or builder). */
export function trackMissingComparisonLanding(props: {
  slug: string;
  referrer_type: MissingLandingReferrerType;
  mode: MissingLandingMode;
}) {
  captureClient("missing_comparison_landing", {
    slug: props.slug,
    referrer_type: props.referrer_type,
    mode: props.mode,
  });
}

/** ROO-165: click on a disclosed community link (e.g. the /compare footer Reddit thread). */
export function trackCommunityLinkClicked(props: { placement: "compare_footer"; compare_slug: string }) {
  captureClient("community_link_clicked", {
    placement: props.placement,
    compare_slug: props.compare_slug,
  });
}

export type MatchupCta = "request" | "pricing" | "search" | "contact" | "create_on_search" | "request_form";

export interface MatchupRequestedProps {
  slug: string;
  cta: MatchupCta;
  from_search: boolean;
  search_id: string;
  query_raw: string;
}

/** A request, pricing, or create click for a matchup we don't have yet. */
export function trackMatchupRequested(props: MatchupRequestedProps) {
  captureClient("matchup_requested", {
    slug: props.slug,
    cta: props.cta,
    from_search: props.from_search,
    search_id: props.search_id,
    query_raw: props.query_raw,
  });
}

/**
 * Free matchup request sent from the requests form. `source` is the page the
 * form sits on ("/requests" or "/custom-compare"). Dec 2026: /custom-compare
 * had 329 people in 30 days and no next step; this measures the free path.
 */
export function trackFreeRequestSubmitted(props: { source: string; slug?: string }) {
  captureClient("comparison_request_submitted", {
    source: props.source,
    ...(props.slug ? { slug: props.slug } : {}),
  });
}

/** `/custom-compare` mounted in a real browser. Bots are dropped by captureClient. */
/** ROO-132 — /custom-compare sent a visitor to the on-demand builder. */
export function trackCustomCompareBuildStarted(slug: string) {
  captureClient("custom_compare_build_started", { page: "/custom-compare", slug }, { sendInstantly: true });
}

export function trackCustomCompareViewed() {
  captureClient("custom_compare_viewed", { page: "/custom-compare" }, { sendInstantly: true });
}

/**
 * The form refused the submit because the email is not an active member.
 * `reason` is the API code (`upgrade_required`).
 */
export function trackCustomCompareGated(reason: string) {
  captureClient(
    "custom_compare_gated",
    { page: "/custom-compare", reason },
    { sendInstantly: true },
  );
}

/**
 * The form could not finish: membership store down, network, validation, or quota.
 * `reason` is the API code, or `network` when the request never returned.
 */
export function trackCustomCompareError(reason: string) {
  captureClient(
    "custom_compare_error",
    { page: "/custom-compare", reason },
    { sendInstantly: true },
  );
}

/** Empty /search opened from a blog or home link (no query typed yet). */
export function trackSearchPageOpened(sourcePage: string) {
  captureClient("search_page_opened", { source_page: sourcePage });
}

/** Fired when a missing comparison URL shows the building shell. */
export function trackCompareNotFound(
  slug: string,
  source: string,
  extra?: { search_id?: string; from_search?: boolean; query_raw?: string },
) {
  captureClient("compare_not_found", {
    slug,
    source,
    search_id: extra?.search_id ?? "",
    from_search: extra?.from_search ?? false,
    query_raw: extra?.query_raw ?? "",
  });
}

export interface GenerationFallbackShownProps {
  slug: string;
  entity_a: string;
  entity_b: string;
  /** Short code such as "anthropic" or "timeout". Never the raw provider error. */
  failure_reason: string;
  suggested_slugs: string[];
  suggestion_source: string;
}

/** The recovery UI replaced a failed on-demand build. */
export function trackGenerationFallbackShown(props: GenerationFallbackShownProps) {
  captureClient("generation_fallback_shown", { ...props }, { sendInstantly: true });
}

export interface GenerationFallbackClickProps {
  slug: string;
  entity_a: string;
  entity_b: string;
  failure_reason: string;
  action: "suggestion" | "search";
  suggested_slug?: string;
  query?: string;
}

/** A suggested comparison or the search box on the generation fallback. */
export function trackGenerationFallbackClick(props: GenerationFallbackClickProps) {
  captureClient(
    "generation_fallback_click",
    {
      slug: props.slug,
      entity_a: props.entity_a,
      entity_b: props.entity_b,
      failure_reason: props.failure_reason,
      action: props.action,
      suggested_slug: props.suggested_slug ?? "",
      query: props.query ?? "",
    },
    { sendInstantly: true },
  );
}

/** Fired in the browser the moment we ask the server to build a page. */
export function trackGenerationRequested(
  slug: string,
  reason: string,
  durationMs: number,
  extra?: { search_id?: string; from_search?: boolean; query_raw?: string },
) {
  captureClient("generation_requested", {
    slug,
    reason,
    duration_ms: durationMs,
    search_id: extra?.search_id ?? "",
    from_search: extra?.from_search ?? false,
    query_raw: extra?.query_raw ?? "",
  });
}

/** Fired when a search box or /search?q= runs the shared parser. */
export function trackSearchParsed(raw: string, slug: string | null, parsed: boolean) {
  captureClient("search_parsed", { raw, slug: slug ?? "", parsed });
}

export function trackComparisonGenerated(slug: string, category: string) {
  // ROO-31: client mirror of server comparison_generated — survives
  // serverless capture drops and proves the generate UI path fired.
  trackEvent("comparison_generated", { comparison_slug: slug, category });
  posthog.capture("comparison_generated", {
    comparison_slug: slug,
    category,
    source: "client",
  });
}

export function trackComparisonView(slug: string, category: string) {
  trackEvent("comparison_view", { comparison_slug: slug, category });
  trackMetaEvent("ViewContent", { content_name: slug, content_category: category });
  clarityTagComparison(slug, category);
  // ROO-30 / ROO-453: ?source_page= when present, else the clean-href
  // internal click recorded by installInternalSourceTracking.
  const sourcePage = landingSourcePage();
  // Shared with the bootstrap capture (ROO-48). A second call for the same
  // slug in this document is a no-op, so hydration does not double-count.
  captureComparisonViewed(slug, category, sourcePage);
}

export function trackPollEmailCapture(page: string) {
  trackEvent("poll_email_capture", { page, placement: "post_poll" });
  trackEvent("generate_lead", { lead_source: "poll_capture", page });
  trackMetaEvent("Lead", { content_name: "newsletter", content_category: "poll_capture" });
}

/** B1 placement price test: one event per partnership form submission, with the option picked. */
export function trackPartnershipInquiry(option: string, category: string) {
  trackEvent("partnership_inquiry", { option, category });
  posthog.capture("partnership_inquiry_submitted", { option, category });
}

export function trackEmbedCtaClick(comparisonSlug: string, page: string) {
  trackEvent("embed_cta_click", { comparison_slug: comparisonSlug, page });
}

export function trackCommentSubmission(comparisonId: string, page: string) {
  trackEvent("comment_submission", { comparison_id: comparisonId, page });
  posthog.capture("comment_submitted", { comparison_id: comparisonId, page });
}

export function trackEmbedKeyRegistration(tier: string) {
  trackEvent("embed_key_registration", { tier });
  trackEvent("generate_lead", { lead_source: "embed_registration", tier });
  trackMetaEvent("CompleteRegistration", { content_name: "embed_partner", content_category: tier });
}

export function trackEmbedKeyEmailed(tier: string) {
  trackEvent("embed_key_emailed", { tier });
}

export function trackApiKeyGeneration(keyName: string) {
  trackEvent("api_key_generation", { key_name: keyName });
}

export type FunnelStep =
  | "page_view"
  | "scroll_depth_25"
  | "scroll_depth_50"
  | "scroll_depth_75"
  | "scroll_depth_100"
  | "engagement"
  | "newsletter_shown"
  | "newsletter_signup"
  | "affiliate_shown"
  | "affiliate_click"
  | "conversion";

export function trackConversionFunnel(step: FunnelStep, page: string, meta?: Record<string, string | number>) {
  trackEvent("conversion_funnel", { funnel_step: step, page, ...meta });
}

export function trackExitIntentShown(page: string, type?: string) {
  trackEvent("exit_intent_shown", { page, type: type || "desktop" });
}

export function trackExitIntentDismissed(page: string, type?: string) {
  trackEvent("exit_intent_dismissed", { page, type: type || "desktop" });
}

export function trackExitIntentMobile(page: string, type?: string) {
  trackEvent("exit_intent_mobile", { page, type: type || "mobile" });
}

export function trackComparisonTrackerImpression(slug: string) {
  trackEvent("track_comparison_impression", { comparison_slug: slug });
}

export function trackComparisonTrackerClick(slug: string, mode: "logged_in" | "logged_out") {
  trackEvent("track_comparison_click_track", { comparison_slug: slug, mode });
}

export function trackComparisonTrackerSubmit(slug: string, mode: "logged_in" | "logged_out") {
  trackEvent("track_comparison_submit", { comparison_slug: slug, mode });
  trackEvent("generate_lead", { lead_source: "comparison_tracker", comparison_slug: slug });
  trackMetaEvent("Lead", { content_name: "comparison_tracker", content_category: slug });
  posthog.capture("comparison_tracker_submitted", { comparison_slug: slug, mode });
}

export function trackComparisonTrackerConfirmed(slug: string) {
  trackEvent("track_comparison_confirmed", { comparison_slug: slug });
  trackMetaEvent("CompleteRegistration", {
    content_name: "comparison_tracker",
    content_category: slug,
  });
}


export function trackVerdictFeedbackImpression(slug: string) {
  trackEvent("verdict_feedback_impression", { comparison_slug: slug });
}

export function trackVerdictFeedbackVote(slug: string, vote: "up" | "down") {
  const eventName = vote === "up" ? "verdict_feedback_vote_up" : "verdict_feedback_vote_down";
  trackEvent(eventName, { comparison_slug: slug });
  clarityTagAction(eventName);
  clarityTagEngagement("engaged");
  posthog.capture("verdict_feedback_voted", { comparison_slug: slug, vote });
}

export function trackVerdictFeedbackReasonSubmit(slug: string, vote: "up" | "down") {
  trackEvent("verdict_feedback_reason_submit", { comparison_slug: slug, vote });
}

/* UX study recruitment banner (DAN-1980) — recruit n=5 usability-study participants */
export function trackUxStudyBannerShown(page: string) {
  trackEvent("ux_study_banner_shown", { page });
  posthog.capture("ux_study_banner_shown", { page });
}

export function trackUxStudyBannerClick(page: string) {
  trackEvent("ux_study_banner_click", { page });
  trackEvent("generate_lead", { lead_source: "ux_study", page });
  posthog.capture("ux_study_banner_clicked", { page });
}

export function trackUxStudyBannerDismiss(page: string) {
  trackEvent("ux_study_banner_dismiss", { page });
  posthog.capture("ux_study_banner_dismissed", { page });
}

export { trackEvent };

/** Landing from an AI assistant (ChatGPT, Perplexity, Gemini…) — once per session. */
export function trackAiReferralLanding(platform: string, landingPath: string) {
  captureClient("ai_referral_landing", { ai_platform: platform, landing_path: landingPath });
}
