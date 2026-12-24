/**
 * Dec 2026: the verdict's X and LinkedIn links were built from
 * window.location, which is empty while the page renders on the server, so
 * the HTML shipped "&url=" with no address. They now take the page address
 * as a prop.
 */
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { VerdictShareButton } from "../VerdictShareButton";
import { VerdictShareStrip } from "../VerdictShareStrip";

const PAGE = "https://www.aversusb.net/compare/nordvpn-vs-surfshark";
const ENCODED = encodeURIComponent(PAGE);

function shareHrefs(container: HTMLElement): string[] {
  return [...container.querySelectorAll("a")]
    .map((a) => a.getAttribute("href") || "")
    .filter((h) => h.includes("x.com/intent") || h.includes("linkedin.com/sharing"));
}

describe("verdict share links carry the page address", () => {
  it.each([
    ["header button", VerdictShareButton],
    ["bottom strip", VerdictShareStrip],
  ])("%s links to the given page", (_name, Component) => {
    const { container } = render(
      <Component title="Surfshark vs NordVPN" winnerName="Surfshark" url={PAGE} />,
    );
    const hrefs = shareHrefs(container);
    expect(hrefs).toHaveLength(2);
    for (const href of hrefs) {
      expect(href).toContain(`url=${ENCODED}`);
      expect(href).not.toMatch(/url=($|&)/);
    }
  });
});
