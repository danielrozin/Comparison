import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, and read no
 * YouTube title we could confirm. So this uses our own drawing, with a link to
 * FreshBooks' own help page on the dashboard, which shows the real screen.
 */
export const FRESHBOOKS_UX: UxProfile = {
  slug: "freshbooks",
  name: "FreshBooks",
  feel: "Invoice first: what clients owe you and the hours you haven't billed are on the opening page.",
  media: {
    kind: "drawing",
    drawing: "invoice-dashboard",
    alt: "Simple drawing of a bookkeeping program with a menu on the left, a bar for unpaid invoices across the top, and blocks for profit and unbilled hours below",
    caption: "Our drawing of the layout. The real screen is on FreshBooks' own help page.",
    credit: {
      name: "FreshBooks Help: How do I use my dashboard?",
      url: "https://support.freshbooks.com/hc/en-us/articles/115015407988-How-do-I-use-my-dashboard",
    },
  },
  notes: {
    setup: {
      text: "You can start with a 30-day trial that asks for no card. Once your account is verified, FreshBooks asks a few questions about your business. You can start fresh, or bring in records from other software as a CSV file.",
      sources: ["pricing", "start"],
    },
    learning: {
      text: "A menu on the left leads to invoices, expenses and time tracking, with settings at the bottom. The Dashboard shows unpaid invoices, profit and loss, spending and hours you haven't billed. You can hide or reorder those blocks.",
      sources: ["start", "dashboard"],
    },
    daily: {
      text: "Time tracking is on every plan. Lite, the cheapest, stops at five clients you can bill, archived ones included, and leaves out bank reconciliation and access for an accountant. Both start on Plus.",
      sources: ["pricing"],
    },
    phone: {
      text: "iPhone, iPad and Android, for sending invoices, photographing receipts, tracking time and logging trips as you drive. FreshBooks says some features, such as reports, are only available on a computer.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "FreshBooks' accessibility plan sets WCAG 2.0 AA as the goal for its websites, and doesn't mention the software or the phone app. We found no public report on the product.",
      sources: ["accessibility"],
    },
  },
  sources: {
    pricing: { name: "FreshBooks: Pricing", url: "https://www.freshbooks.com/pricing" },
    start: {
      name: "FreshBooks Help: How do I get started?",
      url: "https://support.freshbooks.com/hc/en-us/articles/115011801007-How-do-I-get-started-in-FreshBooks",
    },
    dashboard: {
      name: "FreshBooks Help: How do I use my dashboard?",
      url: "https://support.freshbooks.com/hc/en-us/articles/115015407988-How-do-I-use-my-dashboard",
    },
    mobile: { name: "FreshBooks: Mobile app", url: "https://www.freshbooks.com/mobile-apps" },
    accessibility: { name: "FreshBooks: Multi-year accessibility plan", url: "https://www.freshbooks.com/accessibility/plan" },
  },
  checkedOn: "2026-12-31",
};
