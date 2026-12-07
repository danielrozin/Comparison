/**
 * Affiliate program registry — the single source of truth for which programs
 * aversusb belongs to, what they pay, and which tracked link to use.
 *
 * Audited 2026-12-07 from the founder's Impact dashboard (Partner ID 6753724),
 * Amazon Associates / CJ / PartnerStack / Rewardful emails and the codebase.
 * Update `status` and `trackingUrl` here when a network approves or drops us;
 * pages pick the change up on the next build. Never put API keys here.
 */

export type ProgramStatus =
  | "active" // approved and wired into pages
  | "approved-unused" // approved, but no page links to it yet
  | "pending"
  | "declined"
  | "limited" // network access restricted
  | "idle"; // account exists, nothing joined/earning

export interface AffiliateProgram {
  id: string;
  name: string;
  network: "Amazon Associates" | "Impact" | "CJ" | "PartnerStack" | "Rewardful" | "ClickBank" | "Direct";
  status: ProgramStatus;
  /** Commission as the network states it. */
  commission: string;
  /** Tracked deep link. Only set for programs we can link to today. */
  trackingUrl?: string;
  /** Entity names this link is attached to on compare pages (case-insensitive regex). */
  matches?: RegExp;
  /** AffiliateLink.partner value used when rendering. */
  partner?: string;
  joined?: string;
  notes?: string;
}

export const AFFILIATE_PROGRAMS: AffiliateProgram[] = [
  {
    id: "amazon",
    name: "Amazon Associates",
    network: "Amazon Associates",
    status: "active",
    commission: "1–10% by category (Amazon fee schedule); 24h cookie",
    partner: "amazon",
    notes:
      "Tag from NEXT_PUBLIC_AMAZON_AFFILIATE_TAG (live pages use goldenroz94-20). Search links only, on physical-product compares. $0 commission Aug–Sep 2026; Amazon closes accounts without 3 qualifying sales in 180 days.",
  },
  {
    id: "wix",
    name: "Wix",
    network: "Impact",
    status: "active",
    commission: "$50–$100 per premium purchase (Impact contract 25616)",
    trackingUrl: "https://wix.pxf.io/c/6753724/2097976/25616?trafcat=wsb",
    matches: /^wix(\.com)?(\s+website builder)?$/i,
    partner: "impact",
    joined: "2026-10-08",
  },
  {
    id: "invideo",
    name: "invideo AI",
    network: "Impact",
    status: "active",
    commission: "15% of first monthly or 10% of first annual payment (from 2026-11-19)",
    trackingUrl: "https://invideo.sjv.io/c/6753724/883681/12258",
    matches: /^in\s?video(\s+ai)?$/i,
    partner: "impact",
    joined: "2026-04-17",
  },
  {
    id: "expressvpn",
    name: "ExpressVPN",
    network: "Impact",
    status: "declined",
    commission: "—",
    notes: "Promotion request declined Dec 2025.",
  },
  {
    id: "partnerstack",
    name: "PartnerStack marketplace",
    network: "PartnerStack",
    status: "limited",
    commission: "—",
    notes: "Marketplace access limited after network review (2026-10-07). Apply to SaaS brands directly instead.",
  },
  {
    id: "cj",
    name: "CJ Affiliate",
    network: "CJ",
    status: "idle",
    commission: "—",
    notes: "Publisher account exists; no advertisers joined, deactivation warning (2026-06-01).",
  },
  {
    id: "rewardful",
    name: "Friends of Rewardful",
    network: "Rewardful",
    status: "approved-unused",
    commission: "Recurring (Rewardful's own referral program)",
    notes: "Fits SaaS/affiliate-software pages only.",
  },
  {
    id: "clickbank",
    name: "ClickBank",
    network: "ClickBank",
    status: "idle",
    commission: "—",
    notes: "Account exists; marketplace products are a poor fit for comparison content.",
  },
];

/** Tracked links attachable to entities (status active + trackingUrl + matches). */
export const TRACKED_PROGRAMS = AFFILIATE_PROGRAMS.filter(
  (p): p is AffiliateProgram & { trackingUrl: string; matches: RegExp; partner: string } =>
    p.status === "active" && !!p.trackingUrl && !!p.matches && !!p.partner,
);

/** Partners whose links are real tracked affiliate links (kept on non-shop compares). */
export const TRACKED_PARTNERS = new Set(TRACKED_PROGRAMS.map((p) => p.partner));

export function findTrackedProgram(entityName: string): (typeof TRACKED_PROGRAMS)[number] | null {
  const name = entityName.trim();
  return TRACKED_PROGRAMS.find((p) => p.matches.test(name)) ?? null;
}
