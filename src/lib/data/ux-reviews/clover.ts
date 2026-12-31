import type { UxProfile } from "./types";

/**
 * We found no page where Clover clears pictures of its product for publication, and we
 * could not confirm a video as Clover's own. So this uses our own drawing, with a link to
 * Clover's own page about the Station Duo, which shows the real device.
 * Prices were read on clover.com in a real browser on December 31, 2026. The other notes
 * rest on Clover's guides, blog, developer documentation and sign-up pages for partners.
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
      text: "You pick a plan, add a device if you want one, and need a payment processing agreement with First Data Merchant Services. You set up your business in the web dashboard. A Clover Mini switches on by itself once you plug it in and is then loaded with receipt paper.",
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
      text: "The Clover Go app for iPhone and Android takes payments from typed-in card details and, on an iPhone, contactless cards. It also shows your sales and stock and lets you change items. The Clover Dashboard also opens in a phone's browser.",
      sources: ["goApp", "tapToPay", "plans"],
    },
    accessibility: {
      text: "The Clover Mini has a PIN entry aid for customers with disabilities, and the larger text and magnification that come with Android. Magnification is off while a PIN is typed. Clover says it is working towards WCAG 2.2 AA.",
      sources: ["miniGuide", "accessibility"],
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
    tapToPay: {
      name: "Clover Blog: Tap to Pay on iPhone (April 2023)",
      url: "https://blog.clover.com/clover-adds-tap-to-pay-on-iphone",
    },
    accessibility: { name: "Clover: Accessibility", url: "https://www.clover.com/accessibility" },
  },
  checkedOn: "2026-12-31",
};
