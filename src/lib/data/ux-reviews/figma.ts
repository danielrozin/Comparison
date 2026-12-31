import type { UxProfile } from "./types";

/**
 * Figma's brand page clears product screens only "for educational purposes" in
 * teaching materials and school projects (figma.com/using-the-figma-brand, read
 * 30 December 2026). So this uses our own drawing plus Figma's own video.
 */
export const FIGMA_UX: UxProfile = {
  slug: "figma",
  name: "Figma",
  feel: "One large canvas of screens, with layers and pages on the left and the details of what you select on the right.",
  media: {
    kind: "drawing-video",
    drawing: "canvas-panels",
    youtubeId: "zt-Zr57Vfzs",
    videoTitle: "Navigate Figma Design files: Figma Design for beginners [3 of 13]",
    alt: "Simple drawing of a design canvas holding several screens, with a list of layers on the left and a panel of settings on the right",
    caption: "Our drawing of the layout. Press play for the real screen in Figma's own beginner course from July 2025.",
    credit: { name: "Video: Figma on YouTube", url: "https://www.youtube.com/watch?v=zt-Zr57Vfzs" },
  },
  notes: {
    setup: {
      text: "Sign up with an email address or a Google account, open Drafts and choose Design to start a file. It works in a web browser, and there are apps for Mac and Windows.",
      sources: ["account", "firstFile", "requirements"],
    },
    learning: {
      text: "Screens are drawn inside frames, which hold shapes, images and text. Next come components, which are elements you reuse, and auto layout, which arranges what is inside a frame for you.",
      sources: ["frames", "components", "autoLayout"],
    },
    daily: {
      text: "You work on a canvas. The left sidebar lists layers and pages, and the right one shows the properties of what you select. The free Starter plan includes three Design and Sites files in total, plus unlimited drafts, which others can only view.",
      sources: ["designFiles", "starter"],
    },
    phone: {
      text: "iPhone and Android. You can view and comment on files and try out prototypes. Design files can't be edited in the app. On an iPad you can also edit FigJam boards.",
      sources: ["mobileApp"],
    },
    accessibility: {
      text: "Figma says it is working toward WCAG 2.2 AA. Both phone apps work with the built-in screen readers, VoiceOver and TalkBack. Its trust center lists an accessibility report (VPAT), which we couldn't open there.",
      sources: ["accessibility", "trustCenter"],
    },
  },
  sources: {
    account: {
      name: "Figma Help: Create a Figma account",
      url: "https://help.figma.com/hc/en-us/articles/360039811114-Create-a-Figma-account",
    },
    firstFile: {
      name: "Figma Help: Create your first design file",
      url: "https://help.figma.com/hc/en-us/articles/30926129986199-FD4B-Create-your-first-design-file",
    },
    requirements: {
      name: "Figma Help: System requirements",
      url: "https://help.figma.com/hc/en-us/articles/360039827194-What-are-the-system-requirements-for-Figma",
    },
    frames: {
      name: "Figma Help: Frames",
      url: "https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma-Design",
    },
    components: {
      name: "Figma Help: Guide to components",
      url: "https://help.figma.com/hc/en-us/articles/360038662654-Guide-to-components-in-Figma",
    },
    autoLayout: {
      name: "Figma Help: Guide to auto layout",
      url: "https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout",
    },
    designFiles: {
      name: "Figma Help: Explore design files",
      url: "https://help.figma.com/hc/en-us/articles/15297425105303-Explore-design-files",
    },
    starter: {
      name: "Figma Help: Starter plan overview",
      url: "https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview",
    },
    mobileApp: {
      name: "Figma Help: Guide to the mobile app",
      url: "https://help.figma.com/hc/en-us/articles/1500007537281-Guide-to-the-Figma-mobile-app",
    },
    accessibility: {
      name: "Figma Help: Accessibility at Figma",
      url: "https://help.figma.com/hc/en-us/articles/35063862380311-Accessibility-at-Figma",
    },
    trustCenter: { name: "Figma: Trust center", url: "https://compliance.figma.com/" },
  },
  checkedOn: "2026-12-07",
};
