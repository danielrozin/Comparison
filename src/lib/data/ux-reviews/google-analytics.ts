import type { UxProfile } from "./types";

/**
 * Google Analytics 4 (GA4): stored as google-analytics on one page and ga4 on another.
 *
 * Google's own page on using its brand or pictures (about.google/brand-resource-center/guidance/)
 * has not been read yet, and no video has been confirmed as its own. So this uses our own
 * drawing, with a link to a page of the maker about the real screen.
 */
export const GOOGLE_ANALYTICS_UX: UxProfile = {
  slug: "google-analytics",
  aliases: ["ga4"],
  name: "Google Analytics",
  feel: "Two levels: ready-made reports for everyday questions, and a separate area where you build your own.",
  media: {
    kind: "drawing",
    drawing: "analytics-menu-and-cards",
    alt: "Simple drawing of a screen with an account switcher and a search bar along the top, a menu of five items on the left, and cards with small charts beside it",
    caption: "Our drawing of the layout. Google shows the real screen in its own guide.",
    credit: {
      name: "Analytics Help: Find your way around Analytics",
      url: "https://support.google.com/analytics/answer/9367631?hl=en",
    },
  },
  notes: {
    setup: {
      text: "You create an account, then a property for your business, then a data stream for your website or app. For a website you paste a Google tag into every page, or give your site builder an ID. The first data can take up to 30 minutes.",
      sources: ["setup"],
    },
    learning: {
      text: "Analytics counts events, which are things people do on your site or app. The few that matter most to your business are called key events. Reports has ready-made pages, and Explore is where you dig further yourself.",
      sources: ["keyEvents", "around"],
    },
    daily: {
      text: "The menu on the left has Home, Reports, Explore, Advertising and Admin, and the search bar finds reports and settings by name. Explorations and funnel reports only reach back 2 or 14 months, depending on a setting. Standard reports aren't affected by it.",
      sources: ["around", "retention"],
    },
    phone: {
      text: "iPhone and Android, for checking your main numbers. Google says the reports and controls are laid out again for a small screen, and you move around by touching and swiping.",
      sources: ["app"],
    },
    accessibility: {
      text: "Google's list of accessibility reports doesn't include Google Analytics.",
      sources: ["reports"],
    },
  },
  sources: {
    reports: {
      name: "Google: Accessibility conformance reports",
      url: "https://accessibility.google/accessibility-conformance-reports/",
    },
    setup: {
      name: "Analytics Help: Set up Analytics for a website or app",
      url: "https://support.google.com/analytics/answer/14183469?hl=en",
    },
    keyEvents: {
      name: "Analytics Help: Report on key events",
      url: "https://support.google.com/analytics/answer/12571843?hl=en",
    },
    around: {
      name: "Analytics Help: Find your way around Analytics",
      url: "https://support.google.com/analytics/answer/9367631?hl=en",
    },
    retention: {
      name: "Analytics Help: Data retention",
      url: "https://support.google.com/analytics/answer/7667196",
    },
    app: {
      name: "Analytics Help: About the Analytics app",
      url: "https://support.google.com/analytics/answer/12674799?hl=en",
    },
  },
  checkedOn: "2026-11-15",
};
