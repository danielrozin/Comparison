import type { UxProfile } from "./types";

/**
 * We found no page where Omnisend clears pictures of its product for publication, and no
 * video that we could confirm as its own. So this uses our own drawing, with a link to
 * its guide to the dashboard.
 */
export const OMNISEND_UX: UxProfile = {
  slug: "omnisend",
  name: "Omnisend",
  feel: "Made for a store: connect it first, and the ready-made messages already know your products and orders.",
  media: {
    kind: "drawing",
    drawing: "store-goals-and-live-view",
    alt: "Simple drawing of a dashboard with a checklist of goals on top, one chart for sales and one for new subscribers, and a live list of what visitors are doing",
    caption: "Our drawing of the layout. Omnisend describes the real screen in its own guide.",
    credit: {
      name: "Omnisend Help: Navigate your dashboard",
      url: "https://support.omnisend.com/en/articles/2901036-navigate-your-omnisend-dashboard",
    },
  },
  notes: {
    setup: {
      text: "The first step is connecting your store, such as Shopify, WooCommerce, BigCommerce or Wix, which brings in customers and what they bought. A list of goals then leads you to a sign-up form, a first email and an automation.",
      sources: ["start", "dashboard"],
    },
    learning: {
      text: "Common store messages come ready-made: a welcome series, a reminder about a cart left behind and a follow-up after a purchase. One thing to know early is that people who never signed up for your emails, such as past buyers, also count toward your bill.",
      sources: ["start", "plans"],
    },
    daily: {
      text: "The dashboard shows sales, new subscribers and a live view of who is on your store. The free plan sends 500 emails a month to at most 250 contacts. New customers need the Pro plan for text messages, and you pay for them on top.",
      sources: ["dashboard", "plans"],
    },
    phone: {
      text: "We found no phone app for running Omnisend, either in its help center or on its features page.",
      sources: ["features"],
    },
    accessibility: {
      text: "We found no public accessibility report for Omnisend. The dashboard has a dark mode, which you switch on from the profile icon.",
      sources: ["dashboard"],
    },
  },
  sources: {
    start: {
      name: "Omnisend Help: Get started with Omnisend",
      url: "https://support.omnisend.com/en/articles/8172193-get-started-with-omnisend",
    },
    dashboard: {
      name: "Omnisend Help: Navigate your dashboard",
      url: "https://support.omnisend.com/en/articles/2901036-navigate-your-omnisend-dashboard",
    },
    plans: {
      name: "Omnisend Help: Pricing plans 2026",
      url: "https://support.omnisend.com/en/articles/3533018-omnisend-pricing-plans-2026",
    },
    features: { name: "Omnisend: Features", url: "https://www.omnisend.com/features/" },
  },
  checkedOn: "2026-12-30",
};
