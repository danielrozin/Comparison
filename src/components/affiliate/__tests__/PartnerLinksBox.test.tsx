import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, within } from "@testing-library/react";

const trackAffiliateClick = vi.hoisted(() => vi.fn());
vi.mock("@/lib/utils/analytics", () => ({ trackAffiliateClick }));

import { PartnerLinksBox } from "../PartnerLinksBox";

describe("PartnerLinksBox", () => {
  it("renders nothing without an approved program", () => {
    const { container } = render(<PartnerLinksBox links={[]} page="hub-web-hosting" />);
    expect(container.innerHTML).toBe("");
  });

  it("labels links as sponsored, discloses the commission and tracks the click", () => {
    const { container } = render(
      <PartnerLinksBox
        links={[{ id: "hostinger", name: "Hostinger", url: "https://example.com/approved", partner: "hostinger" }]}
        page="hub-web-hosting"
      />,
    );
    const link = within(container).getByRole("link", { name: "See Hostinger plans" });
    expect(link).toHaveAttribute("href", "https://example.com/approved");
    expect(link).toHaveAttribute("rel", "noopener nofollow sponsored");
    expect(container).toHaveTextContent("Sponsored · affiliate links");
    expect(container).toHaveTextContent("we earn a commission if you buy");
    fireEvent.click(link);
    expect(trackAffiliateClick).toHaveBeenCalledWith(
      "Hostinger",
      "partner_links_box",
      "hub-web-hosting",
      expect.objectContaining({ partner: "hostinger", cta_type: "affiliate" }),
    );
  });
});
