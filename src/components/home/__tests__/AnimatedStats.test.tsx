/**
 * C4 (Dec 2026) — home stats show the real numbers in the first render, so
 * crawlers and slow phones never see "0+ Comparisons" or "0/7".
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CANONICAL_COMPARISON_COUNT_FALLBACK } from "@/lib/db/canonical-comparisons";

import { AnimatedStats } from "../AnimatedStats";

describe("AnimatedStats", () => {
  it("renders the real counts on the first render", () => {
    render(<AnimatedStats totalCount={CANONICAL_COMPARISON_COUNT_FALLBACK} categoryCount={17} />);

    expect(screen.getByText(CANONICAL_COMPARISON_COUNT_FALLBACK.toLocaleString("en-US"))).toBeInTheDocument();
    expect(screen.getByText("17")).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("drops the 24/7 card and never shows a zero", () => {
    const { container } = render(
      <AnimatedStats totalCount={CANONICAL_COMPARISON_COUNT_FALLBACK} categoryCount={17} />,
    );

    expect(container.textContent).not.toContain("24/7");
    expect(container.textContent).not.toContain("Available");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(container.textContent).not.toMatch(/(^|\D)0(\D|$)/);
  });
});
