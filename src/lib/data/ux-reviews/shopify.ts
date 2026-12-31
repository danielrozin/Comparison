import type { UxProfile } from "./types";

/**
 * Shopify's brand page (shopify.com/brand-assets, copy of 22 December 2026) covers
 * its logos and asks for written authorization. It clears no product screens. So
 * this uses our own drawing plus Shopify's own video.
 * The video is the one in Shopify's own tutorial (shopify.com/blog/shopify-tutorial), from its
 * channel Learn With Shopify.
 */
export const SHOPIFY_UX: UxProfile = {
  slug: "shopify",
  name: "Shopify",
  feel: "Shop first: products, orders and customers come before the website, which is one of the places you sell.",
  media: {
    kind: "drawing-video",
    drawing: "store-admin",
    youtubeId: "roM3wlSqk1c",
    videoTitle: "The OFFICIAL Shopify Tutorial For Beginners",
    alt: "Simple drawing of a shop's back office with a menu on the left listing orders, products and customers, and a home page with sales figures and a list of reminders",
    caption:
      "Our drawing of the layout. Press play for the real screen in Shopify's own video from March 2025. Some buttons may look different now.",
    credit: { name: "Video: Learn With Shopify on YouTube", url: "https://www.youtube.com/watch?v=roM3wlSqk1c" },
  },
  notes: {
    setup: {
      text: "Shopify's guide starts with adding a product, choosing a theme and connecting a domain. Its checklist then covers shipping, taxes, payments and a test order before you open. There is no server to set up.",
      sources: ["gettingStarted", "checklist", "pricing"],
    },
    learning: {
      text: "The sidebar holds the shop: orders, products, customers, marketing, discounts and reports. Your website is called Online Store. It is one sales channel, the only one there at first, and you can add others. Extra functions come from apps.",
      sources: ["admin"],
    },
    daily: {
      text: "The home page shows sales and visits, with reminders such as payments you still have to collect. A search bar finds pages and records. You can try it free for 3 days, then for $1 a month for 3 months, and after that you pay the regular price.",
      sources: ["admin", "pricing"],
    },
    phone: {
      text: "iPhone, iPad and Android, plus Apple Watch for checking your figures. You can take care of orders and payments and change your theme, pages and menus. Shopify says some features might not be available in the app, but its app guides don't say which.",
      sources: ["app", "appOnlineStore", "admin"],
    },
    accessibility: {
      text: "Shopify's report on the admin, the part you work in, is from September 2024. It covers part of the admin and finds gaps under WCAG 2.1, such as focus outlines that are hard to see and dragging that needs a mouse. Checkout, one theme and the phone app have their own reports.",
      sources: ["adminReport", "accessibility"],
    },
  },
  sources: {
    gettingStarted: {
      name: "Shopify Help: Getting started",
      url: "https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-getting-started",
    },
    checklist: {
      name: "Shopify Help: Checklist for a new store",
      url: "https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/new-to-shopify-checklists/general-checklist",
    },
    pricing: { name: "Shopify: Pricing", url: "https://www.shopify.com/pricing" },
    admin: {
      name: "Shopify Help: The Shopify admin",
      url: "https://help.shopify.com/en/manual/shopify-admin/shopify-admin-overview",
    },
    app: { name: "Shopify Help: The Shopify app", url: "https://help.shopify.com/en/manual/shopify-admin/shopify-app" },
    appOnlineStore: {
      name: "Shopify Help: Your online store in the app",
      url: "https://help.shopify.com/en/manual/shopify-admin/shopify-app/mobile-online-store",
    },
    adminReport: {
      name: "Shopify: Accessibility report for the admin, September 2024",
      url: "https://www.shopify.com/accessibility/vpat-admin",
    },
    accessibility: { name: "Shopify: Accessibility", url: "https://www.shopify.com/accessibility" },
  },
  checkedOn: "2026-10-08",
};
