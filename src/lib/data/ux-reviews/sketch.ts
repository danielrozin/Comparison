import type { UxProfile } from "./types";

/**
 * Sketch offers screens to the press: "You can also download our media kit to get
 * logos, app icons, and screenshots" (sketch.com/press, read 30 December 2026).
 * They come only inside a zip file, which we did not download, so there is no
 * picture address to use. So this uses our own drawing plus Sketch's own video.
 */
export const SKETCH_UX: UxProfile = {
  slug: "sketch",
  name: "Sketch",
  feel: "A Mac app first: you design on the Mac, and others look and comment in a browser or on an iPhone or iPad.",
  media: {
    kind: "drawing-video",
    drawing: "canvas-minimap",
    youtubeId: "4ZPV0lWCHGg",
    videoTitle: "New in Sketch: A fresh design, an all-new Inspector, wrap for stacks, and so much more",
    alt: "Simple drawing of a Mac window with a list of pages and layers, one screen on a wide canvas, a small map of the canvas in the corner and a panel of settings",
    caption: "Our drawing of the layout. Press play for the real screen in Sketch's own short video about its redesign.",
    credit: { name: "Video: Sketch on YouTube", url: "https://www.youtube.com/watch?v=4ZPV0lWCHGg" },
  },
  notes: {
    setup: {
      text: "Create an account, download the Mac app and press the plus icon in the Workspace window. The first 30 days are free, with no payment details. The app runs on macOS only.",
      sources: ["setUp", "newDocument"],
    },
    learning: {
      text: "Frames hold a whole design or part of one, and can sit inside each other. A component has one source and as many copies, called instances, as you like. Until version 2026.4, components were called Symbols.",
      sources: ["frames", "components"],
    },
    daily: {
      text: "You design on an endless canvas. The Layer List shows pages and layers, and the Inspector shows the settings of what you select. After the trial, designing needs a paid plan or license. Viewing and commenting stay free.",
      sources: ["interface", "pricing"],
    },
    phone: {
      text: "iPhone and iPad. You can view documents and prototypes, comment, and see changes live as you edit on the Mac. Designing happens in the Mac app. The Mac-only license doesn't include the phone app.",
      sources: ["ios", "whatIsSketch"],
    },
    accessibility: {
      text: "We found no accessibility report or WCAG statement on Sketch's help, documentation, security or legal pages.",
      sources: ["helpCenter", "docs", "security", "legal"],
    },
  },
  sources: {
    setUp: {
      name: "Sketch Docs: Setting up Sketch",
      url: "https://www.sketch.com/docs/getting-started/setting-up-sketch/",
    },
    newDocument: {
      name: "Sketch Docs: Creating and opening documents",
      url: "https://www.sketch.com/docs/getting-started/creating-opening-and-viewing-documents/",
    },
    frames: { name: "Sketch Docs: Frames", url: "https://www.sketch.com/docs/designing/frames/" },
    components: { name: "Sketch Docs: Components", url: "https://www.sketch.com/docs/designing/symbols/" },
    interface: {
      name: "Sketch Docs: The Mac app interface",
      url: "https://www.sketch.com/docs/interface-and-settings/the-mac-app-interface/",
    },
    pricing: { name: "Sketch: Pricing", url: "https://www.sketch.com/pricing/" },
    ios: { name: "Sketch Docs: Sketch for iOS", url: "https://www.sketch.com/docs/getting-started/sketch-for-ios/" },
    whatIsSketch: {
      name: "Sketch Docs: What is Sketch?",
      url: "https://www.sketch.com/docs/getting-started/what-is-sketch/",
    },
    helpCenter: { name: "Sketch: Help center", url: "https://www.sketch.com/support/" },
    docs: { name: "Sketch: Documentation", url: "https://www.sketch.com/docs/" },
    security: { name: "Sketch: Security", url: "https://www.sketch.com/security/" },
    legal: { name: "Sketch: Terms and policies", url: "https://www.sketch.com/legal/" },
  },
  checkedOn: "2026-12-16",
};
