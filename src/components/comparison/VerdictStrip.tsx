"use client";

/**
 * Verdict first (docs/experiments/PLAN.md, C2, Dec 2026 UX plan fix 1 + 2).
 *
 * Readers had to scroll ~2,000px to reach the verdict, and the hero repeated
 * the TL;DR that sits in the box right under it. This strip puts the answer
 * under the title instead: who wins and why (or that neither does), the score
 * when there is a winner, "Choose X if / Choose Y if", and the winner's shop
 * button.
 *
 * `#hero-tldr` stays on the answer sentence: speakable schema points at it.
 */

import { useRef } from "react";
import type { ComparisonPageData } from "@/types";
import { trackAffiliateClick } from "@/lib/utils/analytics";
import { usePaidAffiliateHref } from "@/lib/hooks/usePaidAffiliateHref";
import { useCtaViewedOnce } from "@/lib/hooks/useCtaViewedOnce";
import { computeScores } from "./VerdictCard";
import { verdictPickButtonText } from "./VerdictPickButton";

export const VERDICT_STRIP_PLACEMENT = "verdict_strip";

export interface VerdictStripModel {
  winnerIdx: number;
  answer: string;
  scores: { scoreA: number; scoreB: number } | null;
  choose: { name: string; when: string }[];
  shop: { name: string; url: string; partner: string; label: string } | null;
}

/** Everything the strip shows, worked out from page data alone (no hooks). */
export function verdictStripModel(comparison: ComparisonPageData): VerdictStripModel | null {
  const [a, b] = comparison.entities;
  if (!a || !b) return null;
  // Crown only a winner the page names, the same rule as the hero's "Our Pick"
  // badge, so the strip never says "X wins" next to cards that crown nobody.
  const named = comparison.quickAnswer?.winnerName?.trim().toLowerCase();
  const winnerIdx = !named
    ? -1
    : a.name.trim().toLowerCase() === named
      ? 0
      : b.name.trim().toLowerCase() === named
        ? 1
        : -1;
  const winner = winnerIdx === 0 ? a : winnerIdx === 1 ? b : null;

  const reason = comparison.quickAnswer?.winnerReason?.trim();
  const answer = winner
    ? reason
      ? `${winner.name} wins. ${reason}`
      : `${winner.name} wins overall.`
    : "Neither is the overall winner. The better pick depends on what you need.";

  const choose = [a, b]
    .filter((e) => e.bestFor?.trim())
    .map((e) => ({ name: e.name, when: e.bestFor!.trim() }));

  const link = winner?.affiliateLinks?.[0];
  const shop =
    winner && link?.url && link.partner !== "generic"
      ? { name: winner.name, url: link.url, partner: link.partner, label: link.label ?? "" }
      : null;

  return {
    winnerIdx,
    answer,
    scores: winner ? computeScores(comparison.entities, comparison.attributes) : null,
    choose,
    shop,
  };
}

export function VerdictStrip({ comparison }: { comparison: ComparisonPageData }) {
  const model = verdictStripModel(comparison);
  const href = usePaidAffiliateHref(model?.shop?.url ?? "");
  const shopRef = useRef<HTMLDivElement>(null);
  useCtaViewedOnce(
    shopRef,
    VERDICT_STRIP_PLACEMENT,
    comparison.slug,
    { partner: model?.shop?.partner, position: "under_title" },
    !!model?.shop,
  );
  if (!model) return null;

  const [a, b] = comparison.entities;
  const { winnerIdx, answer, scores, choose, shop } = model;

  return (
    <div
      data-testid="verdict-strip"
      className="mx-auto mb-6 sm:mb-8 max-w-2xl rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-left backdrop-blur-sm"
    >
      <p className="text-[11px] font-semibold uppercase tracking-wider text-yellow-300">Our verdict</p>
      <p id="hero-tldr" className="mt-1 text-sm sm:text-base font-semibold leading-relaxed text-white">
        {answer}
      </p>

      {scores && (
        <p className="mt-1 text-xs text-primary-100/90">
          Score: {a.name} {scores.scoreA}/10, {b.name} {scores.scoreB}/10
        </p>
      )}

      {choose.length > 0 && (
        <div className="mt-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">Which to choose</p>
          <ul className="mt-1 space-y-1.5 text-sm leading-snug text-primary-50">
            {choose.map((c) => (
              <li key={c.name}>
                <span className="font-semibold text-white">{c.name}:</span> {c.when}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div ref={shopRef} className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        {shop && winnerIdx >= 0 && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            onClick={() =>
              trackAffiliateClick(shop.name, VERDICT_STRIP_PLACEMENT, comparison.slug, {
                url: href,
                partner: shop.partner,
                label: shop.label,
                source: VERDICT_STRIP_PLACEMENT,
                position: "under_title",
                cta_type: "affiliate",
              })
            }
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-500 px-5 text-sm font-bold text-white hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-900"
          >
            {verdictPickButtonText(shop.name, shop.partner)}
          </a>
        )}
        <a
          href="#verdict"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-white/85 underline-offset-2 hover:text-white hover:underline"
        >
          Read the full verdict
        </a>
      </div>
    </div>
  );
}
