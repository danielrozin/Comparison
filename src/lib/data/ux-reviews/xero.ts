import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, and read no
 * YouTube title we could confirm. So this uses our own drawing, with a link to Xero's
 * own page on its homepage.
 *
 * Xero's help center (central.xero.com) gave our reader no text, so the notes rest on
 * its US product pages.
 */
export const XERO_UX: UxProfile = {
  slug: "xero",
  name: "Xero",
  feel: "Bank first: you match what your bank reports to your records, and a homepage you arrange shows the result.",
  media: {
    kind: "drawing",
    drawing: "books-widgets-and-tasks",
    alt: "Simple drawing of a homepage made of movable blocks, with a bank balance, a list of tasks to do and a bar chart of money in and out",
    caption: "Our drawing of the layout. Xero describes the real homepage on its own page.",
    credit: { name: "Xero: The new homepage", url: "https://www.xero.com/us/campaign/new-homepage-navigation/" },
  },
  notes: {
    setup: {
      text: "The first job is to add your bank account, after which transactions arrive by themselves. You find your bank in a list and give permission. Every US plan includes free help with setup from an expert.",
      sources: ["bank", "pricing"],
    },
    learning: {
      text: "The idea to grasp is reconciling: matching each transaction from your bank to the invoice, bill or expense it belongs to. Xero suggests the match, and you approve or change it.",
      sources: ["bank"],
    },
    daily: {
      text: "You arrange the homepage yourself by dragging blocks, such as net profit and recent payments. A task list there flags jobs like reconciling and overdue invoices. Early, the cheapest plan, stops at 20 invoices and five bills.",
      sources: ["homepage", "pricing"],
    },
    phone: {
      text: "iPhone and Android, for invoices, quotes, bills and matching bank transactions. You can also take a contactless card payment on the phone. Projects and staff expenses have separate apps, Xero Projects and Xero Me.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "Xero says Xero.com substantially conforms to WCAG 2.2 AA, and that it tests with screen readers and with people who have disabilities. It doesn't say whether that covers the accounting software. The statement has no date and links to no public report.",
      sources: ["accessibility"],
    },
  },
  sources: {
    bank: { name: "Xero: Connect your bank", url: "https://www.xero.com/us/accounting-software/connect-your-bank/" },
    pricing: { name: "Xero: US pricing plans", url: "https://www.xero.com/us/pricing-plans/" },
    homepage: { name: "Xero: The new homepage", url: "https://www.xero.com/us/campaign/new-homepage-navigation/" },
    mobile: { name: "Xero: Accounting app", url: "https://www.xero.com/us/accounting-software/xero-accounting-mobile-app/" },
    accessibility: { name: "Xero: Digital accessibility statement", url: "https://www.xero.com/us/accessibility/" },
  },
  checkedOn: "2026-12-26",
};
