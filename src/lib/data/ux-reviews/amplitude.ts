import type { UxProfile } from "./types";

/**
 * Amplitude's own page on using its brand or pictures (brand.amplitude.com/press-kit)
 * has not been read yet, and no video has been confirmed as its own. So this uses our own
 * drawing, with a link to a page of the maker about the real screen.
 */
export const AMPLITUDE_UX: UxProfile = {
  slug: "amplitude",
  aliases: ["amplitude-strategies"],
  name: "Amplitude",
  feel: "A chart builder: you ask a question by picking what people did, and the answer is a chart.",
  media: {
    kind: "drawing",
    drawing: "chart-with-three-modules",
    alt: "Simple drawing of a chart screen with three boxes stacked on the left, for events, how they are measured and which users, and a line chart beside them",
    caption: "Our drawing of the layout. Amplitude describes the real screen in its own guide.",
    credit: {
      name: "Amplitude Docs: Build charts, add events",
      url: "https://amplitude.com/docs/analytics/charts/build-charts-add-events",
    },
  },
  notes: {
    setup: {
      text: "You add one tag to your website's head section. For a phone app or a server, a developer installs a code kit. Page views, clicks and forms can then be collected without more code, and you add custom events for anything else.",
      sources: ["start"],
    },
    learning: {
      text: "An event is something a user does, and every chart starts from one. In the boxes on the left of the chart you choose the events, how to measure them, and which group of users to look at.",
      sources: ["charts", "start"],
    },
    daily: {
      text: "The home page shows how many users you have, what they are doing right now, and the last five things you opened. Charts go on dashboards for the team. The free plan stops at 2 million events a month and one year of data, with no limit on people.",
      sources: ["home", "start", "pricing"],
    },
    phone: {
      text: "We found no phone app for reading Amplitude's charts. The iPhone and Android kits in its help pages are for measuring an app of your own, or showing guides and surveys in it.",
      sources: ["start", "guides"],
    },
    accessibility: {
      text: "We found no public accessibility report or statement for Amplitude on its help or pricing pages.",
      sources: ["start", "pricing"],
    },
  },
  sources: {
    start: {
      name: "Amplitude Docs: Get started",
      url: "https://www.amplitude.com/docs/get-started",
    },
    charts: {
      name: "Amplitude Docs: Build charts, add events",
      url: "https://amplitude.com/docs/analytics/charts/build-charts-add-events",
    },
    home: {
      name: "Amplitude Docs: The Amplitude Home page",
      url: "https://amplitude.com/docs/get-started/amplitude-home-page",
    },
    pricing: {
      name: "Amplitude: Pricing",
      url: "https://amplitude.com/pricing",
    },
    guides: {
      name: "Amplitude Docs: Get started with Guides and Surveys",
      url: "https://amplitude.com/docs/guides-and-surveys/get-started",
    },
  },
  checkedOn: "2026-12-31",
};
