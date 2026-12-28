/**
 * Affiliate program registry — the single source of truth for which programs
 * aversusb belongs to, what they pay, and which tracked link to use.
 *
 * Audited 2026-12-07 from the founder's Impact dashboard (Partner ID 6753724),
 * Amazon Associates / CJ / PartnerStack / Rewardful emails and the codebase.
 * Update `status` and `trackingUrl` here when a network approves or drops us;
 * pages pick the change up on the next build. Never put API keys here.
 *
 * Switching a new program on (one place, no page edits):
 *   1. Paste the approved link into `trackingUrl`.
 *   2. Set `status` to "active".
 * The brand's button then shows, with a disclosure, on every compare page,
 * alternatives page, hub and best-of guide that names it (`matches`). Until both
 * are set nothing renders, so a pending program can never leak a link.
 */

export type ProgramStatus =
  | "active" // approved and wired into pages
  | "approved-unused" // approved, but no page links to it yet
  | "pending" // applied, waiting for the network's answer
  | "not-applied" // on the shortlist, no application sent yet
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
  /**
   * Names for the labeled places only: the partner box on hubs, guides, blog posts and
   * brand pages, and the "Visit" links in alternatives tables. For brands whose compare
   * pages use their own deal box, so the compare buttons keep the official-site link.
   */
  boxMatches?: RegExp;
  /** The network's own label field. Links carry the page's name in it, so each page's clicks and sales show separately. */
  pageParam?: "subId1" | "aff_sub";
  /** AffiliateLink.partner value used when rendering. */
  partner?: string;
  /** Hubs (/hub/{slug}) this brand belongs in. A plan, not a render rule: links follow `matches`. */
  hubs?: string[];
  /** The program forbids hiding where the click came from, so the link keeps its referrer. */
  sendReferrer?: boolean;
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
    pageParam: "subId1",
    joined: "2026-10-08",
    hubs: ["website-builders"],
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
    pageParam: "subId1",
    joined: "2026-04-17",
  },
  {
    id: "nordvpn",
    name: "NordVPN",
    network: "Direct",
    status: "active",
    commission: "100% of new monthly plans, 40% of new 1- and 2-year plans, 30% of renewals (up to $35 a sale)",
    trackingUrl: "https://go.nordvpn.net/aff_c?offer_id=15&aff_id=136527&url_id=902",
    boxMatches: /^nord\s?vpn$/i,
    pageParam: "aff_sub",
    partner: "nordvpn",
    hubs: ["vpn"],
    joined: "2025-12-04",
    notes:
      "Nord Security affiliate program (HasOffers, aff_id 136527). On compare pages only the VPN deal box uses it (src/lib/affiliate/vpn-deals.ts); no `matches`, so hero, sticky and verdict-pick buttons keep the official-site link. No brand keywords in PPC.",
  },
  {
    id: "surfshark",
    name: "Surfshark",
    network: "Direct",
    status: "active",
    commission: "40% of new VPN sales (100% revenue share + $1,000 bonus at $1,000 sales through Dec 31, 2026)",
    trackingUrl: "https://get.surfshark.net/aff_c?offer_id=2065&aff_id=42966",
    boxMatches: /^surfshark(\s+vpn)?$/i,
    pageParam: "aff_sub",
    partner: "surfshark",
    hubs: ["vpn"],
    joined: "2025-12-12",
    notes:
      "Surfshark affiliate program (HasOffers, aff_id 42966; VPN offer 2065 per the Dec 10, 2026 affiliate mail). On compare pages only the VPN deal box uses it; no `matches`.",
  },
  {
    id: "hostinger",
    name: "Hostinger",
    network: "Direct",
    status: "pending",
    commission:
      "Up to 40% of the first purchase on hosting, cloud, VPS and Reach (12+ months; domains and email on yearly special offers only), up to 60% on AI Builder; max $300 a sale",
    matches:
      /^hostinger(\s+(web hosting|vps|ai builder|horizons|email|business email|mail|reach|domains|n8n(\s+hosting)?|cloud( hosting)?|ecommerce))?$/i,
    partner: "hostinger",
    hubs: ["web-hosting", "domain-registrars", "website-builders", "ai-app-builders", "vps-hosting", "email-marketing", "email-hosting"],
    sendReferrer: true,
    notes:
      "Applied 2026-12-24, under review. Terms read 2026-12-24 (hostinger.com/legal/affiliate-program-agreement): links only on sites listed in the affiliate profile, no cloaked or masked links, approved materials only, no ads on the Hostinger name, no coupons without approval.",
  },
  {
    id: "proton",
    name: "Proton",
    network: "Direct",
    status: "pending",
    commission: "25% of net revenue on new and renewed business plans (consumer rates in the dashboard)",
    matches: /^proton(\s?(mail|vpn|pass|drive|workspace))?$/i,
    partner: "proton",
    hubs: ["email-hosting", "vpn"],
    notes: "Request sent 2026-12-24. No coupon sites, no ads on the brand name.",
  },
  {
    id: "zoho",
    name: "Zoho",
    network: "Direct",
    status: "not-applied",
    commission: "15% to 20% of the first 12 months' revenue; 90-day cookie",
    matches: /^zoho(\s+(mail|workplace|crm))?$/i,
    partner: "zoho",
    hubs: ["email-hosting"],
  },
  {
    id: "fastmail",
    name: "Fastmail",
    network: "PartnerStack",
    status: "not-applied",
    commission: "20% for up to 2 years; 90-day cookie",
    matches: /^fastmail$/i,
    partner: "fastmail",
    hubs: ["email-hosting"],
  },
  {
    id: "google-workspace",
    name: "Google Workspace",
    network: "CJ",
    status: "not-applied",
    commission: "US: $9, $18 or $27 per paying user (Starter, Standard, Plus)",
    matches: /^google workspace$/i,
    partner: "google-workspace",
    hubs: ["email-hosting"],
  },
  {
    id: "neo",
    name: "Neo",
    network: "CJ",
    status: "not-applied",
    commission: "40% of annual plans",
    matches: /^neo(\s+(mail|email))?$/i,
    partner: "neo",
    hubs: ["email-hosting"],
  },
  {
    id: "lovable",
    name: "Lovable",
    network: "Impact",
    status: "pending",
    commission: "Fixed amount per subscription (Impact application sent 2026-12-28)",
    matches: /^lovable$/i,
    partner: "lovable",
    pageParam: "subId1",
    hubs: ["ai-app-builders"],
  },
  // On impact.com and compared here, but not joined yet. Paste the approved link into
  // `trackingUrl` and set "active" to switch one on.
  {
    id: "squarespace",
    name: "Squarespace",
    network: "Impact",
    status: "not-applied",
    commission: "Per paid subscription",
    matches: /^squarespace$/i,
    partner: "squarespace",
    pageParam: "subId1",
    hubs: ["website-builders"],
  },
  {
    id: "shopify",
    name: "Shopify",
    network: "Impact",
    status: "not-applied",
    commission: "Per full-price store",
    matches: /^shopify$/i,
    partner: "shopify",
    pageParam: "subId1",
    hubs: ["website-builders"],
  },
  {
    id: "bluehost",
    name: "Bluehost",
    network: "Impact",
    status: "not-applied",
    commission: "Per new hosting plan",
    matches: /^bluehost$/i,
    partner: "bluehost",
    pageParam: "subId1",
    hubs: ["web-hosting"],
  },
  {
    id: "cloudways",
    name: "Cloudways",
    network: "Impact",
    status: "not-applied",
    commission: "Per sale",
    matches: /^cloudways$/i,
    partner: "cloudways",
    pageParam: "subId1",
    hubs: ["web-hosting", "vps-hosting"],
  },
  {
    id: "namecheap",
    name: "Namecheap",
    network: "Impact",
    status: "not-applied",
    commission: "Percent of the first order",
    matches: /^namecheap$/i,
    partner: "namecheap",
    pageParam: "subId1",
    hubs: ["domain-registrars", "web-hosting"],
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

type LinkedProgram = AffiliateProgram & { trackingUrl: string; partner: string };

/** Approved program for a labeled place (partner box, "Visit" link): `matches` or `boxMatches`. */
export function findPartnerProgram(entityName: string): LinkedProgram | null {
  const name = entityName.trim();
  return (
    AFFILIATE_PROGRAMS.find(
      (p): p is LinkedProgram =>
        p.status === "active" &&
        !!p.trackingUrl &&
        !!p.partner &&
        !!(p.matches?.test(name) || p.boxMatches?.test(name)),
    ) ?? null
  );
}

/** "/compare/wix-vs-godaddy" becomes "compare-wix-vs-godaddy": letters, digits and hyphens only. */
export function pageLabel(path: string): string {
  return path
    .split(/[?#]/)[0]
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase()
    .slice(0, 100);
}

/**
 * Adds the page's name to a partner link, in the network's own label field, so the
 * network's report shows which page sent the click or sale. Other links, and links
 * already labeled, come back unchanged.
 */
export function withPageLabel(url: string, page: string): string {
  const label = pageLabel(page);
  if (!url || !label) return url;
  const program = AFFILIATE_PROGRAMS.find((p) => p.trackingUrl === url);
  if (!program?.pageParam) return url;
  return `${url}${url.includes("?") ? "&" : "?"}${program.pageParam}=${label}`;
}

/** `rel` for a sponsored link. Drops noreferrer for programs that must see the source. */
export function affiliateRel(partner: string): string {
  const keepReferrer = AFFILIATE_PROGRAMS.some((p) => p.partner === partner && p.sendReferrer);
  return keepReferrer ? "noopener nofollow sponsored" : "noopener noreferrer nofollow sponsored";
}

export interface PartnerLink {
  id: string;
  name: string;
  url: string;
  partner: string;
}

/**
 * Active programs for the brands named on a page, one link per program, in page order,
 * each labeled with that page. Empty when none is approved, so callers can render nothing.
 */
export function partnerLinksForNames(
  names: readonly string[],
  page = "",
  find: (name: string) => { id: string; name: string; trackingUrl: string; partner: string } | null = findPartnerProgram,
): PartnerLink[] {
  const out: PartnerLink[] = [];
  for (const name of names) {
    const program = find(name);
    if (!program || out.some((link) => link.id === program.id)) continue;
    out.push({
      id: program.id,
      name: program.name,
      url: withPageLabel(program.trackingUrl, page),
      partner: program.partner,
    });
  }
  return out;
}

/** Brand names in compare slugs: "squarespace-vs-wix" gives "squarespace" and "wix". */
export function namesInCompareSlugs(slugs: readonly string[]): string[] {
  return slugs.flatMap((slug) => slug.split("-vs-")).map((part) => part.replace(/-/g, " "));
}

/**
 * Blog posts that compare a partner brand, and which one. Listed by hand: a post gets the
 * box only when the reader is choosing between these brands.
 */
export const BLOG_PARTNER_BRANDS: Record<string, readonly string[]> = {
  "best-website-builders-2026-wix-vs-squarespace-vs-wordpress": ["Wix"],
  "best-vpn-services-2026-complete-comparison-guide": ["NordVPN", "Surfshark"],
};
