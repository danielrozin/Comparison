import type { UxProfile } from "./types";

/**
 * Fathom's own page on using its brand or pictures (usefathom.com/about/brand)
 * has not been read yet, and no video has been confirmed as its own. So this uses our own
 * drawing, with a link to a page of the maker about the real screen.
 */
export const FATHOM_ANALYTICS_UX: UxProfile = {
  slug: "fathom-analytics",
  name: "Fathom Analytics",
  feel: "One page with everything on it, where a click on any number narrows down the rest.",
  media: {
    kind: "drawing",
    drawing: "stats-numbers-and-boxes",
    alt: "Simple drawing of a statistics page with the site's name in the top left corner, a box of numbers, a chart under it, and four boxes with lists below the chart",
    caption: "Our drawing of the layout. Fathom shows the real screen in its own guide.",
    credit: {
      name: "Fathom: How it works",
      url: "https://usefathom.com/features/how-fathom-analytics-works",
    },
  },
  notes: {
    setup: {
      text: "You add one line of code to the header of your website, or use the WordPress plugin or another integration. To check it, visit your own site and look for yourself in the Realtime count on the dashboard.",
      sources: ["install", "how"],
    },
    learning: {
      text: "There is one page to learn. Numbers are at the top, then a chart, then boxes for pages, referrers, countries, devices and events. Click a number in a box, and the whole page shows only those visits.",
      sources: ["dashboard", "how"],
    },
    daily: {
      text: "You switch sites from the name in the top left corner, or open one view of all your sites. Reports can come by email every week or month. The lowest plan covers 100,000 pageviews a month, and events you track count toward that.",
      sources: ["dashboard", "how", "pricing"],
    },
    phone: {
      text: "The dashboard opens in a phone's browser, where you swipe over the graph to scroll. We found no phone app, and Fathom says that a feature missing from its website and help pages doesn't exist.",
      sources: ["dashboard", "features"],
    },
    accessibility: {
      text: "We found no public accessibility report for Fathom. The dashboard has keyboard shortcuts, listed under Show hotkeys in the options menu, and follows your device's light or dark setting unless you choose one.",
      sources: ["shortcuts", "dashboard"],
    },
  },
  sources: {
    install: {
      name: "Fathom Help: Script installation",
      url: "https://usefathom.com/docs/start/install",
    },
    how: {
      name: "Fathom: How it works",
      url: "https://usefathom.com/features/how-fathom-analytics-works",
    },
    dashboard: {
      name: "Fathom Help: Dashboard explained",
      url: "https://usefathom.com/docs/start/dashboard",
    },
    pricing: {
      name: "Fathom: Pricing",
      url: "https://usefathom.com/pricing",
    },
    features: {
      name: "Fathom Help: Does Fathom have a feature?",
      url: "https://usefathom.com/docs/troubleshooting/features",
    },
    shortcuts: {
      name: "Fathom Help: Using keyboard shortcuts",
      url: "https://usefathom.com/docs/start/shortcuts",
    },
  },
  checkedOn: "2026-12-30",
};
