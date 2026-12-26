import { describe, expect, it } from "vitest";
import { IMPLEMENTATION_NOTES } from "../implementation-notes";
import { OWN_PRODUCT_NOTES, getOwnProductNote, ownProductHref } from "../own-product-notes";

const HOSTS = {
  scan2remember: "scan2remember.com",
  cpgsite: "cpgsite.com",
  rookmentor: "rookmentor.com",
} as const;

describe("own product notes", () => {
  const entries = Object.entries(OWN_PRODUCT_NOTES);

  it("stays a short editorial list", () => {
    expect(entries.length).toBeGreaterThan(0);
    expect(entries.length).toBeLessThanOrEqual(12);
  });

  it("deep-links to the named project's own site", () => {
    for (const [, note] of entries) {
      const url = new URL(note.href);
      expect(url.protocol).toBe("https:");
      expect(url.hostname).toBe(HOSTS[note.project]);
      expect(url.pathname.length).toBeGreaterThan(1);
      expect(url.search).toBe("");
    }
  });

  it("states ownership beside the link and describes the target", () => {
    for (const [, note] of entries) {
      expect(note.ownership).toMatch(/\bours?\b/i);
      expect(note.linkText.length).toBeGreaterThan(15);
      expect(note.body.length).toBeGreaterThan(120);
      expect(`${note.heading} ${note.body} ${note.ownership}`).not.toMatch(/[—!]|\bbest\b|#1|unbiased|independent/i);
    }
  });

  it("never doubles up with a Goldenroz note", () => {
    for (const [slug] of entries) expect(IMPLEMENTATION_NOTES[slug]).toBeUndefined();
  });

  it("tags the link with the page that sent the visit", () => {
    const note = getOwnProductNote("chess-com-vs-lichess")!;
    const url = new URL(ownProductHref(note, "chess-com-vs-lichess"));
    expect(url.origin + url.pathname).toBe(note.href);
    expect(url.searchParams.get("utm_source")).toBe("aversusb");
    expect(url.searchParams.get("utm_campaign")).toBe("chess-com-vs-lichess");
  });

  it("returns null elsewhere", () => {
    expect(getOwnProductNote("messi-vs-ronaldo")).toBeNull();
    expect(getOwnProductNote("constructor")).toBeNull();
    expect(getOwnProductNote(undefined)).toBeNull();
  });
});
