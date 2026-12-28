"use client";

/** "Visit" link to an approved partner in an alternatives table. The table shows the disclosure under it. */

import { trackAffiliateClick } from "@/lib/utils/analytics";
import { affiliateRel } from "@/lib/affiliate/programs";

export const PARTNER_VISIT_PLACEMENT = "alternatives_table";

export function PartnerVisitLink({
  name,
  url,
  partner,
  page,
}: {
  name: string;
  url: string;
  partner: string;
  page: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel={affiliateRel(partner)}
      data-affiliate-partner={partner}
      onClick={() =>
        trackAffiliateClick(name, PARTNER_VISIT_PLACEMENT, page, {
          url,
          partner,
          brand: name,
          source: PARTNER_VISIT_PLACEMENT,
          cta_type: "affiliate",
        })
      }
      className="ml-2 inline-flex min-h-[44px] items-center rounded-lg border border-border px-3 text-sm font-semibold text-primary-700 hover:bg-surface-alt"
    >
      Visit {name}
      <span className="sr-only"> (affiliate link, opens in new tab)</span>
    </a>
  );
}
