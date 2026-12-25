"use client";

/**
 * EXP `exp-verdict-pick` (docs/experiments/PLAN.md, E4).
 *
 * Question: when the verdict names a winner, does a shop/official-site button
 * right under it turn readers into clicks? Today the only shop buttons are the
 * small under-verdict row and the sticky bar: ~4 clicks a month.
 *
 * Only pages whose verdict crowns a winner with a real (non-generic) link
 * enter the test, and only engaged visitors (first scroll or 8s). Control sees
 * nothing new. The link is the same one the sticky bar uses, so the
 * non-buyable gate and partner wording apply unchanged.
 */

import { useRef } from "react";
import type { ComparisonAttribute, ComparisonEntityData } from "@/types";
import { trackAffiliateClick } from "@/lib/utils/analytics";
import { affiliateRel } from "@/lib/affiliate/programs";
import { usePaidAffiliateHref } from "@/lib/hooks/usePaidAffiliateHref";
import { useCtaViewedOnce } from "@/lib/hooks/useCtaViewedOnce";
import { GROWTH_EXPERIMENTS, useEngagedExperimentVariant } from "@/lib/experiments/posthog-experiments";
import { verdictWinnerIdx } from "./VerdictCard";

const FLAG = GROWTH_EXPERIMENTS.verdictPick.flag;
export const VERDICT_PICK_PLACEMENT = "verdict_pick";

/** The crowned entity and its link, or null when the page can't enter the test. */
export function verdictPickTarget(
  entities: ComparisonEntityData[],
  attributes: ComparisonAttribute[],
  winnerName?: string | null,
): { entity: ComparisonEntityData; url: string; partner: string; label: string } | null {
  if (entities.length < 2) return null;
  const idx = verdictWinnerIdx(entities, attributes, winnerName);
  if (idx !== 0 && idx !== 1) return null;
  const entity = entities[idx];
  const link = entity.affiliateLinks?.[0];
  if (!link?.url || link.partner === "generic") return null;
  return { entity, url: link.url, partner: link.partner, label: link.label ?? "" };
}

export function verdictPickButtonText(name: string, partner: string): string {
  return partner === "brand" ? `Visit the official ${name} site` : `Check ${name} price`;
}

export function VerdictPickButton({
  entities,
  attributes,
  winnerName,
  slug,
}: {
  entities: ComparisonEntityData[];
  attributes: ComparisonAttribute[];
  winnerName?: string | null;
  slug: string;
}) {
  const target = verdictPickTarget(entities, attributes, winnerName);
  const href = usePaidAffiliateHref(target?.url ?? "");
  const arm = useEngagedExperimentVariant(FLAG, !!target);
  const boxRef = useRef<HTMLDivElement>(null);
  useCtaViewedOnce(
    boxRef,
    VERDICT_PICK_PLACEMENT,
    slug,
    { partner: target?.partner, position: "verdict" },
    !!target && arm === "test",
  );

  if (!target || arm !== "test") return null;
  const { entity, partner, label } = target;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-1 pb-2" data-flag={FLAG}>
      <div ref={boxRef} className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text">
          <span className="font-semibold">Our pick: {entity.name}.</span>{" "}
          <span className="text-text-secondary">See today&apos;s price and plans on the seller&apos;s site.</span>
        </p>
        <a
          href={href}
          target="_blank"
          rel={affiliateRel(partner)}
          onClick={() =>
            trackAffiliateClick(entity.name, VERDICT_PICK_PLACEMENT, slug, {
              url: href,
              partner,
              label,
              source: VERDICT_PICK_PLACEMENT,
              cta_type: "affiliate",
            })
          }
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-emerald-600 px-5 text-sm font-bold text-white hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          {verdictPickButtonText(entity.name, partner)}
        </a>
      </div>
    </div>
  );
}
