import type { UxProfile } from "./types";

/**
 * Plausible's own page on using its brand or pictures (plausible.io/trademark)
 * has not been read yet, and no video has been confirmed as its own. So this uses our own
 * drawing, with a link to a page of the maker about the real screen.
 */
export const PLAUSIBLE_ANALYTICS_UX: UxProfile = {
  slug: "plausible-analytics",
  aliases: ["plausible"],
  name: "Plausible Analytics",
  feel: "One page you read from top to bottom, with no reports to build first.",
  media: {
    kind: "drawing",
    drawing: "stats-graph-and-bar-lists",
    alt: "Simple drawing of a statistics page with a date picker in the top right corner, a row of numbers above a line graph, and pairs of lists with bars under it",
    caption: "Our drawing of the layout. Plausible describes the real screen in its own guide.",
    credit: {
      name: "Plausible Docs: Dashboard overview",
      url: "https://plausible.io/docs/guided-tour",
    },
  },
  notes: {
    setup: {
      text: "You register, enter your website's details and add a small script to your site. You can bring in old Google Analytics numbers. The first 30 days are free, and no card is asked for.",
      sources: ["start", "plans"],
    },
    learning: {
      text: "Plausible says its dashboard takes no training. A graph is at the top, and sources, pages, locations and devices are below it. Click any entry, and the whole dashboard shows only those visitors.",
      sources: ["tour"],
    },
    daily: {
      text: "You pick a period in the top right corner and click a number to see it in the graph. A summary can come by email every week or month. The Starter plan is for one person and one site, and funnels and revenue tracking need the Business plan.",
      sources: ["tour", "start", "plans"],
    },
    phone: {
      text: "Plausible has no phone app of its own that we could find. It lists iPhone apps made by others, such as Arbory and Applausible, and says it doesn't support them. Its list names none for Android, but Applausible is on Google Play too.",
      sources: ["elsewhere", "applausible"],
    },
    accessibility: {
      text: "Plausible has an accessibility report (VPAT 2.5) that it sends when you ask by email. It says it tried to make the dashboard as usable as possible with only a keyboard, and lists its shortcuts.",
      sources: ["compliance", "keyboard"],
    },
  },
  sources: {
    start: {
      name: "Plausible Docs: Feature overview",
      url: "https://plausible.io/docs/your-plausible-experience",
    },
    plans: {
      name: "Plausible Docs: Pricing and subscription plans",
      url: "https://plausible.io/docs/subscription-plans",
    },
    tour: {
      name: "Plausible Docs: Dashboard overview",
      url: "https://plausible.io/docs/guided-tour",
    },
    applausible: {
      name: "Google Play: Applausible for Plausible",
      url: "https://play.google.com/store/apps/details?id=com.bigvaria.applausible",
    },
    elsewhere: {
      name: "Plausible Docs: Viewing Plausible stats elsewhere",
      url: "https://plausible.io/docs/data-pipelines",
    },
    compliance: {
      name: "Plausible: Security and compliance",
      url: "https://plausible.io/compliance",
    },
    keyboard: {
      name: "Plausible Docs: Keyboard shortcuts",
      url: "https://plausible.io/docs/keyboard-shortcuts",
    },
  },
  checkedOn: "2026-12-30",
};
