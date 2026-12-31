import type { UxProfile } from "./types";

/**
 * We found no page where Shotcut offers its screenshots for publication (30
 * December 2026). So this uses our own drawing plus Shotcut's own video.
 *
 * Its tutorials page also shows videos made by others: "Introduction and
 * Overview" is by James Woo and "Full Tutorial" is by Teacher's Tech. This one is
 * on Shotcut's own channel. YouTube marks it unlisted, with a Creative Commons
 * Attribution license, and Shotcut shows it on its tutorials page.
 */
export const SHOTCUT_UX: UxProfile = {
  slug: "shotcut",
  name: "Shotcut",
  feel: "Made of panels: you open a clip, add it to the timeline, and switch panels on or rearrange them as you need them.",
  media: {
    kind: "drawing-video",
    drawing: "timeline-editor",
    youtubeId: "j9xb1Rzn2Sg",
    videoTitle: "Shotcut Tutorial: Keyframes",
    alt: "Simple drawing of a video editor with a list on the left, a preview screen beside it, and a timeline with video and audio tracks along the bottom",
    caption:
      "Our drawing of the layout. Press play for the real screen in Shotcut's own tutorial about keyframes, from May 2018. The current version may look different.",
    credit: { name: "Video: Shotcut on YouTube", url: "https://www.youtube.com/watch?v=j9xb1Rzn2Sg" },
  },
  notes: {
    setup: {
      text: "The first screen asks for a projects folder and a project name; then press Start. Video settings are automatic unless you choose them: Shotcut takes them from the first file you add to the Timeline or Playlist.",
      sources: ["newProject"],
    },
    learning: {
      text: "The Source player shows the clip you have open. The Playlist is a simple list of files, and the Timeline is where you layer and trim them. Most effects are called filters.",
      sources: ["timeline", "userGuide", "blindUsers"],
    },
    daily: {
      text: "You drag clips onto a track, or press A to add the open clip to the end. Six ready-made layouts suit jobs such as editing, color and audio, and you can drag panels to other places.",
      sources: ["timeline", "layouts", "panels"],
    },
    phone: {
      text: "The download page offers Windows, Mac and Linux only. In January 2022 the project warned that a supposed Android version was not its own.",
      sources: ["download", "androidWarning"],
    },
    accessibility: {
      text: "Asked in July 2026, the project said it has no accessibility report. Its guide for blind users, from 2019, calls the timeline the least accessible part and says you can work without it.",
      sources: ["reportAnswer", "blindUsers", "visuallyImpaired"],
    },
  },
  sources: {
    newProject: { name: "Shotcut Documentation: New Project", url: "https://forum.shotcut.org/t/new-project/12978/1" },
    timeline: {
      name: "Shotcut Documentation: About the Timeline",
      url: "https://forum.shotcut.org/t/about-the-timeline/12952/1",
    },
    userGuide: {
      name: "Shotcut Documentation: User guide contents",
      url: "https://forum.shotcut.org/t/user-guide-table-of-contents/43285",
    },
    layouts: { name: "Shotcut Documentation: Layouts", url: "https://forum.shotcut.org/t/view-layout/12942/1" },
    panels: {
      name: "Shotcut Documentation: Adjusting panels",
      url: "https://forum.shotcut.org/t/adjusting-panels-in-the-user-interface/12980/1",
    },
    download: { name: "Shotcut: Download", url: "https://www.shotcut.org/download/" },
    androidWarning: {
      name: "Shotcut Forum: False Android version (January 2022)",
      url: "https://forum.shotcut.org/t/false-android-version/31749",
    },
    reportAnswer: {
      name: "Shotcut Forum: Accessibility report question (July 2026)",
      url: "https://forum.shotcut.org/t/accessibility-conformance-report-vpat-for-shotcut/51743",
    },
    blindUsers: {
      name: "Shotcut Documentation: A guide for blind users (2019)",
      url: "https://forum.shotcut.org/t/a-guide-for-blind-users/13213",
    },
    visuallyImpaired: {
      name: "Shotcut Forum: Accessibility for the visually impaired (April 2025)",
      url: "https://forum.shotcut.org/t/accessibility-for-the-visually-impaired/48171",
    },
  },
  checkedOn: "2026-10-03",
};
