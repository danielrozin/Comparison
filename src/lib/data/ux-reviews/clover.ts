import type { UxProfile } from "./types";

/**
 * We found no page where Clover clears pictures of its product for publication, and we
 * could not confirm a video as Clover's own. So this uses our own drawing, with a link to
 * Clover's own page about the Station Duo, which shows the real device.
 * Most of clover.com, its help center and its accessibility statement included, could not
 * be read without a real browser. The notes rest on Clover pages that could: its sign-up
 * pages for partners, its guides, its blog and its developer documentation.
 */
export const CLOVER_UX: UxProfile = {
  slug: "clover",
  name: "Clover",
  feel: "A till built around Clover's own devices, with a web dashboard to look after items, staff and reports.",
  media: {
    kind: "drawing",
    drawing: "pos-two-screens",
    alt: "Simple drawing of a shop counter with a large screen facing the seller, a small screen facing the customer and a receipt printer",
    caption: "Our drawing of the Station Duo. Clover shows the real device on its own page.",
    credit: { name: "Clover: Station Duo", url: "https://merchantservices.clover.com/restaurant-depot/station-duo/" },
  },
  notes: {
    setup: {
      text: "You pick a plan and a device, and need a payment processing agreement with First Data Merchant Services. You set up your business in the web dashboard. A Clover Mini switches on by itself once you plug it in and is then loaded with receipt paper.",
      sources: ["plans", "duo", "miniGuide"],
    },
    learning: {
      text: "There are two places to learn: the device, where you sell, and the Clover Dashboard on the web. The dashboard has sections for reports, inventory, employees and customers, and one for extra apps.",
      sources: ["dashboard", "duo"],
    },
    daily: {
      text: "On a Station Duo you work on a 14-inch screen, while the customer confirms, tips and pays on an 8-inch one. The $0 Starter plan takes payments but doesn't track items or stock. That starts with Essentials, listed at $29.95 a month.",
      sources: ["duo", "plans"],
    },
    phone: {
      text: "The Clover Go app for iPhone and Android can charge a card that isn't there, from typed-in details. It also shows your sales and stock and lets you change items. The Clover Dashboard also opens in a phone's browser.",
      sources: ["goApp", "plans"],
    },
    accessibility: {
      text: "The Clover Mini has a PIN entry aid for customers with disabilities, and the larger text and magnification that come with Android. Magnification is off while a PIN is typed.",
      sources: ["miniGuide"],
    },
  },
  sources: {
    plans: {
      name: "Clover: Plans on its page for National Cooperative Bank customers",
      url: "https://merchantservices.clover.com/partner/ncb/",
    },
    duo: { name: "Clover: Station Duo", url: "https://merchantservices.clover.com/restaurant-depot/station-duo/" },
    miniGuide: {
      name: "Clover: Mini feature guide (PDF)",
      url: "https://www.clover.com/assets/pdfs/clover-mini-feature-guide.pdf",
    },
    dashboard: {
      name: "Clover Blog: The Clover Dashboard (February 2022)",
      url: "https://blog.clover.com/ca/manage-all-aspects-of-your-business-with-the-clover-dashboard",
    },
    goApp: {
      name: "Clover Blog: The Clover Go app (June 2022)",
      url: "https://blog.clover.com/ca/run-your-business-from-virtually-anywhere-with-the-clover-go-app",
    },
  },
  checkedOn: "2026-12-30",
};
