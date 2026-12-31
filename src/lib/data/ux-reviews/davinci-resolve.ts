import type { UxProfile } from "./types";

/**
 * Blackmagic Design's media pages offer no software screens to publish and say:
 * "All items on this website are copyright Blackmagic Design Pty. Ltd. 2026, all
 * rights reserved" (read 30 December 2026). So this uses our own drawing plus
 * Blackmagic Design's own video.
 *
 * The beginner's guide for version 20 could not be opened, so the first steps come
 * from the one for version 17, and the note says so.
 */
export const DAVINCI_RESOLVE_UX: UxProfile = {
  slug: "davinci-resolve",
  name: "DaVinci Resolve",
  feel: "Several workspaces in one program: you move between pages for cutting, color, effects and sound as the video takes shape.",
  media: {
    kind: "drawing-video",
    drawing: "timeline-pages",
    youtubeId: "fYlwId_z_yU",
    videoTitle: "DaVinci Resolve 17 Edit Training - Introduction to Editing Part 1",
    alt: "Simple drawing of a video editor with clips at the top left, two preview screens beside them, a timeline below, and a row of page buttons along the bottom edge",
    caption:
      "Our drawing of the edit page. Press play for the real screen in Blackmagic Design's own training video from January 2022. It shows version 17, so newer versions may look different.",
    credit: { name: "Video: Blackmagic Design on YouTube", url: "https://www.youtube.com/watch?v=fYlwId_z_yU" },
  },
  notes: {
    setup: {
      text: "The Project Manager opens first: press New Project, name it and press Create, then import a folder of clips into the media pool. These steps are from the maker's beginner's guide to version 17.",
      sources: ["beginnersGuide"],
    },
    learning: {
      text: "The program is divided into pages, each a workspace for one task: Media, Photo, Cut, Edit, Fusion for effects, Color, Fairlight for sound, and Deliver for exporting. The maker's training page has books to download as PDFs, and videos.",
      sources: ["overview", "training"],
    },
    daily: {
      text: "On the edit page, clips sit at the top left, with the original clip and your edit in two viewers. The free version handles most 8-bit video at up to 60 frames per second and Ultra HD size.",
      sources: ["editPage", "overview"],
    },
    phone: {
      text: "There is an iPad app but no iPhone app listed, and we found no Android app. The App Store listing names the Cut, Color, Photo and Deliver pages for iPad, but no Edit page. Older iPads may be limited to HD.",
      sources: ["appStore"],
    },
    accessibility: {
      text: "We found no accessibility report or WCAG statement on Blackmagic Design's site. On the App Store, it has not said which accessibility features the iPad app supports.",
      sources: ["appStore"],
    },
  },
  sources: {
    beginnersGuide: {
      name: "Blackmagic Design: Beginner's Guide to DaVinci Resolve 17 (PDF)",
      url: "https://documents.blackmagicdesign.com/UserManuals/DaVinci-Resolve-17-Beginners-Guide.pdf",
    },
    overview: {
      name: "Blackmagic Design: DaVinci Resolve",
      url: "https://www.blackmagicdesign.com/products/davinciresolve",
    },
    training: {
      name: "Blackmagic Design: DaVinci Resolve training",
      url: "https://www.blackmagicdesign.com/products/davinciresolve/training",
    },
    editPage: {
      name: "Blackmagic Design: The edit page",
      url: "https://www.blackmagicdesign.com/products/davinciresolve/edit",
    },
    appStore: {
      name: "App Store: DaVinci Resolve for iPad",
      url: "https://apps.apple.com/us/app/davinci-resolve-for-ipad/id1581363826",
    },
  },
  checkedOn: "2026-12-04",
};
