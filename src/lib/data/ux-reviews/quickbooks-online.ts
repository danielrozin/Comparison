import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, and read no
 * YouTube title we could confirm. So this uses our own drawing, with a link to Intuit's
 * own help page on finding your way around, which has a video of the real screen.
 *
 * Intuit's page on screen readers was written in July 2020, before the present layout,
 * so the note gives its date.
 */
export const QUICKBOOKS_ONLINE_UX: UxProfile = {
  slug: "quickbooks-online",
  name: "QuickBooks Online",
  feel: "Broad: a lot of bookkeeping behind menus you can rearrange, and it grows with the plan you pay for.",
  media: {
    kind: "drawing",
    drawing: "books-widgets-and-apps",
    alt: "Simple drawing of a dashboard with a row of shortcut buttons at the top, a list of apps on the left, and several small cards with figures",
    caption: "Our drawing of the layout. The real screen is in the video on Intuit's own help page.",
    credit: {
      name: "QuickBooks Help: Navigate QuickBooks Online",
      url: "https://quickbooks.intuit.com/learn-support/en-us/help-article/product-setup/navigate-quickbooks-online-menus-transactions-set/L5eM9dp7W_US_en_US",
    },
  },
  notes: {
    setup: {
      text: "You can try it for 30 days, or start on a free plan for one person with one connected bank. Intuit calls connecting your bank and card accounts an important first step, because it keeps the books up to date.",
      sources: ["pricing", "navigate"],
    },
    learning: {
      text: "The Dashboard has shortcuts for common jobs, and widgets you add yourself. My apps leads to the areas you work in, and Create opens a new invoice or expense. You can bookmark the pages you use most.",
      sources: ["navigate"],
    },
    daily: {
      text: "What you can do depends on the plan. The free plan stops at two invoices a month, and Simple Start is for one user. Adding tracked hours to invoices starts on Essentials, and inventory and project profits on Plus.",
      sources: ["pricing"],
    },
    phone: {
      text: "iPhone and Android, for invoices, receipt photos, mileage, matching bank transactions and the main reports. Taking payments in person works on iPhone only. Reconciling a bank account and paying bills have to be done on the web.",
      sources: ["mobile", "mobileApp"],
    },
    accessibility: {
      text: "Intuit has tips for using it with the screen readers JAWS and NVDA, including keyboard shortcuts, written in July 2020. They name no accessibility standard, and we found no current public report for QuickBooks Online.",
      sources: ["screenReader"],
    },
  },
  sources: {
    pricing: { name: "QuickBooks: Pricing", url: "https://quickbooks.intuit.com/pricing/" },
    navigate: {
      name: "QuickBooks Help: Navigate QuickBooks Online",
      url: "https://quickbooks.intuit.com/learn-support/en-us/help-article/product-setup/navigate-quickbooks-online-menus-transactions-set/L5eM9dp7W_US_en_US",
    },
    mobile: {
      name: "QuickBooks Help: Mobile app and web compared",
      url: "https://quickbooks.intuit.com/learn-support/en-us/help-article/compare-products/get-done-quickbooks-mobile-app-web/L9YN5gwQw_US_en_US",
    },
    mobileApp: { name: "QuickBooks: Mobile accounting app", url: "https://quickbooks.intuit.com/accounting/mobile/" },
    screenReader: {
      name: "QuickBooks: Using QuickBooks Online with a screen reader",
      url: "https://quickbooks.intuit.com/r/accountant-advice/using-quickbooks-online-with-a-screen-reader/",
    },
  },
  checkedOn: "2026-12-12",
};
