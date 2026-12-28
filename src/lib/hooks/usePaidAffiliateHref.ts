"use client";

import { useEffect, useState } from "react";
import { withPageLabel } from "@/lib/affiliate/programs";
import { withPaidAmazonTag } from "@/lib/services/paid-attribution";

/**
 * Resolve an outbound affiliate href for the current session (DAN-2591).
 *
 * Affiliate links are generated at build/ISR time, so the paid tracking ID can
 * only be applied in the browser. The first render deliberately returns the
 * server-rendered URL unchanged — swapping it in an effect keeps hydration
 * byte-identical and, when no paid tag is configured, the effect is a no-op.
 *
 * Partner program links (programs.ts) also get the page's name here, so the network's
 * report shows which compare page sent the click. Without JavaScript the plain link works.
 */
export function usePaidAffiliateHref(url: string): string {
  const [href, setHref] = useState(url);

  useEffect(() => {
    setHref(withPageLabel(withPaidAmazonTag(url), window.location.pathname));
  }, [url]);

  return href;
}
