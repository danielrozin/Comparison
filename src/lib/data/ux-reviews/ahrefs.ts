import type { UxProfile } from "./types";

/**
 * Ahrefs's own page on using its brand or pictures (ahrefs.com/media-kit)
 * has not been read yet, and no video has been confirmed as its own. So this uses our own
 * drawing, with a link to a page of the maker about the real screen.
 */
export const AHREFS_UX: UxProfile = {
  slug: "ahrefs",
  name: "Ahrefs",
  feel: "Made for looking things up: type in any website, and read about its links, keywords and traffic.",
  media: {
    kind: "drawing",
    drawing: "seo-lookup-and-history",
    alt: "Simple drawing of a search bar with a website's address and a dropdown menu, a row of numbers under it, and a history chart with tabs above it",
    caption: "Our drawing of the layout. Ahrefs shows the real screen in its own course.",
    credit: {
      name: "Ahrefs Academy: Site Explorer overview",
      url: "https://ahrefs.com/academy/how-to-use-ahrefs/site-explorer/overview",
    },
  },
  notes: {
    setup: {
      text: "You add your site as a project, by hand or from Google Search Console. The steps ask you to prove that you own the site, which you can skip, then to set up a site check, keywords to track and competitors.",
      sources: ["project"],
    },
    learning: {
      text: "First you choose what to look at: a whole domain, a folder or one page. Then come the numbers, such as Domain Rating, which scores a site's links from 0 to 100. Traffic from search is an estimate.",
      sources: ["explorer"],
    },
    daily: {
      text: "The dashboard shows the main numbers for each project, and tracked keywords update once a week by default. On the Starter and Lite plans, opening a report, adding a filter or changing the dates uses up monthly credits.",
      sources: ["navigating", "updates", "faq"],
    },
    phone: {
      text: "We found no phone app with Ahrefs' reports in its help pages, so on a phone you'd use the website.",
      sources: ["faq"],
    },
    accessibility: {
      text: "We found no public accessibility report or statement for Ahrefs' tools. Its questions and answers page doesn't mention the subject.",
      sources: ["faq"],
    },
  },
  sources: {
    project: {
      name: "Ahrefs Help: How to add a project",
      url: "https://help.ahrefs.com/en/articles/1433362-how-to-add-a-project-in-your-dashboard",
    },
    explorer: {
      name: "Ahrefs Academy: Site Explorer overview",
      url: "https://ahrefs.com/academy/how-to-use-ahrefs/site-explorer/overview",
    },
    navigating: {
      name: "Ahrefs Academy: Navigating Ahrefs",
      url: "https://ahrefs.com/academy/how-to-use-ahrefs/account/navigating",
    },
    updates: {
      name: "Ahrefs Help: How often tracked keywords update",
      url: "https://help.ahrefs.com/en/articles/604245-how-frequently-do-my-tracked-keywords-get-updated",
    },
    faq: {
      name: "Ahrefs: FAQ",
      url: "https://ahrefs.com/faq",
    },
  },
  checkedOn: "2026-12-29",
};
