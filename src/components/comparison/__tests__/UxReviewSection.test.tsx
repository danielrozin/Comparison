import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";

const trackUxDemoPlay = vi.fn();
vi.mock("@/lib/utils/analytics", () => ({
  trackUxDemoPlay: (...args: unknown[]) => trackUxDemoPlay(...args),
}));

import { UxReviewSection } from "../UxReviewSection";
import { getUxReview, UX_PROFILES } from "@/lib/data/ux-reviews";
import type { UxReview } from "@/lib/data/ux-reviews/types";

// The page gets this through getStaticProps, so test it after the same JSON trip.
const review = JSON.parse(JSON.stringify(getUxReview("jira-vs-monday", ["jira", "monday-com"]))) as UxReview;
const show = () => render(<UxReviewSection review={review} slug="jira-vs-monday" />);

describe("UxReviewSection", () => {
  beforeEach(() => trackUxDemoPlay.mockReset());

  it("shows both products, their notes, the basis and the date", () => {
    show();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("User experience: Jira vs Monday.com");
    const table = screen.getByRole("table");
    for (const p of review.products) {
      expect(within(table).getByRole("columnheader", { name: p.name })).toBeInTheDocument();
      expect(within(table).getByText(new RegExp(p.notes.setup.text.slice(0, 30)))).toBeInTheDocument();
    }
    expect(screen.getByText(/haven't tested either product/)).toBeInTheDocument();
    expect(screen.getByText("December 28, 2026")).toHaveAttribute("datetime", "2026-12-28");
  });

  it("numbers each source once and links the table to the same address", () => {
    const { container } = show();
    const listed = [...container.querySelectorAll("ol a")].map((a) => a.getAttribute("href"));
    expect(new Set(listed).size).toBe(listed.length);
    const cited = [...screen.getByRole("table").querySelectorAll("a")];
    expect(cited.length).toBeGreaterThan(0);
    for (const a of cited) {
      const n = Number(a.textContent?.match(/^\[(\d+)\]/)?.[1]);
      expect(listed[n - 1]).toBe(a.getAttribute("href"));
    }
    // The review site is named in the text above, so it closes the list.
    expect(listed.at(-1)).toBe(review.reviewers!.source.url);
    expect(new Set(cited.map((a) => a.getAttribute("href"))).size).toBe(listed.length - 1);
  });

  it("lists a page once when it stands under two names", () => {
    const [first, second] = review.products;
    const [id] = Object.keys(first.sources);
    const [otherId] = second.notes.setup.sources;
    const twin = { ...second, sources: { ...second.sources, [otherId]: { ...first.sources[id], name: "The same page, other name" } } };
    const { container } = render(<UxReviewSection review={{ ...review, products: [first, twin] }} slug="test" />);
    const listed = [...container.querySelectorAll("ol a")].map((a) => a.getAttribute("href"));
    expect(new Set(listed).size).toBe(listed.length);
  });

  it("opens the video player only after a press, moves to it, and counts it once", () => {
    const { container } = show();
    expect(container.querySelector("iframe")).toBeNull();
    const play = screen.getByRole("button", { name: /Play video/ });
    fireEvent.click(play);
    expect(container.querySelector("iframe")?.getAttribute("src")).toContain("youtube-nocookie.com/embed/vCNafmr4Brk");
    expect(document.activeElement).toBe(container.querySelector("iframe")?.parentElement);
    fireEvent.click(play);
    expect(trackUxDemoPlay).toHaveBeenCalledTimes(1);
    expect(trackUxDemoPlay).toHaveBeenCalledWith("jira-vs-monday", "jira");
  });

  it("gives each product its own drawing, described for screen readers, and its own video", () => {
    const drawn = UX_PROFILES.filter((p) => p.media.kind === "drawing-video");
    expect(drawn.length).toBeGreaterThan(1);
    for (const p of drawn) {
      const { container, unmount } = render(<UxReviewSection review={{ ...review, products: [p, review.products[1]] }} slug="test" />);
      const drawing = screen.getByRole("img", { name: p.media.alt });
      expect(drawing.querySelectorAll("rect").length).toBeGreaterThan(5);
      fireEvent.click(screen.getByRole("button", { name: /Play video/ }));
      const media = p.media as Extract<typeof p.media, { kind: "drawing-video" }>;
      expect(container.querySelector("iframe")?.getAttribute("src")).toContain(`/embed/${media.youtubeId}`);
      expect(media.credit.url).toContain(media.youtubeId);
      unmount();
    }
  });

  it("links a product to its review only when it has one", () => {
    show();
    expect(screen.getByRole("link", { name: "Monday.com review" })).toHaveAttribute("href", "/reviews/monday-com");
    expect(screen.queryByRole("link", { name: "Jira review" })).toBeNull();
  });

  it("says so when the picture doesn't load", () => {
    show();
    fireEvent.error(screen.getByRole("img", { name: /Monday\.com board/ }));
    expect(screen.getByText(/Picture not available/)).toBeInTheDocument();
  });
});
