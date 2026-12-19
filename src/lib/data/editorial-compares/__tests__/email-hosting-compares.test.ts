import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText } from "./roo224-page-checks";

/** Email hosting category, 19 December 2026: four new no-winner compares from official sources. */
const UPDATED = "2026-12-19T00:00:00Z";

describe("email hosting compares (Dec 2026)", () => {
  it("Zoho Mail vs Google Workspace", () => {
    const page = expectRoo224Page("zoho-mail-vs-google-workspace", {
      category: "software",
      updatedAt: UPDATED,
      related: ["google-workspace-vs-microsoft-365", "outlook-vs-gmail", "fastmail-vs-proton-mail"],
      sourceHosts: /^https:\/\/(www\.zoho\.com|workspace\.google\.com|knowledge\.workspace\.google\.com)\//,
      facts: ["up to 5 users", "$1.25", "Mail Premium", "$7", "IMAP", "$420"],
    });
    expect(readerText(page)).not.toMatch(/best overall|#1 /i);
  });

  it("Outlook vs Gmail", () => {
    expectRoo224Page("outlook-vs-gmail", {
      category: "software",
      updatedAt: UPDATED,
      related: ["google-workspace-vs-microsoft-365", "proton-mail-vs-gmail", "google-drive-vs-onedrive"],
      sourceHosts: /^https:\/\/(support\.google\.com|support\.microsoft\.com|www\.microsoft\.com)\//,
      facts: ["15 GB", "5 GB", "$19.99", "100 GB", "Google Photos"],
    });
  });

  it("Proton Mail vs Gmail", () => {
    expectRoo224Page("proton-mail-vs-gmail", {
      category: "software",
      updatedAt: UPDATED,
      related: ["fastmail-vs-proton-mail", "outlook-vs-gmail", "signal-vs-whatsapp"],
      sourceHosts: /^https:\/\/(proton\.me|support\.google\.com)\//,
      facts: ["zero-access", "150 messages a day", "$3.99", "$47.88", "Subject lines", "15 GB"],
    });
  });

  it("Fastmail vs Proton Mail", () => {
    expectRoo224Page("fastmail-vs-proton-mail", {
      category: "software",
      updatedAt: UPDATED,
      related: ["proton-mail-vs-gmail", "zoho-mail-vs-google-workspace", "outlook-vs-gmail"],
      sourceHosts: /^https:\/\/(www\.fastmail\.com|proton\.me)\//,
      facts: ["60 GB", "$5", "$3.99", "end-to-end", "EU or USA", "30 days"],
    });
  });
});
