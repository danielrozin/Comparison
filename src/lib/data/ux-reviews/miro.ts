import type { UxProfile } from "./types";

/**
 * We found no press kit with product screens on miro.com (30 December 2026). So
 * this uses our own drawing plus Miro's own video.
 */
export const MIRO_UX: UxProfile = {
  slug: "miro",
  name: "Miro",
  feel: "Open-ended: one endless board that you move around and fill with sticky notes, shapes and text.",
  media: {
    kind: "drawing-video",
    drawing: "whiteboard",
    youtubeId: "sxqdN2eD59Q",
    videoTitle: "Miro 101: Create Your First Board (2026)",
    alt: "Simple drawing of a large whiteboard with sticky notes grouped in a frame, a narrow bar of tools on the left, and a Share button at the top right",
    caption: "Our drawing of the layout. Press play for the real screen in Miro's own beginner video from February 2026.",
    credit: { name: "Video: Miro on YouTube", url: "https://www.youtube.com/watch?v=sxqdN2eD59Q" },
  },
  notes: {
    setup: {
      text: "On the Home dashboard, press Create and choose Board. You can start from an empty board or pick a ready-made template.",
      sources: ["createBoard"],
    },
    learning: {
      text: "A board has no edges. You drag to move around and scroll or pinch to zoom, and frames act like pages inside it. Tools for notes, text and shapes are in a bar on the left.",
      sources: ["start", "navigation", "toolbars"],
    },
    daily: {
      text: "Boards save by themselves. The free plan has unlimited members, but only your team's three newest boards can be edited: older ones become view-only, and everyone on the team can open every board.",
      sources: ["start", "freePlan", "plans"],
    },
    phone: {
      text: "iPhone and Android. You can add notes, text, shapes, drawings, comments and photos. Templates, voting, video chat, presenting and exporting a board don't work in the app.",
      sources: ["mobileApp"],
    },
    accessibility: {
      text: "Miro says it aims for WCAG 2.2 AA, and that objects can be added and changed with the keyboard alone or a screen reader. An audit in early 2026 found 188 issues; in March, Miro said most were fixed. Its March 2026 report is sent on request.",
      sources: ["accessibility", "changelog", "accessibilityHelp"],
    },
  },
  sources: {
    createBoard: {
      name: "Miro Help: Create a board",
      url: "https://help.miro.com/hc/en-us/articles/360017571974-Create-a-Miro-board",
    },
    start: { name: "Miro Help: How to start", url: "https://help.miro.com/hc/en-us/articles/360017571954-How-to-Start" },
    navigation: {
      name: "Miro Help: Mouse, trackpad or touchscreen",
      url: "https://help.miro.com/hc/en-us/articles/360017731053-Navigation-mode",
    },
    toolbars: { name: "Miro Help: Toolbars", url: "https://help.miro.com/hc/en-us/articles/360017730553-Toolbars" },
    freePlan: { name: "Miro Help: Free plan", url: "https://help.miro.com/hc/articles/360017730373" },
    plans: {
      name: "Miro Help: Plans and pricing",
      url: "https://help.miro.com/hc/en-us/articles/360014270500-Understanding-Miro-plans-and-pricing",
    },
    mobileApp: { name: "Miro Help: Mobile app", url: "https://help.miro.com/hc/en-us/articles/360017572834-Mobile-app" },
    accessibility: { name: "Miro: Accessibility", url: "https://miro.com/accessibility/" },
    changelog: { name: "Miro: Accessibility changelog", url: "https://miro.com/accessibility/changelog/" },
    accessibilityHelp: {
      name: "Miro Help: Overview of accessibility",
      url: "https://help.miro.com/hc/en-us/articles/19506114302354-Overview-of-Miro-Accessibility",
    },
  },
  checkedOn: "2026-12-15",
};
