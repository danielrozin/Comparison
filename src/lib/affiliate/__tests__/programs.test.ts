import { describe, expect, it } from "vitest";
import {
  AFFILIATE_PROGRAMS,
  affiliateRel,
  findTrackedProgram,
  partnerLinksForNames,
  TRACKED_PARTNERS,
  TRACKED_PROGRAMS,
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
    expect(partnerLinksForNames(["Bluehost", "Hostinger", "Hostinger VPS"], find)).toEqual([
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
