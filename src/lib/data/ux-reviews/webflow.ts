import type { UxProfile } from "./types";

/**
 * Webflow's brand page lets visitors "Preview or download screenshots of Webflow
 * in use" (brand.webflow.com/brand-assets, read 31 December 2026), but it doesn't
 * say that others may publish them, or on what terms. So this uses our own
 * drawing plus Webflow's own video, embedded on its Webflow University page
 * university.webflow.com/videos/welcome-to-the-webflow-ui.
 */
export const WEBFLOW_UX: UxProfile = {
  slug: "webflow",
  name: "Webflow",
  feel: "Like designing with the parts of real web code: a page in the middle, its structure on the left and its styles on the right.",
  media: {
    kind: "drawing-video",
    drawing: "site-style-panel",
    youtubeId: "9M63heCYpFg",
    videoTitle: "Welcome to the Webflow UI",
    alt: "Simple drawing of a website editor with one web page in the middle, a list of its parts on the left and a panel of spacing and style settings on the right",
    caption: "Our drawing of the layout. Press play for the real screen in Webflow's own beginner lesson, which carries no date.",
    credit: { name: "Video: Webflow University", url: "https://university.webflow.com/videos/welcome-to-the-webflow-ui" },
  },
  notes: {
    setup: {
      text: "From the dashboard you start a new site: blank, from a template, or with the AI site builder. With the last one, you describe the site and it makes pages for you to change.",
      sources: ["dashboard", "aiBuilder"],
    },
    learning: {
      text: "You don't write code, but it helps to know its ideas. Classes save a style that you use on many elements, and flexbox and grid arrange things on the page, in one direction or in two.",
      sources: ["htmlCss", "classes", "layouts"],
    },
    daily: {
      text: "The page is in the middle, with panels on both sides. Styles set for desktop also apply to tablets and phones until you change them there. The free plan allows two static pages on a webflow.io address.",
      sources: ["intro", "breakpoints", "pricing"],
    },
    phone: {
      text: "Not made for phones. Webflow runs in a web browser and asks for a desktop or laptop computer with a mouse, a keyboard and a screen at least 1,268 pixels wide.",
      sources: ["intro"],
    },
    accessibility: {
      text: "Webflow says its editor, the Designer, \"does not fully support assistive technology\" such as screen readers. The statement seems to date from 2021. It adds that the most used building blocks for your own site were tested for keyboards and screen readers. In 2024 Webflow said it had improved keyboard use in the Designer.",
      sources: ["accessibility", "scaling"],
    },
  },
  sources: {
    scaling: {
      name: "Webflow blog: Scaling accessibility, July 2024",
      url: "https://webflow.com/blog/scaling-accessibility",
    },
    dashboard: {
      name: "Webflow Help: Dashboard overview",
      url: "https://help.webflow.com/hc/en-us/articles/33961328364691-Dashboard",
    },
    aiBuilder: {
      name: "Webflow Help: Build a site with the AI site builder",
      url: "https://help.webflow.com/hc/en-us/articles/38840145286035-Build-a-site-with-Webflow-s-AI-site-builder",
    },
    htmlCss: {
      name: "Webflow Help: Intro to HTML & CSS",
      url: "https://help.webflow.com/hc/en-us/articles/33961257904019-Intro-to-HTML-CSS",
    },
    classes: { name: "Webflow Help: Classes", url: "https://help.webflow.com/hc/en-us/articles/33961311094419-Classes" },
    layouts: {
      name: "Webflow Help: Building web layouts",
      url: "https://help.webflow.com/hc/en-us/articles/33961378749715-Building-web-layouts",
    },
    intro: {
      name: "Webflow Help: Intro to Webflow",
      url: "https://help.webflow.com/hc/en-us/articles/33961260162323-Intro-to-Webflow",
    },
    breakpoints: {
      name: "Webflow Help: Breakpoints overview",
      url: "https://help.webflow.com/hc/en-us/articles/33961300305811-Breakpoints-overview",
    },
    pricing: { name: "Webflow: Plans and pricing", url: "https://webflow.com/pricing" },
    accessibility: { name: "Webflow: Accessibility statement", url: "https://webflow.com/accessibility/statement" },
  },
  checkedOn: "2026-12-18",
};
