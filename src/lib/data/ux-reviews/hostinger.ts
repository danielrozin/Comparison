import type { UxProfile } from "./types";

/**
 * About Hostinger's AI Builder, which replaced its Website Builder and Horizons
 * in August 2026, not about its hosting panel.
 *
 * Hostinger's newsroom (copy of 31 December 2026) offers no product pictures for
 * publication, and its brand rules (copy of 22 December 2026) ask for permission.
 * So this uses our own drawing, of Manual mode, plus Hostinger's own video, which
 * is embedded in its help article on Manual mode.
 * The video is about the older Website Builder; the caption says so.
 */
export const HOSTINGER_UX: UxProfile = {
  slug: "hostinger",
  name: "Hostinger",
  feel: "Two builders in one: chat with the AI, or drag things around the page yourself.",
  media: {
    kind: "drawing-video",
    drawing: "site-canvas-toolbar",
    youtubeId: "OIZT-I1X8q8",
    videoTitle: "Hostinger Website Builder 2024 Overview: Key Features And Upcoming Updates",
    alt: "Simple drawing of a website builder with a narrow column of tools on the left, a bar with Preview and Publish on top, and a web page being edited in the middle",
    caption:
      "Our drawing of Manual mode. Press play for Hostinger's own video from December 2024 about Hostinger Website Builder. Its help page on Manual mode still shows it, but some screens may look different now.",
    credit: { name: "Video: Hostinger Academy on YouTube", url: "https://www.youtube.com/watch?v=OIZT-I1X8q8" },
  },
  notes: {
    setup: {
      text: "In your Hostinger dashboard, add a website, choose AI Builder and describe your site. Then pick a mode: Agentic, where you build by chatting with the AI, or Manual, where the AI makes a first version and you drag and drop from there. Agentic is chosen unless you change it.",
      sources: ["start"],
    },
    learning: {
      text: "In Manual mode, a toolbar on the left holds Elements, Pages, Styles, Blog, Store and AI tools. In Agentic mode you describe what you want in a chat, and the AI's work uses up credits.",
      sources: ["manual", "start"],
    },
    daily: {
      text: "Manual mode saves most changes by itself, and you press Publish to put them online. Agentic mode shows a live preview along with the chat. Each AI Builder plan comes with a number of AI credits, given once, and you can buy more.",
      sources: ["manual", "agentic", "pricing"],
    },
    phone: {
      text: "The builder opens in the browser on iPhone and Android, where you can edit text, pictures and pages, and publish. Hostinger says precise layout work is harder there. Its own app, for Android and iPhone, is for customers in the United States.",
      sources: ["phone"],
    },
    accessibility: {
      text: "Hostinger says it partly meets WCAG 2.2 AA, lists gaps such as low contrast and small touch targets, and says they are fixed or being worked on (September 2025). The statement doesn't say whether it covers the builder.",
      sources: ["accessibility"],
    },
  },
  sources: {
    start: {
      name: "Hostinger Help: How to use AI Builder",
      url: "https://www.hostinger.com/support/7266945-how-to-use-hostinger-ai-builder/",
    },
    manual: {
      name: "Hostinger Help: AI Builder manual mode",
      url: "https://www.hostinger.com/support/6611782-how-to-use-hostinger-ai-builder-manual-mode/",
    },
    agentic: {
      name: "Hostinger Help: AI Builder agentic mode",
      url: "https://www.hostinger.com/support/hostinger-ai-builder-agentic-mode-product-overview/",
    },
    pricing: { name: "Hostinger: AI Builder pricing", url: "https://www.hostinger.com/horizons/pricing" },
    phone: {
      name: "Hostinger Tutorials: Create a website with your phone",
      url: "https://www.hostinger.com/tutorials/how-to-create-website-with-your-phone/",
    },
    accessibility: {
      name: "Hostinger: Accessibility statement",
      url: "https://www.hostinger.com/legal/hostinger-accessibility-statement",
    },
  },
  checkedOn: "2026-12-11",
};
