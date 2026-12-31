import type { UxProfile } from "./types";

/**
 * Squarespace's brand guidelines call its product screenshots its "exclusive
 * property", with "no right or license to use any Brand Assets unless expressly
 * permitted" (squarespace.com/brand-guidelines, copy of 26 December 2026). So
 * this uses our own drawing plus Squarespace's own video.
 */
export const SQUARESPACE_UX: UxProfile = {
  slug: "squarespace",
  name: "Squarespace",
  feel: "Block by block: you fill sections of a page with ready-made pieces and drag them around a grid.",
  media: {
    kind: "drawing-video",
    drawing: "site-block-grid",
    youtubeId: "T0JxTvizspc",
    videoTitle: "Fluid Engine | Squarespace 1-Minute Tutorial",
    alt: "Simple drawing of a website editor with one section of a web page, an Add Block button in its corner and blocks of text and pictures lined up on a grid",
    caption:
      "Our drawing of the layout. Press play for the real screen in Squarespace's own one-minute video from January 2023. Some buttons may look different now.",
    credit: { name: "Video: Squarespace Help on YouTube", url: "https://www.youtube.com/watch?v=T0JxTvizspc" },
  },
  notes: {
    setup: {
      text: "Start a 14-day trial, which asks for no card. Pick a ready-made design, or have the Blueprint AI Builder make one, then replace the sample content with your own.",
      sources: ["trial", "firstSite"],
    },
    learning: {
      text: "A site is made up of pages, sections and blocks. You add sections to a page, and in a block section you put blocks such as text, images, buttons or forms. All current designs have the same features.",
      sources: ["firstSite", "blocks", "templates"],
    },
    daily: {
      text: "You press Edit, drag blocks around a grid and save. The phone layout can be arranged on its own, but blocks can't be added in that view. When the trial ends, you need a paid plan to get back into your site.",
      sources: ["fluidEngine", "deviceView", "trial"],
    },
    phone: {
      text: "iPhone, iPad and Android phones, but not Android tablets. In the app you can change what is inside a block and add blog posts or products. Adding or moving blocks on a page needs a computer.",
      sources: ["app"],
    },
    accessibility: {
      text: "Squarespace says it is updating its products to be more accessible, and names no standard or date. Its guides cover the sites you publish. We found no report or WCAG statement for the editor itself.",
      sources: ["accessibility", "accessibilityGuide"],
    },
  },
  sources: {
    trial: {
      name: "Squarespace Help: Start a trial site",
      url: "https://support.squarespace.com/hc/en-us/articles/206536827-Start-a-Squarespace-trial-site",
    },
    firstSite: {
      name: "Squarespace Help: Build your first website",
      url: "https://support.squarespace.com/hc/en-us/articles/206756327-Build-your-first-Squarespace-website",
    },
    blocks: {
      name: "Squarespace Help: Add content with blocks",
      url: "https://support.squarespace.com/hc/en-us/articles/206543757-Add-content-to-your-site-with-blocks",
    },
    templates: {
      name: "Squarespace Help: Choosing the right template",
      url: "https://support.squarespace.com/hc/en-us/articles/206545337-Choosing-the-right-template",
    },
    fluidEngine: {
      name: "Squarespace Help: Edit your site with Fluid Engine",
      url: "https://support.squarespace.com/hc/en-us/articles/6421525446541-Edit-your-site-with-Fluid-Engine",
    },
    deviceView: {
      name: "Squarespace Help: Device view",
      url: "https://support.squarespace.com/hc/en-us/articles/206545667-Device-view",
    },
    app: {
      name: "Squarespace Help: Edit your site with the app",
      url: "https://support.squarespace.com/hc/en-us/articles/360002093708-Edit-your-site-with-the-Squarespace-app",
    },
    accessibility: { name: "Squarespace: Accessibility", url: "https://www.squarespace.com/accessibility" },
    accessibilityGuide: {
      name: "Squarespace Help: Make your site accessible",
      url: "https://support.squarespace.com/hc/en-us/articles/215129127-Accessibility-resources-at-Squarespace",
    },
  },
  checkedOn: "2026-11-12",
};
