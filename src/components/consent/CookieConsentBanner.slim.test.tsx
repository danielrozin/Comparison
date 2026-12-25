/**
 * Dec 2026 — on tablets and desktops the cookie notice is one slim row at the
 * bottom edge, not a 170px card over the comparison cards.
 */
import { render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/analytics", () => ({
  trackEvent: vi.fn(),
}));

import { CookieConsentBanner } from "./CookieConsentBanner";

describe("CookieConsentBanner slim desktop bar", () => {
  beforeEach(() => {
    document.cookie = "cookie_consent=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders one row with the three choices and no floating card", async () => {
    render(<CookieConsentBanner />);

    const bar = await waitFor(() => {
      const el = document.querySelector('[data-cookie-bar="slim"]');
      expect(el).toBeTruthy();
      return el as HTMLElement;
    });

    expect(bar.className).toContain("hidden md:block");
    expect(bar.className).not.toContain("rounded-xl");
    expect(document.querySelector(".max-w-3xl")).toBeNull();

    const actions = bar.querySelector('[data-cookie-actions="slim"]') as HTMLElement;
    const labels = [...actions.querySelectorAll("button")].map((b) => b.textContent);
    expect(labels).toEqual(["Accept All", "Reject All", "Settings"]);
    expect(bar.textContent).toContain("Cookie Policy");
  });
});
