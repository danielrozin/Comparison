import type { UxProfile } from "./types";

/**
 * Semrush's own page on using its brand or pictures (www.semrush.com/news/presskits/)
 * has not been read yet, and no video has been confirmed as its own. So this uses our own
 * drawing, with a link to a page of the maker about the real screen.
 */
export const SEMRUSH_UX: UxProfile = {
  slug: "semrush",
  name: "Semrush",
  feel: "Made around your own site: it starts with a dashboard for it, and you switch on more tools from there.",
  media: {
    kind: "drawing",
    drawing: "seo-dashboard-setup-buttons",
    alt: "Simple drawing of a menu on the left and a dashboard of boxes, some with numbers and small charts, others with only a button to set them up",
    caption: "Our drawing of the layout. Semrush describes the real screen in its own guide.",
    credit: {
      name: "Semrush: Getting started guide",
      url: "https://www.semrush.com/blog/semrush-getting-started-guide/",
    },
  },
  notes: {
    setup: {
      text: "You enter your website's address, and Semrush makes an SEO dashboard and a folder for it. For your first project it also starts tracking your Google rankings by itself. Other checks start when you press their Set up button.",
      sources: ["guide", "rankings"],
    },
    learning: {
      text: "Semrush is a set of toolkits. Its main plans cover SEO, most with AI search too, and others, such as Social, Advertising and Local, are bought separately. On the dashboard, a blue number opens the detailed report behind it.",
      sources: ["guide", "plans"],
    },
    daily: {
      text: "Rankings update every day, and a summary can come by email each week. If you track one keyword for two targets, such as two cities, it counts twice toward your limit. A free account gives 10 reports a day and one demo project.",
      sources: ["tracking", "plans"],
    },
    phone: {
      text: "An iPhone app shows your tracked rankings, once you've set up tracking on the website. The App Store listing we read gave 2019 as its last update.",
      sources: ["tracking", "appStore"],
    },
    accessibility: {
      text: "We found no public accessibility report for Semrush's tools. The public design guide for its interface asks for readable contrast and a clear marker on the item you've selected with the keyboard.",
      sources: ["design"],
    },
  },
  sources: {
    guide: {
      name: "Semrush: Getting started guide",
      url: "https://www.semrush.com/blog/semrush-getting-started-guide/",
    },
    rankings: {
      name: "Semrush Knowledge Base: Track your rankings",
      url: "https://www.semrush.com/kb/1191-track-your-rankings",
    },
    plans: {
      name: "Semrush Knowledge Base: Subscription plans",
      url: "https://www.semrush.com/kb/856-subscription-plans-comparison",
    },
    tracking: {
      name: "Semrush Knowledge Base: Position Tracking",
      url: "https://www.semrush.com/kb/32-position-tracking",
    },
    appStore: {
      name: "App Store: SEMrush",
      url: "https://apps.apple.com/us/app/semrush/id1458602050",
    },
    design: {
      name: "Semrush: Accessibility design requirements",
      url: "https://developer.semrush.com/intergalactic/core-principles/a11y/a11y-design",
    },
  },
  checkedOn: "2026-10-23",
};
