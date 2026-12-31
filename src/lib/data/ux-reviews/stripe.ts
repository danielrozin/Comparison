import type { UxProfile } from "./types";

/**
 * We found no page where Stripe clears pictures of its Dashboard for publication, and we
 * could not confirm a video as Stripe's own. So this uses our own drawing, with a link to
 * Stripe's own guide to the Dashboard.
 */
export const STRIPE_UX: UxProfile = {
  slug: "stripe",
  name: "Stripe",
  feel: "An office for money rather than a till: charts, payments and customers in a sidebar, and tools to add payments to your own site.",
  media: {
    kind: "drawing",
    drawing: "payments-dashboard",
    alt: "Simple drawing of a web page with a sidebar of sections on the left and a home page of charts about payments on the right",
    caption: "Our drawing of the layout. Stripe explains the real screen in its own guide.",
    credit: { name: "Stripe Docs: Web Dashboard", url: "https://docs.stripe.com/dashboard/basics" },
  },
  notes: {
    setup: {
      text: "You create an account and can try everything in a sandbox, a test area where no real money moves. To take real payments, you verify your business with details about it, what you sell and your role.",
      sources: ["setUp"],
    },
    learning: {
      text: "The sidebar starts with five things: Home, balances, transactions, customers and a product catalog. A payment link lets you sell without a website. A separate area, Workbench, holds the logs and errors that a developer needs when Stripe is built into your own site or app.",
      sources: ["dashboard"],
    },
    daily: {
      text: "Home shows charts you choose and warnings, such as an open dispute. Below the main sections, Stripe keeps the pages you pinned or opened last. There is no monthly fee for ordinary payments, but extras such as subscriptions and invoices have their own charges.",
      sources: ["dashboard", "pricing"],
    },
    phone: {
      text: "iPhone and Android, to follow payments and payouts, send invoices, and take a contactless card on the phone itself. Creating payment links and subscriptions works in the iPhone app but not in the Android one.",
      sources: ["dashboard", "inPerson"],
    },
    accessibility: {
      text: "Pressing the question mark key in the Dashboard lists its keyboard shortcuts. We found no public accessibility report for the Dashboard in Stripe's documentation or on its support site.",
      sources: ["dashboard"],
    },
  },
  sources: {
    setUp: { name: "Stripe Docs: Set up your account", url: "https://docs.stripe.com/get-started/account/set-up" },
    dashboard: { name: "Stripe Docs: Web Dashboard", url: "https://docs.stripe.com/dashboard/basics" },
    inPerson: {
      name: "Stripe Docs: Accept in-person payments without writing code",
      url: "https://docs.stripe.com/no-code/in-person",
    },
    pricing: { name: "Stripe: Pricing (United States)", url: "https://stripe.com/pricing" },
  },
  checkedOn: "2026-12-30",
};
