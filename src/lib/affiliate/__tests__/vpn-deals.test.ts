import { describe, it, expect } from "vitest";
import { vpnDealPricesCurrent, vpnDealsForEntities, withSubId } from "@/lib/affiliate/vpn-deals";
import { TRACKED_PROGRAMS } from "@/lib/affiliate/programs";

describe("vpnDealsForEntities", () => {
  it("returns both brands in page order on NordVPN vs Surfshark", () => {
    const deals = vpnDealsForEntities(["Surfshark", "NordVPN"], "nordvpn-vs-surfshark");
    expect(deals.map((d) => d.brand)).toEqual(["Surfshark", "NordVPN"]);
    expect(deals[0].trackingUrl).toBe(
      "https://get.surfshark.net/aff_c?offer_id=2065&aff_id=42966&aff_sub=nordvpn-vs-surfshark",
    );
    expect(deals[1].trackingUrl).toBe(
      "https://go.nordvpn.net/aff_c?offer_id=15&aff_id=136527&url_id=902&aff_sub=nordvpn-vs-surfshark",
    );
  });

  it("returns only the brand on the page", () => {
    expect(vpnDealsForEntities(["Mullvad VPN", "NordVPN"], "mullvad-vs-nordvpn").map((d) => d.id)).toEqual(["nordvpn"]);
  });

  it("returns nothing on pages without these brands", () => {
    expect(vpnDealsForEntities(["ExpressVPN", "Mullvad"], "expressvpn-vs-mullvad")).toEqual([]);
    expect(vpnDealsForEntities(["Notion", "Obsidian"], "notion-vs-obsidian")).toEqual([]);
  });

  it("strips odd characters from the sub-id", () => {
    expect(withSubId("https://x.test/a?b=1", "a b&c")).toBe("https://x.test/a?b=1&aff_sub=abc");
  });
});

describe("vpnDealPricesCurrent", () => {
  it("shows prices through Jan 5, 2027 and hides them after", () => {
    expect(vpnDealPricesCurrent(new Date("2026-12-18T12:00:00Z"))).toBe(true);
    expect(vpnDealPricesCurrent(new Date("2027-01-05T23:00:00Z"))).toBe(true);
    expect(vpnDealPricesCurrent(new Date("2027-01-06T00:00:01Z"))).toBe(false);
  });
});

describe("registry", () => {
  it("keeps VPN programs out of the sitewide entity buttons", () => {
    expect(TRACKED_PROGRAMS.some((p) => p.id === "nordvpn" || p.id === "surfshark")).toBe(false);
  });
});
