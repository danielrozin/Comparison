import type { UxProfile } from "./types";

/**
 * We found no page where Square clears pictures of its product for publication, and we
 * could not confirm a video as Square's own. So this uses our own drawing, with a link to
 * Square's own article that shows the redesigned checkout screen (December 2022, changed
 * May 2024).
 */
export const SQUARE_UX: UxProfile = {
  slug: "square",
  name: "Square",
  feel: "Shop counter first: a till on your phone, tablet or a Square device, with a web dashboard behind it.",
  media: {
    kind: "drawing",
    drawing: "pos-checkout-tabs",
    alt: "Simple drawing of a till screen with three tabs at the top, a grid of items to tap and a bar of tools along the bottom",
    caption: "Our drawing of the layout. Square shows the real screen in its own article about the design.",
    credit: {
      name: "Square: The updated Square Point of Sale app",
      url: "https://squareup.com/us/en/the-bottom-line/inside-square/square-pos-redesign",
    },
  },
  notes: {
    setup: {
      text: "You sign up, choose your business structure and confirm who you are. Then you link a bank account, add what you sell to an item library, and order a card reader if you need one.",
      sources: ["getStarted"],
    },
    learning: {
      text: "The till app has three ways to ring something up: a keypad, your item library, and a page of favorites you arrange. It comes with modes, such as retail, bookings and full service, and you switch the mode to get another set of tools. The restaurant and bar modes don't run on iPhones or on Android phones and tablets.",
      sources: ["redesign", "modes"],
    },
    daily: {
      text: "You sell in the app and manage items in the Square Dashboard on the web. Square Free has no monthly fee. Staff scheduling, the loyalty program and lower card fees start on Plus, at $49 a month per location.",
      sources: ["getStarted", "pricing"],
    },
    phone: {
      text: "iPhone and Android. One app takes payments, and a separate Square Dashboard app shows sales, staff and money. Home screen widgets with your sales are on iPhone only.",
      sources: ["offline", "dashboardApp"],
    },
    accessibility: {
      text: "Square Terminal, Handheld and Register can read the screen aloud and enlarge part of it, and the phone app works with VoiceOver and TalkBack. Square's help page on this names no accessibility standard, and we found no public report.",
      sources: ["accessibility"],
    },
  },
  sources: {
    getStarted: {
      name: "Square Support: Set up your Square account",
      url: "https://squareup.com/help/us/en/article/5123-square-get-started-guide",
    },
    redesign: {
      name: "Square: The updated Square Point of Sale app",
      url: "https://squareup.com/us/en/the-bottom-line/inside-square/square-pos-redesign",
    },
    modes: {
      name: "Square Support: Use modes with Square Point of Sale",
      url: "https://squareup.com/help/gb/en/article/8458-use-modes-with-square-point-of-sale",
    },
    pricing: { name: "Square: Plans and fees (United States)", url: "https://squareup.com/us/en/pricing" },
    offline: {
      name: "Square Support: Process offline payments",
      url: "https://squareup.com/help/us/en/article/7777-process-card-payments-with-offline-mode",
    },
    dashboardApp: {
      name: "Square Support: The Square Dashboard app",
      url: "https://squareup.com/help/us/en/article/5618-get-started-with-the-square-dashboard-app",
    },
    accessibility: {
      name: "Square Support: Set up accessibility features",
      url: "https://squareup.com/help/us/en/article/8337-set-up-accessibility-features",
    },
  },
  checkedOn: "2026-11-26",
};
