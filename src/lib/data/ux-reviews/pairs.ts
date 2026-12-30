import type { UxPair } from "./types";

/**
 * Comparisons that show the user experience section, by comparison slug.
 *
 * Review sites: describe the result in words and link to it. G2's terms don't
 * allow its scores to be republished without written permission.
 */
export const UX_PAIRS: Readonly<Record<string, UxPair>> = {
  "jira-vs-monday": {
    summary:
      "Going by their own guides, Monday.com looks quicker to pick up: a board is rows and columns, whatever the work is. Jira asks you to learn its terms first, and gives a software team more structure in return.",
    reviewers: {
      text: "Reviewers on G2 also rate Monday.com higher than Jira for ease of use, setup and administration (November 2026).",
      source: { name: "G2: Jira vs monday", url: "https://www.g2.com/compare/jira-vs-monday-com" },
    },
  },
};
