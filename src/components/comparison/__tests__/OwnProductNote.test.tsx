import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const trackEvent = vi.fn();
vi.mock("@/lib/utils/analytics", () => ({ trackEvent: (...args: unknown[]) => trackEvent(...args) }));

import { OwnProductNote } from "../OwnProductNote";

describe("OwnProductNote", () => {
  beforeEach(() => trackEvent.mockClear());

  it("shows the link with its ownership and counts the click", () => {
    render(<OwnProductNote slug="chess-com-vs-lichess" />);
    const link = screen.getByRole("link", { name: /free report on your Chess\.com or Lichess games/ });
    expect(link.getAttribute("href")).toContain("https://rookmentor.com/free-chess-game-analysis?utm_source=aversusb");
    expect(screen.getByText(/RookMentor is ours/)).toBeTruthy();
    fireEvent.click(link);
    expect(trackEvent).toHaveBeenCalledTimes(1);
    expect(trackEvent).toHaveBeenCalledWith("own_product_click", {
      source_page: "chess-com-vs-lichess",
      project: "rookmentor",
      target_page: "https://rookmentor.com/free-chess-game-analysis",
      placement: "after_analysis",
    });
  });

  it("renders nothing on other pages", () => {
    const { container } = render(<OwnProductNote slug="messi-vs-ronaldo" />);
    expect(container.innerHTML).toBe("");
  });
});
