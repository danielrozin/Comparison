import type { UxProfile } from "./types";

/**
 * Lucid's brand page (lucid.co/brand, which opens its brand book on brandpad.io)
 * offers logos, not product screens, and asks to "Contact the brand creative team
 * for usage guidance and approvals" (read 30 December 2026). So this uses our own
 * drawing plus Lucid's own video, which is older than the editor it brought out
 * in 2026.
 *
 * Lucid's requirements page lists a Lucidchart app for Android 11 or later, but we
 * found no help page or store page for it, so the phone note says only that it is
 * listed there.
 */
export const LUCIDCHART_UX: UxProfile = {
  slug: "lucidchart",
  aliases: ["lucidchart-documentation"],
  name: "Lucidchart",
  feel: "A drawing board for diagrams: pick a shape, drop it on the canvas, and draw lines out to the next one.",
  media: {
    kind: "drawing-video",
    drawing: "diagram-canvas",
    youtubeId: "kM1B-jQUeVI",
    videoTitle: "Getting Started in Lucidchart in Under 5 Minutes",
    alt: "Simple drawing of a diagram editor with a panel of shapes on the left, a small flowchart on the canvas, and a style panel on the right",
    caption:
      "Our drawing of the layout. Press play for the real screen in Lucid's own video from April 2022. It shows an older editor, so the current one looks different.",
    credit: { name: "Video: Lucid Software on YouTube", url: "https://www.youtube.com/watch?v=kM1B-jQUeVI" },
  },
  notes: {
    setup: {
      text: "Press New, choose Lucidchart, then start from a blank document, a template or an AI prompt. You can also import a file.",
      sources: ["welcome"],
    },
    learning: {
      text: "Shapes come in libraries, such as Flowchart, in the panel on the left. You drag one onto the canvas, then pull a line out of it to add the next. Colors, text and lines are styled in a panel on the right.",
      sources: ["welcome", "shapes"],
    },
    daily: {
      text: "You build on the canvas and add pages along the bottom. The free plan allows three editable documents with 60 shapes each. Some libraries, such as mind maps and wireframes, need a paid plan.",
      sources: ["welcome", "freePlan", "libraries"],
    },
    phone: {
      text: "The iPhone and iPad app can edit documents and is for Team and Enterprise plans. Layers, links and revision history don't work in it. Lucid also lists an Android app, and any account can use a phone browser.",
      sources: ["iosApp", "requirements"],
    },
    accessibility: {
      text: "Lucidchart's February 2026 report checks it against WCAG 2.1 AA and finds 16 points only partly met and one not met. Some options can't be reached by keyboard, for example. Lucid says it works best with the NVDA and JAWS screen readers.",
      sources: ["report", "screenReaders"],
    },
  },
  sources: {
    welcome: {
      name: "Lucid Help: Welcome to Lucidchart",
      url: "https://help.lucid.co/hc/en-us/articles/11970952773652-Welcome-to-Lucidchart",
    },
    shapes: {
      name: "Lucid Help: Add and customize shapes",
      url: "https://help.lucid.co/hc/en-us/articles/16390096079764-Add-and-customize-shapes-in-Lucidchart",
    },
    freePlan: { name: "Lucid: Lucidchart free plan and trial", url: "https://lucid.co/lucidchart/trial" },
    libraries: {
      name: "Lucid Help: Shape libraries",
      url: "https://help.lucid.co/hc/en-us/articles/14931750819476-Shape-libraries-in-Lucidchart",
    },
    iosApp: {
      name: "Lucid Help: Lucidchart on iPhone and iPad",
      url: "https://help.lucid.co/hc/en-us/articles/16287878424852-Use-Lucidchart-on-the-iOS-mobile-app",
    },
    requirements: {
      name: "Lucid Help: System requirements",
      url: "https://help.lucid.co/hc/en-us/articles/360049892331-System-requirements-for-optimized-Lucid-performance",
    },
    report: {
      name: "Lucid: Lucidchart accessibility report (PDF, February 2026)",
      url: "https://corporate-assets.lucid.co/co/f8a724c0-ff8c-44df-8552-7cb4b588f972.pdf",
    },
    screenReaders: {
      name: "Lucid Help: Use a screen reader",
      url: "https://help.lucid.co/hc/en-us/articles/34150317241876-Use-a-screen-reader-in-Lucid",
    },
  },
  checkedOn: "2026-12-28",
};
