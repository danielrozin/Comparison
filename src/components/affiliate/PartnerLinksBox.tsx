"use client";

/**
 * Labeled partner links on hubs and best-of guides.
 *
 * The server passes only brands named on the page that have an approved program
 * (partnerLinksForNames), so the box is absent until one is switched on in
 * src/lib/affiliate/programs.ts. Order follows the page, never the commission.
 */

import { trackAffiliateClick } from "@/lib/utils/analytics";
import { affiliateRel, type PartnerLink } from "@/lib/affiliate/programs";
import { PartnerDisclosure } from "@/components/comparison/AffiliateDisclosure";

export const PARTNER_LINKS_PLACEMENT = "partner_links_box";

export function PartnerLinksBox({ links, page }: { links: PartnerLink[]; page: string }) {
  if (links.length === 0) return null;
  return (
    <aside
      aria-label="Sponsored partner links"
      data-placement={PARTNER_LINKS_PLACEMENT}
      className="mb-8 rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-3"
    >
      <p className="text-[11px] font-semibold uppercase tracking-wide text-text-secondary">Sponsored · affiliate links</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={link.url}
              target="_blank"
              rel={affiliateRel(link.partner)}
              onClick={() =>
                trackAffiliateClick(link.name, PARTNER_LINKS_PLACEMENT, page, {
                  url: link.url,
                  partner: link.partner,
                  brand: link.name,
                  source: PARTNER_LINKS_PLACEMENT,
                  cta_type: "affiliate",
                })
              }
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-gray-400 bg-white px-4 text-sm font-semibold text-text hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              See {link.name} plans
            </a>
          </li>
        ))}
      </ul>
      <PartnerDisclosure />
    </aside>
  );
}
