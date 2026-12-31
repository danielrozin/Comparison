import type { UxProfile } from "./types";

/**
 * We found no page where Midjourney offers pictures of its website for
 * publication, and no video we could confirm as Midjourney's own. So this uses our
 * own drawing, with a link to Midjourney's help page that has screenshots of the
 * Create page.
 *
 * niji journey is an app made by Spellbrush together with Midjourney
 * (nijijourney.com, October 2023).
 */
export const MIDJOURNEY_UX: UxProfile = {
  slug: "midjourney",
  name: "Midjourney",
  feel: "Describe, then choose: you type what you want to see and get four pictures to pick from.",
  media: {
    kind: "drawing",
    drawing: "prompt-and-image-feed",
    alt: "Simple drawing of an image generator with a wide text bar at the top, and below it rows of four pictures with the words that made them on the right",
    caption: "Our drawing of the layout. The real screen is in Midjourney's own help.",
    credit: {
      name: "Midjourney Docs: Creating on Web",
      url: "https://docs.midjourney.com/hc/en-us/articles/33390732264589-Creating-on-Web",
    },
  },
  notes: {
    setup: {
      text: "Sign in at midjourney.com with a Google or Discord account, then subscribe to a plan. The website has no free trial at the moment. Open the Create page and type what you want to see.",
      sources: ["login", "gettingStarted", "freeTrials"],
    },
    learning: {
      text: "You type in the Imagine bar at the top of the Create page, and Midjourney makes a set of four images. A settings menu under the bar holds the version, speed and other controls. Editing and sorting your images have pages of their own.",
      sources: ["gettingStarted", "createPage", "overview"],
    },
    daily: {
      text: "New images appear in a feed on the Create page, with shortcuts for subtle or strong variations. The Basic plan gives 3.3 hours of fast generation time a month. The Standard plan adds a Relax mode with unlimited images.",
      sources: ["createPage", "plans"],
    },
    phone: {
      text: "Midjourney's help describes its website and its Discord server, and we found no Midjourney phone app in it. It does point to niji journey, an app for iPhone and Android with a limited free trial.",
      sources: ["gettingStarted", "discord", "freeTrials"],
    },
    accessibility: {
      text: "We found no accessibility statement or report on Midjourney's website or in its help center.",
      sources: ["help"],
    },
  },
  sources: {
    login: {
      name: "Midjourney Docs: Logging in and connecting accounts",
      url: "https://docs.midjourney.com/hc/en-us/articles/33390994570509-Logging-In-Connecting-Accounts",
    },
    gettingStarted: {
      name: "Midjourney Docs: Getting started guide",
      url: "https://docs.midjourney.com/hc/en-us/articles/33329261836941-Getting-Started-Guide",
    },
    freeTrials: {
      name: "Midjourney Docs: Free trials",
      url: "https://docs.midjourney.com/hc/en-us/articles/27870399340173-Free-Trials",
    },
    createPage: {
      name: "Midjourney Docs: Creating on Web",
      url: "https://docs.midjourney.com/hc/en-us/articles/33390732264589-Creating-on-Web",
    },
    overview: {
      name: "Midjourney Docs: Website overview",
      url: "https://docs.midjourney.com/hc/en-us/articles/33329460426765-Website-Overview",
    },
    plans: {
      name: "Midjourney Docs: Comparing plans",
      url: "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans",
    },
    discord: {
      name: "Midjourney Docs: Discord overview",
      url: "https://docs.midjourney.com/hc/en-us/articles/33330535666445-Discord-Overview",
    },
    help: { name: "Midjourney: Help", url: "https://www.midjourney.com/help" },
  },
  checkedOn: "2026-12-30",
};
