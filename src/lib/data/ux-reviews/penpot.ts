import type { UxProfile } from "./types";

/**
 * Penpot's media kit links to "Product views", but on a file server our reader
 * couldn't open, and with no words on use. Its code is under the Mozilla Public
 * License 2.0; nothing we read says that this covers its screenshots (read
 * 30 December 2026). So this uses our own drawing plus Penpot's own video.
 */
export const PENPOT_UX: UxProfile = {
  slug: "penpot",
  name: "Penpot",
  feel: "A design canvas in the browser, with layouts that follow the same rules as real web pages.",
  media: {
    kind: "drawing-video",
    drawing: "canvas-panels",
    youtubeId: "vAkb4QQmbfk",
    videoTitle: "Get started with Penpot in under 5 minutes",
    alt: "Simple drawing of a design canvas holding several screens, with a list of layers on the left and a panel of settings on the right",
    caption: "Our drawing of the layout. Press play for the real screen in Penpot's own five-minute introduction from 2026.",
    credit: { name: "Video: Penpot on YouTube", url: "https://www.youtube.com/watch?v=vAkb4QQmbfk" },
  },
  notes: {
    setup: {
      text: "Sign up with an email address or another account, such as Google, then create a project and add a file to it. It runs in the browser, with nothing to install. You can also run it on your own server.",
      sources: ["cloudOrSelfHost", "beginners"],
    },
    learning: {
      text: "Boards are containers, for a screen or a printed page for example, and can hold other boards. Flex and Grid layouts arrange what is inside. They are built on CSS, the language that styles web pages.",
      sources: ["layers", "layouts"],
    },
    daily: {
      text: "You draw in a practically endless area, with a toolbar, a list of layers and a sidebar for the selected layer's properties. Changes save by themselves. The free cloud plan allows up to eight team members and 10 GB.",
      sources: ["interface", "workspace", "pricing"],
    },
    phone: {
      text: "We found no phone app on Penpot's site or in its help center. In June 2026 it listed a version of View mode, its presentation screen, that adapts to phones. It called that a direction under consideration, not a promise.",
      sources: ["home", "helpCenter", "interface", "plans"],
    },
    accessibility: {
      text: "We found no accessibility report or WCAG statement for Penpot itself on its site, its security page or in its help center.",
      sources: ["home", "security", "helpCenter"],
    },
  },
  sources: {
    cloudOrSelfHost: {
      name: "Penpot Help: Cloud or self-host",
      url: "https://help.penpot.app/user-guide/first-steps/cloud-selfhost/",
    },
    beginners: {
      name: "Penpot: A beginner's guide",
      url: "https://penpot.app/blog/penpot-ui-design-software-a-beginners-guide/",
    },
    layers: { name: "Penpot Help: Layers", url: "https://help.penpot.app/user-guide/designing/layers/" },
    layouts: {
      name: "Penpot Help: Flexible layouts",
      url: "https://help.penpot.app/user-guide/designing/flexible-layouts/",
    },
    interface: {
      name: "Penpot Help: Interface tour",
      url: "https://help.penpot.app/user-guide/first-steps/the-interface/",
    },
    workspace: {
      name: "Penpot Help: Workspace basics",
      url: "https://help.penpot.app/user-guide/designing/workspace-basics/",
    },
    pricing: { name: "Penpot: Pricing", url: "https://penpot.app/pricing" },
    home: { name: "Penpot: Home page", url: "https://penpot.app/" },
    helpCenter: { name: "Penpot: Help center", url: "https://help.penpot.app/" },
    plans: {
      name: "Penpot Community: What's coming (June 2026)",
      url: "https://community.penpot.app/t/not-a-roadmap-but-whats-coming-in-penpot-june-2026/10628",
    },
    security: { name: "Penpot: Security and compliance", url: "https://penpot.app/security-and-compliance" },
  },
  checkedOn: "2026-10-26",
};
