import type { UxProfile } from "./types";

/**
 * About selling on Amazon with Seller Central, not about shopping there.
 *
 * We found no press kit that clears pictures of Seller Central. So this uses our
 * own drawing plus Amazon's own video, which is embedded on
 * sell.amazon.com/blog/top-seller-university-videos (December 15, 2023) under a
 * heading of its own; the title used here is YouTube's.
 *
 * WebFetch showed no copy date for the registration and Seller Central pages.
 */
export const AMAZON_UX: UxProfile = {
  slug: "amazon",
  name: "Amazon",
  feel: "You run your part of someone else's store: you sell on Amazon's pages and work in separate areas for products, orders, payments and ads.",
  media: {
    kind: "drawing-video",
    drawing: "seller-workspaces",
    youtubeId: "dqOAV0Q1h2U",
    videoTitle: "Get to know Amazon Seller Central",
    alt: "Simple drawing of a seller's home page with a search bar and menu on top, a row of tabs, a panel of alerts on the left and small charts beside it",
    caption:
      "Our drawing of the layout. Press play for Amazon's own tour of Seller Central from September 2022. Some screens may look different now.",
    credit: { name: "Video: Amazon Seller University on YouTube", url: "https://www.youtube.com/watch?v=dqOAV0Q1h2U" },
  },
  notes: {
    setup: {
      text: "You register with an ID, a bank account, a credit card and your business and tax details. Amazon then checks who you are, which it says usually takes three business days or less.",
      sources: ["registration"],
    },
    learning: {
      text: "You sell on Amazon's own product pages: you add your offer to one that already exists, or create a new one. Then you choose who ships: you, or Amazon from its own warehouses, a service called FBA.",
      sources: ["faq"],
    },
    daily: {
      text: "Seller Central opens on a home page with charts you can choose, such as sales and orders, and alerts in a panel on the left. Tabs lead to products, orders, payments and ads. Individual sellers pay for each item sold and Professional sellers by the month, and both pay fees on sales.",
      sources: ["sellerCentral", "faq"],
    },
    phone: {
      text: "iPhone and Android. You can scan a barcode to see if a product is already on Amazon and then add it, take product photos, handle orders and refunds, and answer buyers. Public replies to feedback and access for your team are set up in Seller Central.",
      sources: ["app"],
    },
    accessibility: {
      text: "We found no accessibility report or WCAG statement for Seller Central on Amazon's public seller pages.",
      sources: ["sellerCentral"],
    },
  },
  sources: {
    registration: { name: "Amazon: Seller registration guide", url: "https://sell.amazon.com/sell/registration-guide" },
    faq: { name: "Amazon: Seller FAQ", url: "https://sell.amazon.com/learn/faq" },
    sellerCentral: { name: "Amazon: Seller Central", url: "https://sell.amazon.com/tools/seller-central" },
    app: {
      name: "Amazon: How to use the Seller app",
      url: "https://sell.amazon.com/blog/how-to-use-amazon-seller-app",
    },
  },
  checkedOn: "2026-10-25",
};
