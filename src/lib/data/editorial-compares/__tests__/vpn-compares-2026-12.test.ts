import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { BEST_CONFIG } from "@/lib/data/best-entries";
import { COMPARE_CONTENT_OVERRIDES } from "@/lib/data/compare-content-overrides";
import { vpnDealsForEntities } from "@/lib/affiliate/vpn-deals";

/** VPN pages, batch of 21 December 2026: two new Surfshark compares, a rebuilt Surfshark vs NordVPN, the streaming guide. */
const UPDATED = "2026-12-31T00:00:00Z";

describe("VPN compares (Dec 2026)", () => {
  it("Surfshark vs NordVPN", () => {
    const page = expectRoo224Page("nordvpn-vs-surfshark", {
      category: "software",
      updatedAt: UPDATED,
      related: ["protonvpn-vs-surfshark", "expressvpn-vs-surfshark", "mullvad-vs-nordvpn"],
      sourceHosts: /^https:\/\/(surfshark\.com|nordvpn\.com)\//,
      facts: ["$2.09", "$2.99", "$56.43", "$80.73", "$139.08", "6,700+", "4,500+", "Unlimited", "7-day", "30-day"],
    });
    expect(readerText(page)).not.toMatch(/3,200\+|6,500\+|\$3\.99\/month|650 Mbps/);
    expect(vpnDealsForEntities(page.entities.map((e) => e.name), page.slug).map((d) => d.id)).toEqual(["surfshark", "nordvpn"]);
  });

  it("Surfshark vs Proton VPN", () => {
    const page = expectRoo224Page("protonvpn-vs-surfshark", {
      category: "software",
      updatedAt: UPDATED,
      related: ["nordvpn-vs-surfshark", "expressvpn-vs-surfshark"],
      sourceHosts: /^https:\/\/(surfshark\.com|protonvpn\.com)\//,
      facts: ["$2.09", "$3.49", "$56.43", "$83.76", "20,000+", "149 countries", "Unlimited", "30-day"],
    });
    expect(vpnDealsForEntities(page.entities.map((e) => e.name), page.slug).map((d) => d.id)).toEqual(["surfshark"]);
  });

  it("Surfshark vs ExpressVPN", () => {
    const page = expectRoo224Page("expressvpn-vs-surfshark", {
      category: "software",
      updatedAt: UPDATED,
      related: ["nordvpn-vs-surfshark", "protonvpn-vs-surfshark"],
      sourceHosts: /^https:\/\/((support\.)?surfshark\.com|www\.expressvpn\.com)\//,
      facts: ["$2.09", "$2.99", "$83.72", "$99.95", "246", "145 countries", "MediaStreamer", "Unlimited"],
    });
    expect(vpnDealsForEntities(page.entities.map((e) => e.name), page.slug).map((d) => d.id)).toEqual(["surfshark"]);
  });

  it("drops the old fact-fix override now that the page is editorial", () => {
    expect(COMPARE_CONTENT_OVERRIDES["nordvpn-vs-surfshark"]).toBeUndefined();
  });

  it("lists the new pages on the VPN hub", () => {
    const slugs = HUB_CONFIG.vpn.comparisonSlugs;
    expect(slugs).toContain("protonvpn-vs-surfshark");
    expect(slugs).toContain("expressvpn-vs-surfshark");
  });
});

describe("best VPN for streaming guide (Dec 2026)", () => {
  const entry = BEST_CONFIG["vpn-for-streaming"];

  it("is a static page with matching anchors and a disclosure", () => {
    expect(entry).toBeTruthy();
    expect(entry.updatedAt).toBe("2026-12-31");
    expect(entry.listItems.map((item) => item.name)).toEqual(["Surfshark", "NordVPN", "ExpressVPN", "Proton VPN"]);
    for (const item of entry.listItems) expect(entry.bodyMarkdown).toContain(`{#${item.anchor}}`);
    expect(entry.bodyMarkdown).toMatch(/\*\*Disclosure:\*\* we earn a commission/);
    expect(entry.faqs.length).toBeGreaterThanOrEqual(5);
  });

  it("states December 2026 prices and makes no testing claims", () => {
    for (const fact of ["$2.09", "$2.99", "$3.49", "$80.73", "$83.72", "$83.76", "6,700", "20,000"]) {
      expect(entry.bodyMarkdown).toContain(fact);
    }
    expect(entry.bodyMarkdown).not.toMatch(/\bwe tested\b|unblocking rate|speed test/i);
  });
});
