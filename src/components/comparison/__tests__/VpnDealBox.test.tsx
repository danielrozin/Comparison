import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, fireEvent } from "@testing-library/react";

const trackAffiliateClick = vi.fn();
const trackAffiliateCtaViewed = vi.fn();

vi.mock("@/lib/utils/analytics", () => ({
  trackAffiliateClick: (...args: unknown[]) => trackAffiliateClick(...args),
  trackAffiliateCtaViewed: (...args: unknown[]) => trackAffiliateCtaViewed(...args),
  trackEvent: vi.fn(),
}));

import { VpnDealBox } from "../VpnDealBox";

describe("VpnDealBox", () => {
  beforeEach(() => {
    trackAffiliateClick.mockReset();
  });

  it("renders nothing on non-VPN pages", () => {
    const { container } = render(<VpnDealBox entityNames={["ExpressVPN", "Mullvad"]} slug="expressvpn-vs-mullvad" />);
    expect(container.innerHTML).toBe("");
  });

  it("labels the box as sponsored and uses sponsored links", () => {
    const { getByText, getAllByRole } = render(
      <VpnDealBox entityNames={["Surfshark", "NordVPN"]} slug="nordvpn-vs-surfshark" />,
    );
    expect(getByText(/Sponsored · affiliate links/)).toBeTruthy();
    const links = getAllByRole("link").filter((a) => a.textContent?.startsWith("Get the"));
    expect(links.map((a) => a.textContent)).toEqual(["Get the Surfshark deal", "Get the NordVPN deal"]);
    for (const a of links) expect(a.getAttribute("rel")).toContain("sponsored");
  });

  it("tracks the click with page and brand", () => {
    const { getByText } = render(<VpnDealBox entityNames={["Mullvad VPN", "NordVPN"]} slug="mullvad-vs-nordvpn" />);
    fireEvent.click(getByText("Get the NordVPN deal"));
    expect(trackAffiliateClick).toHaveBeenCalledWith(
      "NordVPN",
      "vpn_deal_box",
      "mullvad-vs-nordvpn",
      expect.objectContaining({ brand: "NordVPN", partner: "nordvpn", cta_type: "affiliate" }),
    );
  });
});
