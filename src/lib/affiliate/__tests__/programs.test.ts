import { describe, expect, it } from "vitest";
import {
  AFFILIATE_PROGRAMS,
  affiliateRel,
  BLOG_PARTNER_BRANDS,
  findPartnerProgram,
  findTrackedProgram,
  namesInCompareSlugs,
  pageLabel,
  partnerLinksForNames,
  TRACKED_PARTNERS,
  TRACKED_PROGRAMS,
  withPageLabel,
} from "@/lib/affiliate/programs";
import { applyAffiliateCompareRule } from "@/lib/affiliate/buyable-compare";
import type { ComparisonEntityData } from "@/types";

describe("affiliate program registry", () => {
  it("has unique ids and https tracking links", () => {
    const ids = AFFILIATE_PROGRAMS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of AFFILIATE_PROGRAMS) if (p.trackingUrl) expect(p.trackingUrl).toMatch(/^https:\/\//);
  });

  it("matches tracked brands by entity name only", () => {
    expect(findTrackedProgram("Wix")?.id).toBe("wix");
    expect(findTrackedProgram("Wix.com")?.id).toBe("wix");
    expect(findTrackedProgram("InVideo AI")?.id).toBe("invideo");
    expect(findTrackedProgram("Wixel")).toBeNull();
    expect(findTrackedProgram("WordPress")).toBeNull();
  });

  it("keeps tracked links on non-shop compares and drops untracked ones", () => {
    const entities = [
      { name: "Wix", affiliateLinks: [{ url: "https://wix.pxf.io/x", partner: "impact", label: "Get Wix" }] },
      { name: "WordPress", affiliateLinks: [{ url: "https://wordpress.org", partner: "brand", label: "Get WordPress" }] },
    ] as unknown as ComparisonEntityData[];
    const out = applyAffiliateCompareRule(entities, { buyable: false, reason: "category-not-buyable" });
    expect(out[0].affiliateLinks).toHaveLength(1);
    expect(TRACKED_PARTNERS.has(out[0].affiliateLinks![0].partner)).toBe(true);
    expect(out[1].affiliateLinks).toHaveLength(0);
  });
});

describe("programs waiting for approval", () => {
  const waiting = AFFILIATE_PROGRAMS.filter((p) => p.status === "pending" || p.status === "not-applied");

  it("holds no link and renders nowhere until it is approved", () => {
    expect(waiting.map((p) => p.id)).toEqual(expect.arrayContaining(["proton", "zoho", "fastmail", "google-workspace"]));
    for (const p of waiting) {
      expect(p.trackingUrl, p.id).toBeUndefined();
      expect(TRACKED_PROGRAMS.some((t) => t.id === p.id), p.id).toBe(false);
      expect(findTrackedProgram(p.name), p.id).toBeNull();
      expect(p.matches?.test(p.name), p.id).toBe(true);
      expect(p.partner, p.id).toBeTruthy();
      expect(p.hubs?.length, p.id).toBeGreaterThan(0);
    }
  });

  it("matches every Hostinger product name used on the site, and no other host", () => {
    const { matches } = AFFILIATE_PROGRAMS.find((p) => p.id === "hostinger")!;
    for (const name of ["Hostinger", "Hostinger VPS", "Hostinger AI Builder", "Hostinger Email", "Hostinger Reach", "Hostinger n8n hosting", "Hostinger Domains"]) {
      expect(matches!.test(name), name).toBe(true);
    }
    for (const name of ["Bluehost", "HostGator", "Hostinger vs Bluehost", "Hetzner"]) expect(matches!.test(name), name).toBe(false);
  });

  it("switches a brand on from the registry alone", () => {
    const approved = AFFILIATE_PROGRAMS.map((p) =>
      p.id === "hostinger" ? { ...p, status: "active" as const, trackingUrl: "https://example.com/approved" } : p,
    );
    const find = (name: string) => {
      const p = approved.find((x) => x.status === "active" && x.trackingUrl && x.matches?.test(name.trim()));
      return p ? { id: p.id, name: p.name, trackingUrl: p.trackingUrl!, partner: p.partner! } : null;
    };
    expect(partnerLinksForNames(["Bluehost", "Hostinger", "Hostinger VPS"], "", find)).toEqual([
      { id: "hostinger", name: "Hostinger", url: "https://example.com/approved", partner: "hostinger" },
    ]);
  });

  it("lists only approved brands on hubs and guides", () => {
    expect(partnerLinksForNames(["Hostinger", "Proton Mail"].filter((n) => !findTrackedProgram(n)))).toEqual([]);
    expect(partnerLinksForNames(["Squarespace", "Wix", "Wix"]).map((l) => l.id)).toEqual(["wix"]);
  });

  it("keeps the referrer only for programs that require it", () => {
    expect(affiliateRel("hostinger")).toBe("noopener nofollow sponsored");
    expect(affiliateRel("amazon")).toContain("noreferrer");
    expect(affiliateRel("impact")).toContain("noreferrer");
  });
});

describe("one labeled link per page", () => {
  const wix = AFFILIATE_PROGRAMS.find((p) => p.id === "wix")!.trackingUrl!;
  const nord = AFFILIATE_PROGRAMS.find((p) => p.id === "nordvpn")!.trackingUrl!;

  it("names the page in the network's own field and changes nothing else in the link", () => {
    const wixLink = new URL(withPageLabel(wix, "/compare/wordpress-vs-wix"));
    expect(wixLink.searchParams.get("subId1")).toBe("compare-wordpress-vs-wix");
    wixLink.searchParams.delete("subId1");
    expect(wixLink.href).toBe(wix);
    expect(withPageLabel(nord, "hub-vpn")).toBe(`${nord}&aff_sub=hub-vpn`);
  });

  it("leaves other links, and links already labeled, alone", () => {
    for (const url of ["https://wordpress.org", "https://www.amazon.com/s?k=x&tag=y", `${nord}&aff_sub=mullvad-vs-nordvpn`, ""]) {
      expect(withPageLabel(url, "/compare/x")).toBe(url);
    }
    expect(withPageLabel(wix, "")).toBe(wix);
  });

  it("puts nothing from the address but the page itself in a label", () => {
    expect(pageLabel("/compare/wix-vs-godaddy?email=a@b.co#top")).toBe("compare-wix-vs-godaddy");
    expect(pageLabel("/")).toBe("");
  });

  it("offers NordVPN and Surfshark in labeled places only, never on the compare buttons", () => {
    expect(findPartnerProgram("NordVPN")?.id).toBe("nordvpn");
    expect(findPartnerProgram("Surfshark")?.id).toBe("surfshark");
    expect(findTrackedProgram("NordVPN")).toBeNull();
    expect(findTrackedProgram("Surfshark")).toBeNull();
    expect(partnerLinksForNames(["Mullvad", "NordVPN", "Surfshark", "NordVPN"], "hub-vpn").map((l) => l.id)).toEqual(["nordvpn", "surfshark"]);
  });

  it("finds brands in compare slugs", () => {
    expect(namesInCompareSlugs(["squarespace-vs-wix", "wix-vs-squarespace-vs-wordpress"])).toContain("wix");
  });

  it("lists only brands with an approved program for blog posts", () => {
    for (const [slug, brands] of Object.entries(BLOG_PARTNER_BRANDS)) {
      expect(partnerLinksForNames(brands, `blog-${slug}`), slug).toHaveLength(brands.length);
    }
  });
});
