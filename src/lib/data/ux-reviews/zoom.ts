import type { UxProfile } from "./types";

/**
 * Zoom's brand page allows its screens to be shown only unaltered and not in a
 * way that comments negatively on Zoom, which an independent comparison can't
 * promise (read 30 December 2026). So this uses our own drawing plus Zoom's own
 * video.
 */
export const ZOOM_UX: UxProfile = {
  slug: "zoom",
  name: "Zoom",
  feel: "Built around the meeting: people on screen, a row of buttons below, and chat and calendar in tabs outside it.",
  media: {
    kind: "drawing-video",
    drawing: "video-call",
    youtubeId: "pAMDxH_H_Cs",
    videoTitle: "How to Join a Zoom Meeting",
    alt: "Simple drawing of a video call with four people in a grid and a row of buttons below",
    caption:
      "Our drawing of the layout. Press play for the real screen in Zoom's own video from December 2021. Some buttons may look different now.",
    credit: { name: "Video: Zoom on YouTube", url: "https://www.youtube.com/watch?v=pAMDxH_H_Cs" },
  },
  notes: {
    setup: {
      text: "Sign up, download the app, then press Schedule, name the meeting, pick a time and save. People you invite don't need an account, unless the host requires them to sign in.",
      sources: ["newUsers", "schedule", "noAccount"],
    },
    learning: {
      text: "On a computer, audio, video, participants, chat and sharing are buttons in a bar at the bottom. Outside a meeting, a bar on the left holds tabs such as chat and calendar, and you can rearrange them.",
      sources: ["controls", "desktopApp"],
    },
    daily: {
      text: "You switch between one large speaker and a grid of up to 25 or 49 people per screen, depending on your computer. Almost all meetings hosted by free users are limited to 40 minutes.",
      sources: ["layouts", "timeLimits"],
    },
    phone: {
      text: "iPhone and Android. The Home tab shows your day and lets you start, join or schedule a meeting. In a meeting, screen sharing is under More, and with three or more people you swipe to reach the grid.",
      sources: ["mobileApp", "schedule", "controls", "layouts"],
    },
    accessibility: {
      text: "Zoom publishes a report for each app. Its March 2026 reports check them against WCAG 2.2 AA: the Windows one lists no gaps, and the phone one lists one, because some features, such as chat outside meetings, work only upright. Zoom says it supports NVDA, JAWS, VoiceOver and TalkBack.",
      sources: ["accessibility", "windowsReport", "mobileReport", "accessibilityFaq"],
    },
  },
  sources: {
    newUsers: {
      name: "Zoom Support: Getting started for new users",
      url: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0061316",
    },
    schedule: {
      name: "Zoom Support: Scheduling meetings",
      url: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060700",
    },
    noAccount: {
      name: "Zoom Support: Joining without an account",
      url: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0059553",
    },
    controls: {
      name: "Zoom Support: Participant controls in a meeting",
      url: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0062674",
    },
    desktopApp: {
      name: "Zoom Support: The Zoom Workplace desktop app",
      url: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064516",
    },
    layouts: {
      name: "Zoom Support: Video layouts",
      url: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0063672",
    },
    timeLimits: {
      name: "Zoom Support: Time limits for meetings",
      url: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0067966",
    },
    mobileApp: {
      name: "Zoom Support: The Zoom Workplace mobile app",
      url: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0063582",
    },
    accessibility: { name: "Zoom: Accessibility", url: "https://www.zoom.com/en/accessibility/" },
    windowsReport: {
      name: "Zoom: Accessibility report for the Windows app (PDF)",
      url: "https://media.zoom.com/download/assets/Zoom+Workplace+for+Desktop+-+Windows+VPAT.pdf/c1ee7714878511f1b2fdbe0ffe91e8e9",
    },
    mobileReport: {
      name: "Zoom: Accessibility report for the phone apps (PDF)",
      url: "https://media.zoom.com/download/assets/Zoom+Workplace+for+Mobile+VPAT.pdf/c32bcd3e878511f182c7ae41be7d3ead",
    },
    accessibilityFaq: { name: "Zoom: Accessibility FAQ", url: "https://www.zoom.com/en/accessibility/faq/" },
  },
  checkedOn: "2026-10-21",
};
