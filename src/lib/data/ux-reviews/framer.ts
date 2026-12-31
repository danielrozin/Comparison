import type { UxProfile } from "./types";

/**
 * Framer does clear product pictures: "Use these Framer product shots in press
 * releases and blog articles" (framer.com/brand, copy of 30 December 2026). Our
 * reader couldn't open the picture files, so nobody has checked what they show.
 * Until then this uses our own drawing plus Framer's own video, embedded in its
 * Framer Academy lesson on the interface.
 *
 * Framer's trust center refused our reader, so we can't say what it lists.
 */
export const FRAMER_UX: UxProfile = {
  slug: "framer",
  name: "Framer",
  feel: "Close to a design tool: you lay out a site on an open canvas, by hand or with help from an AI agent.",
  media: {
    kind: "drawing-video",
    drawing: "canvas-panels",
    youtubeId: "oy0ZhuYUGJo",
    videoTitle: "Learn the Framer interface",
    alt: "Simple drawing of a design canvas holding several screens, with a list of layers on the left and a panel of settings on the right",
    caption: "Our drawing of the layout. Press play for the real screen in Framer's own lesson from September 2026.",
    credit: { name: "Video: Framer Academy", url: "https://www.framer.com/academy/lessons/framer-interface" },
  },
  notes: {
    setup: {
      text: "Open a blank project in a web browser, or in the app for Mac and Windows. You can describe the site to Framer's AI agent, which builds a first version, and then change it by hand.",
      sources: ["firstSite", "requirements"],
    },
    learning: {
      text: "Three ideas come up early. Frames are the boxes that hold things, stacks line things up in a row or column, and breakpoints are versions of the layout for different screen sizes, based on the main one.",
      sources: ["stacks", "breakpoints"],
    },
    daily: {
      text: "You work on an open canvas. Pages, layers and assets are on the left, and settings for what you select are on the right. The free plan shows a \"Made in Framer\" banner, and your own web address needs a paid plan.",
      sources: ["interface", "plans", "pricing"],
    },
    phone: {
      text: "The canvas needs a computer that runs Windows, macOS, Linux or ChromeOS. On a phone, the site's owner and collaborators can still add, edit and publish entries in its content system (CMS).",
      sources: ["requirements", "phoneCms"],
    },
    accessibility: {
      text: "Framer's guide covers the sites you build: a panel in the editor helps with things like image descriptions. We found no report or WCAG statement for the editor itself, though we couldn't open its trust center.",
      sources: ["accessibility"],
    },
  },
  sources: {
    firstSite: {
      name: "Framer Academy: Build your first site",
      url: "https://www.framer.com/academy/lessons/build-your-first-site",
    },
    requirements: { name: "Framer Help: Requirements", url: "https://www.framer.com/help/articles/requirements/" },
    stacks: {
      name: "Framer Academy: Frames and Stacks",
      url: "https://www.framer.com/academy/lessons/framer-fundamentals-stacks-and-relative-positioning",
    },
    breakpoints: {
      name: "Framer Academy: Breakpoints",
      url: "https://www.framer.com/academy/lessons/framer-fundamentals-breakpoints",
    },
    interface: {
      name: "Framer Academy: Learn the Framer interface",
      url: "https://www.framer.com/academy/lessons/framer-interface",
    },
    plans: {
      name: "Framer Help: Comparing plans",
      url: "https://www.framer.com/help/articles/best-use-cases-for-each-framer-plan/",
    },
    pricing: { name: "Framer: Pricing", url: "https://www.framer.com/pricing" },
    phoneCms: { name: "Framer: Mobile-friendly CMS", url: "https://www.framer.com/updates/mobile-friendly-cms" },
    accessibility: {
      name: "Framer Help: Guide to web accessibility",
      url: "https://www.framer.com/help/articles/guide-to-web-accessibility-in-framer/",
    },
  },
  checkedOn: "2026-12-11",
};
