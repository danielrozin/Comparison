import type { UxProfile } from "./types";

/**
 * Canva's media kit page and most of its help pages refused our reader
 * (30 December 2026), so we found no words that clear its product screens for
 * publication. So this uses our own drawing plus Canva's own video.
 *
 * Its page on the free plan came without a copy date. It carries a 2026 notice.
 */
export const CANVA_UX: UxProfile = {
  slug: "canva",
  name: "Canva",
  feel: "Template first: you open a ready-made design, then swap its text, pictures and colors from a panel at the side.",
  media: {
    kind: "drawing-video",
    drawing: "design-side-panel",
    youtubeId: "DQzdCz6KTt8",
    videoTitle: "Create a design | Getting Started with Canva for Education course",
    alt: "Simple drawing of a design tool with a narrow strip of buttons and a panel of templates on the left, next to one page being designed",
    caption:
      "Our drawing of the layout. Press play for the real screen in Canva's own video from December 2022, made for teachers. Some buttons may look different now.",
    credit: { name: "Video: Canva on YouTube", url: "https://www.youtube.com/watch?v=DQzdCz6KTt8" },
  },
  notes: {
    setup: {
      text: "Create an account or sign in, look through the templates and open the one you like in the editor. Every part of a template can be changed.",
      sources: ["beginners"],
    },
    learning: {
      text: "Most of what you add comes from the side panel: Elements for graphics, Text for headings and body text, and Uploads for your own files. You drag an item onto the design and change it there.",
      sources: ["beginners"],
    },
    daily: {
      text: "Designs save by themselves as you work, and you can download, share or print them. The free plan has 5 GB of storage, one Brand Kit with three colors, and limited use of the AI tools.",
      sources: ["beginners", "freePlan"],
    },
    phone: {
      text: "iPhone, iPad and Android. Five tabs run along the bottom: Canva AI, Create, Templates, Your Designs and More. Canva's guides to the app don't list what it lacks compared with a computer.",
      sources: ["mobileApp", "requirements"],
    },
    accessibility: {
      text: "Canva says its core product supports WCAG 2.1 AA, and that it tests with VoiceOver, NVDA and JAWS. The latest web app report we could open, from October 2023, still lists gaps, such as keyboard focus that moves unpredictably.",
      sources: ["accessibility", "webReport"],
    },
  },
  sources: {
    beginners: {
      name: "Canva: A beginner's guide to using Canva",
      url: "https://www.canva.com/learn/how-to-canva-beginners-guide/",
    },
    freePlan: {
      name: "Canva: What each plan includes",
      url: "https://www.canva.com/learn/everything-about-canvas-new-pricing/",
    },
    mobileApp: {
      name: "Canva Help: Navigate the mobile app",
      url: "https://www.canva.com/en_in/help/navigate-canva-mobile-app/",
    },
    requirements: {
      name: "Canva Help: Technical requirements",
      url: "https://www.canva.com/en_in/help/technical-requirements/",
    },
    accessibility: { name: "Canva: Accessibility", url: "https://www.canva.com/accessibility/" },
    webReport: {
      name: "Canva: Accessibility report for the web app, October 2023 (PDF)",
      url: "https://content-management-files.canva.com/307e4321-765b-4997-bfea-a5f9afd0be13/ACR-Canva-WebApp-Oct-2023.pdf",
    },
  },
  checkedOn: "2026-12-10",
};
