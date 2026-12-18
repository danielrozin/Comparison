"use client";

/**
 * Labeled affiliate deal box for VPN compare pages (NordVPN, Surfshark).
 *
 * Shows only on pages whose entities include a brand we have an affiliate
 * link for. Marked "Sponsored" with a plain disclosure, neutral styling so it
 * can't be mistaken for our verdict, and rel="sponsored nofollow" links.
 *
 * Tracking: `affiliate_cta_viewed` (placement vpn_deal_box, brand) once the
 * box is half on screen; `affiliate_link_clicked` (placement vpn_deal_box,
 * brand, partner, url) on each button. Both carry the page slug.
 */

import { useRef } from "react";
import { trackAffiliateClick } from "@/lib/utils/analytics";
import { useCtaViewedOnce } from "@/lib/hooks/useCtaViewedOnce";
import {
  VPN_DEALS_CHECKED_LABEL,
  vpnDealPricesCurrent,
  vpnDealsForEntities,
} from "@/lib/affiliate/vpn-deals";

export const VPN_DEAL_BOX_PLACEMENT = "vpn_deal_box";

export function VpnDealBox({ entityNames, slug }: { entityNames: string[]; slug: string }) {
  const deals = vpnDealsForEntities(entityNames, slug);
  const boxRef = useRef<HTMLElement>(null);
  useCtaViewedOnce(
    boxRef,
    VPN_DEAL_BOX_PLACEMENT,
    slug,
    { brand: deals.map((d) => d.brand).join("|"), position: "under_verdict" },
    deals.length > 0,
  );

  if (deals.length === 0) return null;
  const showPrices = vpnDealPricesCurrent();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-1 pb-2">
      <aside
        ref={boxRef}
        aria-label="Sponsored VPN deals"
        data-placement={VPN_DEAL_BOX_PLACEMENT}
        className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-3"
      >
        <p className="text-[11px] font-semibold uppercase tracking-wide text-text-secondary">
          Sponsored · affiliate links
        </p>
        <ul className="mt-2 divide-y divide-gray-200">
          {deals.map((deal) => (
            <li
              key={deal.id}
              className="flex flex-col gap-2 py-2 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-sm text-text">
                <span className="font-semibold">{deal.brand} deal:</span>{" "}
                <span className="text-text-secondary">
                  {showPrices ? `${deal.priceLine} ` : ""}
                  {deal.terms}
                </span>
              </p>
              <a
                href={deal.trackingUrl}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                onClick={() =>
                  trackAffiliateClick(deal.brand, VPN_DEAL_BOX_PLACEMENT, slug, {
                    url: deal.trackingUrl,
                    partner: deal.partner,
                    brand: deal.brand,
                    source: VPN_DEAL_BOX_PLACEMENT,
                    cta_type: "affiliate",
                  })
                }
                className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg border border-gray-400 bg-white px-4 text-sm font-semibold text-text hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              >
                Get the {deal.brand} deal
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs leading-snug text-text-secondary">
          {showPrices ? `Prices from each brand's site, checked ${VPN_DEALS_CHECKED_LABEL}; tax may apply. ` : ""}
          We earn a commission if you buy through these links, at no extra cost to you. It doesn&apos;t change
          our verdict.{" "}
          <a href="/disclaimer" className="underline hover:text-text">
            How we make money
          </a>
        </p>
      </aside>
    </div>
  );
}
