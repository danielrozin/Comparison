import type { UxProfile } from "./types";

/**
 * The picture is the full window from the Quick Start page of Kdenlive's own
 * manual (caption there: "Kdenlive window with the tutorial files"). The manual's
 * footer says: "© Copyright licensed under the Creative Commons License SA 4.0
 * unless stated otherwise", linking to creativecommons.org/licenses/by-sa/4.0
 * (docs.kdenlive.org/en/getting_started/quickstart.html, copy of 30 December
 * 2026). Nothing else is stated for this picture, and the page gives no date for
 * it. Show it unaltered, with the licence named in the credit.
 *
 * Kdenlive's download page and manual disagree on the oldest macOS version that
 * works, so the notes leave that out.
 */
export const KDENLIVE_UX: UxProfile = {
  slug: "kdenlive",
  name: "Kdenlive",
  feel: "Everything in one window: your clips at the top left, two preview screens beside them, and the timeline below.",
  media: {
    kind: "image",
    whole: true,
    src: "https://docs.kdenlive.org/en/_images/kdenlive_main_window.webp",
    alt: "Kdenlive's main window, with a list of clips at the top left, two preview screens beside it, and an empty timeline with video and audio tracks below",
    caption:
      "A screenshot from Kdenlive's own manual, licensed CC BY-SA 4.0. The manual gives no date for it, so the current version may look different.",
    credit: {
      name: "Image: Kdenlive manual, CC BY-SA 4.0",
      url: "https://docs.kdenlive.org/en/getting_started/quickstart.html",
    },
  },
  notes: {
    setup: {
      text: "Make an empty folder, choose New from the File menu, and pick that folder and a video profile. If you're unsure of the profile, Kdenlive can suggest one when you add your first clip.",
      sources: ["quickStart"],
    },
    learning: {
      text: "The Project Bin lists your clips. One preview shows the original clip, the other shows your edited result. On the timeline, each track takes either video or audio. Saving keeps your project; to get a video file, you render it.",
      sources: ["projectBin", "quickStart", "timeline"],
    },
    daily: {
      text: "You drag clips onto the timeline, then trim and overlap them. Five ready-made layouts suit different jobs, such as editing, audio and color, and you can rearrange the panels. Kdenlive is free software.",
      sources: ["quickStart", "layouts", "customizing", "introduction"],
    },
    phone: {
      text: "We found no phone or tablet app. The download page offers versions for Windows, Mac and Linux only.",
      sources: ["download"],
    },
    accessibility: {
      text: "We found no accessibility report or WCAG statement on its site or in its manual. Many actions have keyboard shortcuts, and you can change them in the settings.",
      sources: ["shortcuts"],
    },
  },
  sources: {
    quickStart: {
      name: "Kdenlive Manual: Quick start",
      url: "https://docs.kdenlive.org/en/getting_started/quickstart.html",
    },
    projectBin: {
      name: "Kdenlive Manual: Project Bin",
      url: "https://docs.kdenlive.org/en/project_and_asset_management/project_bin.html",
    },
    timeline: {
      name: "Kdenlive Manual: Timeline",
      url: "https://docs.kdenlive.org/en/user_interface/timeline.html",
    },
    layouts: {
      name: "Kdenlive Manual: Workspace layouts",
      url: "https://docs.kdenlive.org/en/user_interface/workspace_layouts.html",
    },
    customizing: {
      name: "Kdenlive Manual: Customizing the interface",
      url: "https://docs.kdenlive.org/en/user_interface/customizing_interface.html",
    },
    introduction: {
      name: "Kdenlive Manual: Introduction",
      url: "https://docs.kdenlive.org/en/getting_started/introduction.html",
    },
    download: { name: "Kdenlive: Downloads", url: "https://kdenlive.org/download/" },
    shortcuts: {
      name: "Kdenlive Manual: Keyboard shortcuts",
      url: "https://docs.kdenlive.org/en/user_interface/shortcuts.html",
    },
  },
  checkedOn: "2026-12-30",
};
