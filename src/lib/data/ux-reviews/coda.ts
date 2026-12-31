import type { UxProfile } from "./types";

/**
 * Renamed: "Coda is now Superhuman Docs" (July 8, 2026). It belongs to Superhuman,
 * the company called Grammarly until October 2025. We keep the name Coda because
 * readers still search for it, and the first note gives the new one.
 *
 * We found no page that clears pictures of the product for publication. The maker's
 * own beginner course (coda.io/resources/courses/coda-101) embeds YouTube video
 * 8HDqeSrdHeQ, but YouTube refused our reader, so we could not read its title. So
 * this uses our own drawing, with a link to that course.
 */
export const CODA_UX: UxProfile = {
  slug: "coda",
  name: "Coda",
  feel: "Open-ended: it starts as a page you write on, and tables, buttons and automations turn it into a small app.",
  media: {
    kind: "drawing",
    drawing: "doc-with-page-list",
    alt: "Simple drawing of a document with a list of pages on the left, some text, and a table whose last column holds buttons",
    caption: "Our drawing of the layout. The real screen is in the maker's own beginner course.",
    credit: {
      name: "Superhuman Docs: Docs 101 course",
      url: "https://coda.io/resources/courses/coda-101/welcome-to-coda-01",
    },
  },
  notes: {
    setup: {
      text: "Coda has been called Superhuman Docs since July 8, 2026. Existing docs and links keep working. You start with a blank page, and typing / opens a menu of everything you can add, such as tables, buttons and templates.",
      sources: ["renamed", "whatIs", "slash"],
    },
    learning: {
      text: "Tables are the main idea. Rows are things, such as tasks or people, and columns describe them. A view shows the same table as cards, a calendar, a timeline or a chart, and a change in one view shows in all of them.",
      sources: ["tables"],
    },
    daily: {
      text: "You write and work with tables in the same doc, and automations can update rows or send messages. Shared docs on the free plan stop at 50 objects, such as pages, tables and buttons, and 1,000 table rows. On paid plans, only people who make docs are charged.",
      sources: ["automations", "limits", "billing"],
    },
    phone: {
      text: "iPhone and Android, for viewing, editing, sharing and comments. You can't add or edit formulas or change how a table looks in the app. A doc won't open without a connection, but you can keep editing one that is already open.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "The maker says its goal is to meet WCAG 2.2 AA, which it hasn't claimed to reach. We found no public accessibility report on its product or help pages.",
      sources: ["accessibility"],
    },
  },
  sources: {
    renamed: {
      name: "Superhuman Help: Coda is becoming Superhuman Docs",
      url: "https://help.superhuman.com/hc/en-us/articles/46962825240077-Coda-is-becoming-Superhuman-Docs",
    },
    whatIs: { name: "Superhuman Docs: What is Superhuman Docs?", url: "https://coda.io/resources/guides/what-is-coda" },
    slash: {
      name: "Superhuman Help: The slash command",
      url: "https://help.superhuman.com/hc/en-us/articles/46210104421005-The-slash-command",
    },
    tables: {
      name: "Superhuman Help: Tables in Docs",
      url: "https://help.superhuman.com/hc/en-us/articles/46210185731341-Overview-Tables",
    },
    automations: {
      name: "Superhuman Help: Automations",
      url: "https://help.superhuman.com/hc/en-us/articles/46210368832013-Automations-in-Superhuman-Docs",
    },
    limits: {
      name: "Superhuman Help: Doc limits on the Free plan",
      url: "https://help.superhuman.com/hc/en-us/articles/46210192940429-Doc-limits-on-Free-plan",
    },
    billing: {
      name: "Superhuman Help: Billing and pricing basics",
      url: "https://help.superhuman.com/hc/en-us/articles/46210161369741-Superhuman-Docs-billing-and-pricing-basics",
    },
    mobile: {
      name: "Superhuman Help: The mobile app",
      url: "https://help.superhuman.com/hc/en-us/articles/46210352203021-Use-the-Superhuman-Docs-mobile-app",
    },
    accessibility: { name: "Coda: Accessibility", url: "https://coda.io/product/accessibility" },
  },
  checkedOn: "2026-12-30",
};
