import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, within } from "@testing-library/react";

const trackAffiliateClick = vi.hoisted(() => vi.fn());
vi.mock("@/lib/utils/analytics", () => ({ trackAffiliateClick }));

import { PartnerVisitLink } from "../PartnerVisitLink";

describe("PartnerVisitLink", () => {
  it("marks the link as paid and records the click with its page", () => {
    const { container } = render(
      <PartnerVisitLink name="Wix" url="https://example.com/wix" partner="impact" page="alternatives-squarespace" />,
    );
    const link = within(container).getByRole("link", { name: /Visit Wix/ });
    expect(link).toHaveAttribute("href", "https://example.com/wix");
    expect(link.getAttribute("rel")).toContain("sponsored");
    fireEvent.click(link);
    expect(trackAffiliateClick).toHaveBeenCalledWith(
      "Wix",
      "alternatives_table",
      "alternatives-squarespace",
      expect.objectContaining({ partner: "impact", cta_type: "affiliate" }),
    );
  });
});
