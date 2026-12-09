"use client";

/**
 * EXP `exp-exit-capture` (docs/experiments/PLAN.md, test 1).
 *
 * Question: will readers who are about to leave a comparison or article give
 * us an email for price changes and new head-to-heads? An owned list is the
 * first audience we can monetise (sponsor slots, affiliate picks, Pro).
 *
 * Trigger (same for both arms, once per 14 days per browser):
 * - desktop: the pointer leaves through the top of the window
 * - phone (<768px): the reader passes 60% of the page
 * - never in the first 8 seconds, never while the cookie banner is open
 *
 * The flag is read at the trigger, so control and test are exposed at the
 * same moment. Control sees nothing. `exit_capture_triggered` fires for both
 * arms, `exit_capture_shown` / `_dismissed` and the newsletter events only
 * for test.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import posthog from "posthog-js";
import { usePathname } from "next/navigation";
import { GROWTH_EXPERIMENTS, readExperimentVariant } from "@/lib/experiments/posthog-experiments";
import { identifySubscriber, trackNewsletterSignup } from "@/lib/utils/analytics";

const FLAG = GROWTH_EXPERIMENTS.exitCapture.flag;
const SEEN_KEY = "avb_exit_capture_seen_at";
const COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000;
const MIN_DWELL_MS = 8000;
const MOBILE_SCROLL_DEPTH = 0.6;

export function isExitCapturePath(path: string | null | undefined): boolean {
  if (!path) return false;
  return /^\/compare\/[^/]+$/.test(path) || /^\/blog\/[^/]+$/.test(path);
}

export function inCooldown(seenAt: string | null, now: number): boolean {
  const t = seenAt ? Number(seenAt) : NaN;
  return Number.isFinite(t) && now - t < COOLDOWN_MS;
}

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // storage blocked: the trigger can fire again next visit, which is fine
  }
}

function cookieBannerOpen(): boolean {
  const el = document.querySelector('[aria-label="Cookie consent"]');
  return !!el && el.getBoundingClientRect().height > 0;
}

function capture(event: string, props: Record<string, string>) {
  try {
    posthog.capture(event, props);
  } catch {
    // analytics must never break the page
  }
}

export function ExitCaptureExperiment() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const firedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const device = useRef<"desktop" | "mobile">("desktop");

  const fire = useCallback(() => {
    if (firedRef.current || !path) return;
    if (cookieBannerOpen()) return;
    firedRef.current = true;
    safeSet(SEEN_KEY, String(Date.now()));
    const arm = readExperimentVariant(FLAG);
    if (!arm) return; // not in the experiment (flag off / PostHog not running)
    capture("exit_capture_triggered", { arm, page: path, device: device.current });
    if (arm === "test") {
      setOpen(true);
      capture("exit_capture_shown", { page: path, device: device.current });
    }
  }, [path]);

  useEffect(() => {
    firedRef.current = false;
    if (!isExitCapturePath(path)) return;
    if (inCooldown(safeGet(SEEN_KEY), Date.now())) return;
    device.current = window.innerWidth < 768 ? "mobile" : "desktop";
    const start = Date.now();
    const dwelled = () => Date.now() - start >= MIN_DWELL_MS;

    const onMouseOut = (e: MouseEvent) => {
      if (e.relatedTarget === null && e.clientY <= 0 && dwelled()) fire();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= MOBILE_SCROLL_DEPTH && dwelled()) fire();
    };

    if (device.current === "desktop") {
      document.addEventListener("mouseout", onMouseOut);
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    return () => {
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("scroll", onScroll);
    };
  }, [path, fire]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function close() {
    if (status !== "success") capture("exit_capture_dismissed", { page: path ?? "", device: device.current });
    setOpen(false);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !path) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source: "exit_capture", referrerSlug: path }),
      });
      if (!res.ok) throw new Error(String(res.status));
      identifySubscriber(email.trim());
      trackNewsletterSignup(path, "exit_capture");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/40 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-capture-title"
        data-flag={FLAG}
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full text-text-secondary hover:bg-surface-alt"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        {status === "success" ? (
          <div className="py-4 text-center">
            <p id="exit-capture-title" className="text-lg font-bold text-text">You&apos;re on the list.</p>
            <p className="mt-2 text-sm text-text-secondary">One short email a week. Unsubscribe any time.</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-5 min-h-11 rounded-lg bg-primary-600 px-5 text-sm font-bold text-white hover:bg-primary-700"
            >
              Back to the page
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">Prices change. We re-check them.</p>
            <h2 id="exit-capture-title" className="mt-1 pr-8 text-xl font-bold leading-snug text-text">
              Get price changes and new head-to-heads by email
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              One short email a week with what changed on the products we compare. Free, no spam, unsubscribe any time.
            </p>
            <form onSubmit={submit} className="mt-4 flex flex-col gap-2 sm:flex-row">
              <label htmlFor="exit-capture-email" className="sr-only">
                Email address
              </label>
              <input
                id="exit-capture-email"
                ref={inputRef}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-h-11 flex-1 rounded-lg border border-border px-3 text-base text-text focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="min-h-11 rounded-lg bg-gradient-to-r from-primary-600 to-accent-600 px-5 text-sm font-bold text-white hover:from-primary-700 hover:to-accent-700 disabled:opacity-60"
              >
                {status === "loading" ? "Adding…" : "Send me updates"}
              </button>
            </form>
            {status === "error" && (
              <p role="alert" className="mt-2 text-sm text-red-600">
                That didn&apos;t go through. Please try again.
              </p>
            )}
            <button type="button" onClick={close} className="mt-3 min-h-11 text-sm text-text-secondary underline">
              No thanks
            </button>
          </>
        )}
      </div>
    </div>
  );
}
