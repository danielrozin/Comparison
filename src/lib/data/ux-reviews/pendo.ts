import type { UxProfile } from "./types";

/**
 * Pendo's own page on using its brand or pictures (www.pendo.io/media-kit/)
 * has not been read yet, and no video has been confirmed as its own. So this uses our own
 * drawing, with a link to a page of the maker about the real screen.
 */
export const PENDO_UX: UxProfile = {
  slug: "pendo",
  name: "Pendo",
  feel: "Two jobs in one menu: see what people do in your product, then put a message in front of them.",
  media: {
    kind: "drawing",
    drawing: "guide-over-your-app",
    alt: "Simple drawing of an app's screen with a message box pointing at one of its buttons, and a toolbar for editing the message along the top",
    caption: "Our drawing of the layout. Pendo describes the real screen in its own guide.",
    credit: {
      name: "Pendo Help: Guides overview",
      url: "https://support.pendo.io/hc/en-us/articles/27240321140763-Guides-overview",
    },
  },
  notes: {
    setup: {
      text: "Someone technical adds Pendo's install script to your product or loads it through a tag manager. It can take up to two hours for data to appear. After that you mark screens as Pages and buttons as Features, so Pendo can count their use.",
      sources: ["start"],
    },
    learning: {
      text: "The menu has two groups. Learn shows what visitors and accounts do, with paths, funnels and retention. Act holds in-app guides, emails and roadmaps. A segment is a group of users that you can look at or send a guide to.",
      sources: ["tour", "guides"],
    },
    daily: {
      text: "Home opens a dashboard that you choose. You edit guides on top of your own app, in a new tab. The free plan covers 500 monthly active users, and above that you can't make new guides, NPS surveys or segments until you upgrade.",
      sources: ["tour", "guides", "pricing"],
    },
    phone: {
      text: "We found no phone app for reading Pendo's reports. Its mobile kit is for apps that you make yourself: it measures them and shows guides in them.",
      sources: ["start", "pricing", "guides"],
    },
    accessibility: {
      text: "Pendo says that its guides and Resource Center, the parts your own users see, follow WCAG 2.2 AA, and it publishes a report for guides from 2024. A report from April 2026 covers the web app in the version that Pendo's partners offer to their customers. We found none for the standard version.",
      sources: ["accessibility"],
    },
  },
  sources: {
    start: {
      name: "Pendo Help: Get started with Pendo",
      url: "https://support.pendo.io/hc/en-us/articles/15691778509211-Get-started-with-Pendo",
    },
    tour: {
      name: "Pendo Help: Take a tour of Pendo",
      url: "https://support.pendo.io/hc/en-us/articles/20826000368411-Take-a-tour-of-Pendo",
    },
    guides: {
      name: "Pendo Help: Guides overview",
      url: "https://support.pendo.io/hc/en-us/articles/27240321140763-Guides-overview",
    },
    pricing: {
      name: "Pendo: Pricing",
      url: "https://www.pendo.io/pricing/",
    },
    accessibility: {
      name: "Pendo: Product accessibility",
      url: "https://www.pendo.io/web-accessibility/",
    },
  },
  checkedOn: "2026-12-30",
};
