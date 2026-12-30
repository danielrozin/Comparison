import type { UxProfile } from "./types";

/**
 * Google allows unaltered screenshots for instructional or informational use
 * without asking, but asks for approval in other cases and can request changes
 * (read 30 December 2026). So this uses our own drawing plus Google's own video.
 */
export const GOOGLE_MEET_UX: UxProfile = {
  slug: "google-meet",
  name: "Google Meet",
  feel: "Light: on a computer a meeting opens in the browser, with every control in one bar at the bottom.",
  media: {
    kind: "drawing-video",
    drawing: "video-call",
    youtubeId: "5mAVXDrTv4I",
    videoTitle: "How To: Change layout in Google Meet using Google Workspace for business",
    alt: "Simple drawing of a video call with four people in a grid and a row of buttons below",
    caption: "Our drawing of the layout. Press play for the real screen in Google's own video about changing the layout.",
    credit: { name: "Video: Google Workspace on YouTube", url: "https://www.youtube.com/watch?v=5mAVXDrTv4I" },
  },
  notes: {
    setup: {
      text: "You need a Google Account to start a meeting, and on a computer there is nothing to install. Guests can usually ask to join without an account, and someone in the meeting lets them in. Schools and companies can block this.",
      sources: ["start", "product", "joinComputer"],
    },
    learning: {
      text: "All controls are in one bar at the bottom, including microphone, camera, captions, raise hand and presenting. The people, chat and activities panels open from the same bar.",
      sources: ["screen"],
    },
    daily: {
      text: "Meet arranges the people on screen for you, or you can choose a fixed grid (up to 49 when nobody is presenting), one large speaker, or a speaker with others at the side. At no cost, a meeting holds up to 100 people for up to 60 minutes. Calls between two people have no time limit.",
      sources: ["layouts", "product"],
    },
    phone: {
      text: "iPhone and Android. You can start, schedule or join a meeting in the app. An On-the-Go mode turns off all video and keeps the sound, for when you are walking or traveling.",
      sources: ["startPhone", "joinAndroid", "onTheGo"],
    },
    accessibility: {
      text: "Google's November 2025 report for Meet on the web rates 15 WCAG 2.1 A and AA points as partly supported, among them focus order and, in its Gemini assistant, keyboard use. Google recommends Chrome with NVDA, JAWS, VoiceOver or ChromeVox. Meet has live captions.",
      sources: ["accessibilityReport", "screenReader", "accessibility"],
    },
  },
  sources: {
    start: {
      name: "Google Meet Help: Start or schedule a meeting",
      url: "https://support.google.com/meet/answer/9302870?hl=en&co=GENIE.Platform%3DDesktop",
    },
    product: { name: "Google Workspace: Google Meet", url: "https://workspace.google.com/products/meet/" },
    joinComputer: {
      name: "Google Meet Help: Join a meeting on a computer",
      url: "https://support.google.com/meet/answer/9303069?hl=en&co=GENIE.Platform%3DDesktop",
    },
    screen: {
      name: "Google Meet Help: The Meet layout on a computer",
      url: "https://support.google.com/meet/answer/10550593?hl=en",
    },
    layouts: {
      name: "Google Meet Help: View people in Meet",
      url: "https://support.google.com/meet/answer/9292748?hl=en&co=GENIE.Platform%3DDesktop",
    },
    startPhone: {
      name: "Google Meet Help: Start or schedule on iPhone",
      url: "https://support.google.com/meet/answer/9302870?hl=en&co=GENIE.Platform%3DiOS",
    },
    joinAndroid: {
      name: "Google Meet Help: Join a meeting on Android",
      url: "https://support.google.com/meet/answer/9303069?hl=en&co=GENIE.Platform%3DAndroid",
    },
    onTheGo: {
      name: "Google Meet Help: On-the-Go mode",
      url: "https://support.google.com/meet/answer/14000592?hl=en",
    },
    accessibilityReport: {
      name: "Google: Accessibility conformance report for Meet (PDF)",
      url: "https://services.google.com/fh/files/misc/gogle_meet_web_vpat.pdf",
    },
    screenReader: {
      name: "Google Meet Help: Use Meet with a screen reader",
      url: "https://support.google.com/meet/answer/15738543?hl=en",
    },
    accessibility: {
      name: "Google Meet Help: Accessibility in Google Meet",
      url: "https://support.google.com/meet/answer/16175468?hl=en&co=GENIE.Platform%3DAndroid",
    },
  },
  checkedOn: "2026-10-17",
};
