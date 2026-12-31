import type { UxProfile } from "./types";

/**
 * We found no page where Klaviyo clears pictures of its product for publication, and no
 * video that we could confirm shows the screen described here. So this uses our own
 * drawing, with a link to Klaviyo's guide to its home page.
 */
export const KLAVIYO_UX: UxProfile = {
  slug: "klaviyo",
  name: "Klaviyo",
  feel: "A control room for a store's messages: it opens on what you sold and which messages helped.",
  media: {
    kind: "drawing",
    drawing: "marketing-home",
    alt: "Simple drawing of a home page with a sales summary on top, split by channel, and two tables below it, one for automatic messages and one for recent campaigns",
    caption: "Our drawing of the layout. Klaviyo shows the real screen in its own guide to the home page.",
    credit: {
      name: "Klaviyo Help: Understanding the Klaviyo home dashboard",
      url: "https://help.klaviyo.com/hc/en-us/articles/9974064152347",
    },
  },
  notes: {
    setup: {
      text: "A setup wizard asks about your business, connects your store platform, such as Shopify, and takes your address and sender name. You can skip the store and connect it later. The last step is adding tracking to your website.",
      sources: ["wizard"],
    },
    learning: {
      text: "Learn lists, segments and flows. A list grows as people sign up. A segment is a group set by conditions, and people move in and out of it by themselves. A flow sends messages automatically, such as a welcome series.",
      sources: ["segments", "start"],
    },
    daily: {
      text: "The home page shows total sales, the part credited to your messages, your best flows and your recent campaigns. The free plan stops at 250 active profiles and 500 emails a month, and its email support ends after 60 days.",
      sources: ["home", "free"],
    },
    phone: {
      text: "The app for iPhone and Android is built around Composer, Klaviyo's AI assistant. You ask how a campaign did or have one drafted, and approve it before it goes out. Requests use your account's Composer credits.",
      sources: ["phone"],
    },
    accessibility: {
      text: "We found no public accessibility report for Klaviyo itself. For the sign-up forms you make with it, an assistant points out problems under WCAG 2.0 AA, but you have to fix them yourself.",
      sources: ["forms"],
    },
  },
  sources: {
    wizard: {
      name: "Klaviyo Help: How to use the setup wizard",
      url: "https://help.klaviyo.com/hc/en-us/articles/115000255731",
    },
    segments: {
      name: "Klaviyo Help: Getting started with segments",
      url: "https://help.klaviyo.com/hc/en-us/articles/115005237908",
    },
    start: { name: "Klaviyo: Getting started", url: "https://www.klaviyo.com/customer-resources/getting-started" },
    home: {
      name: "Klaviyo Help: Understanding the Klaviyo home dashboard",
      url: "https://help.klaviyo.com/hc/en-us/articles/9974064152347",
    },
    free: {
      name: "Klaviyo Help: How free and paid plans differ",
      url: "https://help.klaviyo.com/hc/en-us/articles/360050759151",
    },
    phone: { name: "Klaviyo: Mobile app", url: "https://www.klaviyo.com/composer/mobile-app" },
    forms: {
      name: "Klaviyo Help: How to create ADA-friendly sign-up forms",
      url: "https://help.klaviyo.com/hc/en-us/articles/14980194112411",
    },
  },
  checkedOn: "2026-12-30",
};
