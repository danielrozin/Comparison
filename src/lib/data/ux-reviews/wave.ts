import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, and read no
 * YouTube title we could confirm. So this uses our own drawing, with a link to
 * Wave's own help page on the account's layout, which shows the real screen.
 */
export const WAVE_UX: UxProfile = {
  slug: "wave",
  name: "Wave",
  feel: "Plain bookkeeping behind one menu: free if you do the typing, paid if you want your bank to do it.",
  media: {
    kind: "drawing",
    drawing: "books-side-menu",
    alt: "Simple drawing of a bookkeeping program with a long menu on the left, a Create new button at its top, and a list of transactions on the right",
    caption: "Our drawing of the layout. The real screen is on Wave's own help page.",
    credit: {
      name: "Wave Help: Overview of your Wave account",
      url: "https://support.waveapps.com/hc/en-us/articles/32453204338324-Overview-of-your-Wave-account",
    },
  },
  notes: {
    setup: {
      text: "Wave is for businesses in the United States and Canada, not US territories. You sign up with an email address, Google or Apple, enter your business details and pick the free Starter plan or Pro. The business currency can't be changed once setup is done.",
      sources: ["create"],
    },
    learning: {
      text: "Everything is in the menu on the left: sales and payments, purchases, accounting, banking, payroll and reports. A Create new button at the top starts an invoice, a bill or a transaction.",
      sources: ["overview"],
    },
    daily: {
      text: "Starter has unlimited invoices, bills and bookkeeping records, but you type transactions in or upload bank statements yourself. Pro, $19 a month, brings them in from your bank, sorts them and sends late payment reminders.",
      sources: ["pricing", "starter", "pro"],
    },
    phone: {
      text: "iPhone and Android, for invoices, payments, transactions and a dashboard. Scanning receipts needs a paid plan. Wave says some features may only be available on the web version.",
      sources: ["overview", "app"],
    },
    accessibility: {
      text: "Wave links to its accessibility policy and plan under the law of Ontario, Canada. The page names no technical standard, and we found no public report on the product.",
      sources: ["accessibility"],
    },
  },
  sources: {
    create: {
      name: "Wave Help: Create a Wave account",
      url: "https://support.waveapps.com/hc/en-us/articles/32449161224852-Create-a-Wave-account",
    },
    overview: {
      name: "Wave Help: Overview of your Wave account",
      url: "https://support.waveapps.com/hc/en-us/articles/32453204338324-Overview-of-your-Wave-account",
    },
    pricing: { name: "Wave: Pricing", url: "https://www.waveapps.com/pricing" },
    starter: {
      name: "Wave Help: FAQ on plans",
      url: "https://support.waveapps.com/hc/en-us/articles/26449863006612-FAQ-Plans-for-legacy-businesses",
    },
    pro: { name: "Wave: Pro plan", url: "https://www.waveapps.com/pro" },
    app: { name: "Wave: Mobile app", url: "https://www.waveapps.com/wave-app" },
    accessibility: { name: "Wave: Accessibility", url: "https://www.waveapps.com/legal/accessibility" },
  },
  checkedOn: "2026-12-30",
};
