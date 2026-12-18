"use client";

import { useEffect, type RefObject } from "react";
import { trackAffiliateCtaViewed } from "@/lib/utils/analytics";

/**
 * Send `affiliate_cta_viewed` once when a shop button is at least half on
 * screen. Dec 2026: only the above-title row sent views, so clicks from the
 * verdict pick (E4) and the sticky bar had no denominator.
 *
 * Same rule as CompareUnderVerdictNextStep: a call PostHog refused (consent,
 * not loaded) returns false and is not stored, so a later pass can count.
 */
export function useCtaViewedOnce(
  ref: RefObject<HTMLElement | null>,
  placement: string,
  slug: string,
  extra: Record<string, string | number | undefined>,
  enabled: boolean,
): void {
  const extraKey = JSON.stringify(extra);

  useEffect(() => {
    const node = ref.current;
    if (!enabled || !node) return;
    if (typeof IntersectionObserver === "undefined") return;

    let seen = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some(
          (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.5,
        );
        if (!visible || seen) return;
        if (!trackAffiliateCtaViewed(placement, slug, JSON.parse(extraKey))) return;
        seen = true;
        observer.disconnect();
      },
      { threshold: [0.5] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, placement, slug, extraKey, enabled]);
}
