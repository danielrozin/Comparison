"use client";

/**
 * Growth experiments run on PostHog feature flags (project 505329).
 *
 * Rules every experiment here follows:
 * - Control is the fallback. A flag that is missing, inactive, still loading,
 *   or blocked returns `null`, and the page behaves exactly as before.
 * - Read the flag only where the visitor meets the change. Reading it fires
 *   `$feature_flag_called`, which is the exposure PostHog counts.
 * - Every arm is also registered as a super property (`exp_<flag>`), so any
 *   later event can be broken down by arm in ordinary insights.
 *
 * The registry below is the single list of live and planned growth tests.
 * Hypotheses, metrics and sample-size notes live in docs/experiments/PLAN.md.
 */

import { useEffect, useState } from "react";
import posthog from "posthog-js";

export interface GrowthExperiment {
  flag: string;
  /** Variant keys exactly as configured in PostHog; the first is the baseline. */
  variants: readonly string[];
  surface: string;
  primaryMetric: string;
}

export const GROWTH_EXPERIMENTS = {
  exitCapture: {
    flag: "exp-exit-capture",
    variants: ["control", "test"],
    surface: "compare + blog pages, exit intent (desktop) or 60% scroll (mobile)",
    primaryMetric: "newsletter_signup_submitted",
  },
  stickyAffiliateBar: {
    flag: "exp-sticky-affiliate-bar",
    variants: ["control", "hidden"],
    surface: "compare pages that have at least one shop/official link",
    primaryMetric: "affiliate_link_clicked",
  },
  verdictPick: {
    flag: "exp-verdict-pick",
    variants: ["control", "test"],
    surface: "compare pages whose verdict names a winner that has a shop/official link",
    primaryMetric: "affiliate_link_clicked",
  },
  focusedCompare: {
    flag: "exp-focused-compare",
    variants: ["control", "focused"],
    surface: "compare pages: test removes the duplicate next-step blocks and the poll",
    primaryMetric: "related_comparison_click",
  },
} as const satisfies Record<string, GrowthExperiment>;

/**
 * About half of raw traffic is automated: direct visits from a few countries
 * that last ~1 second and never scroll (PostHog, Nov-Dec 2026). A visitor
 * counts as engaged after the first scroll or this much time on the page.
 */
export const ENGAGED_DWELL_MS = 8000;

/** Pure: map a raw PostHog flag value to an arm, or null for "not in the test". */
export function normalizeVariant(value: string | boolean | undefined | null): string | null {
  if (value === undefined || value === null || value === false) return null;
  if (value === true) return "test";
  return String(value);
}

/** Read the flag now (records the exposure). Null when PostHog is not running. */
export function readExperimentVariant(flag: string): string | null {
  try {
    const arm = normalizeVariant(posthog.getFeatureFlag(flag));
    if (arm) posthog.register({ [`exp_${flag}`]: arm });
    return arm;
  } catch {
    return null;
  }
}

/**
 * React hook: the visitor's arm for `flag`, or null (control behaviour).
 * Pass `enabled: false` to keep the visitor out of the test entirely, e.g. on
 * a page where the change cannot appear. Then the flag is never read.
 */
export function useExperimentVariant(flag: string, enabled = true): string | null {
  const [arm, setArm] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    let unsubscribe: (() => void) | undefined;
    try {
      const off = posthog.onFeatureFlags(() => {
        if (!active) return;
        setArm(readExperimentVariant(flag));
      });
      if (typeof off === "function") unsubscribe = off;
    } catch {
      // PostHog not initialised (consent off, bot, preview host): stay on control.
    }
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [flag, enabled]);

  return arm;
}

/**
 * Like useExperimentVariant, but the flag is read (and the exposure counted)
 * only once the visitor is engaged: first scroll or ENGAGED_DWELL_MS on the
 * page. Bots that bounce in a second never enter the test. Use it for
 * changes below the fold, where waiting costs nothing visible.
 */
export function useEngagedExperimentVariant(flag: string, enabled = true): string | null {
  const [arm, setArm] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    let started = false;
    let unsubscribe: (() => void) | undefined;

    const start = () => {
      if (started || !active) return;
      started = true;
      window.removeEventListener("scroll", start);
      window.clearTimeout(timer);
      try {
        const off = posthog.onFeatureFlags(() => {
          if (!active) return;
          setArm(readExperimentVariant(flag));
        });
        if (typeof off === "function") unsubscribe = off;
      } catch {
        // PostHog not initialised: stay on control.
      }
    };

    window.addEventListener("scroll", start, { passive: true });
    const timer = window.setTimeout(start, ENGAGED_DWELL_MS);
    return () => {
      active = false;
      window.removeEventListener("scroll", start);
      window.clearTimeout(timer);
      unsubscribe?.();
    };
  }, [flag, enabled]);

  return arm;
}
