/**
 * VPN deal box data (affiliate). One labeled box under the verdict on VPN
 * comparison pages that feature NordVPN or Surfshark.
 *
 * Tracking links come from the affiliate registry (programs.ts). Deal facts
 * were read on each brand's own pricing page on 2026-12-18 (24-month plans,
 * US prices). NordVPN's January campaign starts 2027-01-06, so the price line
 * hides itself after `priceValidThrough`; re-check the pricing pages and move
 * the date forward when updating the numbers.
 */
import { AFFILIATE_PROGRAMS } from "./programs";

export interface VpnDeal {
  /** Registry id (programs.ts). */
  id: "nordvpn" | "surfshark";
  brand: string;
  /** Matches the entity name on the compare page. */
  matches: RegExp;
  /** Tracking link with the page slug as HasOffers sub-id. */
  trackingUrl: string;
  partner: string;
  /** Price sentence, shown only through `priceValidThrough`. */
  priceLine: string;
  /** Always-true terms from the brand's pricing page. */
  terms: string;
}

export const VPN_DEALS_CHECKED_ON = "2026-12-18";
export const VPN_DEALS_CHECKED_LABEL = "Dec 18, 2026";
/** Last day (UTC) the price lines are shown. */
export const VPN_DEALS_PRICE_VALID_THROUGH = "2027-01-05";

const DEALS: Omit<VpnDeal, "trackingUrl" | "partner">[] = [
  {
    id: "nordvpn",
    brand: "NordVPN",
    matches: /^nord\s?vpn$/i,
    priceLine: "2-year plan from $2.99/mo, plus 3 extra months.",
    terms: "30-day money-back guarantee.",
  },
  {
    id: "surfshark",
    brand: "Surfshark",
    matches: /^surfshark(\s+vpn)?$/i,
    priceLine: "2-year plan from $2.09/mo, plus 3 extra months.",
    terms: "30-day money-back guarantee.",
  },
];

function trackingUrlFor(id: VpnDeal["id"]): { url: string; partner: string } | null {
  const program = AFFILIATE_PROGRAMS.find((p) => p.id === id);
  if (!program || program.status !== "active" || !program.trackingUrl || !program.partner) return null;
  return { url: program.trackingUrl, partner: program.partner };
}

/** Adds the page slug as aff_sub so sales can be read per page in HasOffers. */
export function withSubId(url: string, slug: string): string {
  if (!slug) return url;
  const sub = slug.replace(/[^a-z0-9-]/gi, "").slice(0, 100);
  return `${url}&aff_sub=${encodeURIComponent(sub)}`;
}

/** Deals for the brands on this page, in page order. Empty on other pages. */
export function vpnDealsForEntities(entityNames: string[], slug: string): VpnDeal[] {
  const out: VpnDeal[] = [];
  for (const name of entityNames) {
    const deal = DEALS.find((d) => d.matches.test(name.trim()));
    if (!deal || out.some((d) => d.id === deal.id)) continue;
    const link = trackingUrlFor(deal.id);
    if (!link) continue;
    out.push({ ...deal, trackingUrl: withSubId(link.url, slug), partner: link.partner });
  }
  return out;
}

/** True while the checked prices may still be shown. */
export function vpnDealPricesCurrent(now: Date = new Date()): boolean {
  return now.getTime() <= Date.parse(`${VPN_DEALS_PRICE_VALID_THROUGH}T23:59:59Z`);
}
