// January 2027 freshness round (checked Dec 19, 2026): the top Google landing
// pages whose figures had gone stale ahead of Google's January 2027 core
// update. Each file corrects one page (or a pair that shares content) against
// the companies' and leagues' own reports and price pages. Layered onto the
// earlier rounds in compare-content-overrides.ts.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";
import { AMEX_VS_MASTERCARD } from "./amex-vs-master-card";
import { LYFT_VS_UBER } from "./lyft-vs-uber";
import { NFL_VS_NBA } from "./nfl-vs-nba";
import { PS5_VS_XBOX } from "./ps5-xbox";
import { UFC_VS_BOXING } from "./ufc-vs-boxing";

export const FRESHNESS_2027_01: Record<string, CompareContentOverride> = {
  ...LYFT_VS_UBER,
  ...NFL_VS_NBA,
  ...UFC_VS_BOXING,
  ...AMEX_VS_MASTERCARD,
  ...PS5_VS_XBOX,
};
