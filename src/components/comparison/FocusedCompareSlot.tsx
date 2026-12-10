"use client";

/**
 * EXP `exp-focused-compare` (docs/experiments/PLAN.md, E6).
 *
 * Question: the compare page offers "compare next" four times plus a poll,
 * yet only ~1% of readers click to a second comparison. Does showing one
 * clear next-step block (and nothing competing) get more second clicks?
 *
 * Wrap a block in this slot to remove it for the `focused` arm. The flag is
 * read only for engaged visitors (first scroll or 8s), and every wrapped
 * block sits far below the fold, so the removal is never seen happening.
 * Server HTML (what crawlers get) always has the blocks.
 */

import type { ReactNode } from "react";
import { GROWTH_EXPERIMENTS, useEngagedExperimentVariant } from "@/lib/experiments/posthog-experiments";

export function FocusedCompareSlot({ children }: { children: ReactNode }) {
  const arm = useEngagedExperimentVariant(GROWTH_EXPERIMENTS.focusedCompare.flag);
  if (arm === "focused") return null;
  return <>{children}</>;
}
