import type { UxProfile } from "./types";

/**
 * We found no page where Waze clears its screenshots for publication, and could not
 * confirm a video on its own channel (YouTube did not open for our reader). So this is
 * our own drawing, with a link to Waze's App Store page, which shows its screens.
 */
export const WAZE_UX: UxProfile = {
  slug: "waze",
  aliases: ["waze-hazards"],
  name: "Waze",
  feel: "A driving app where other drivers warn you about what's ahead, and you can warn them.",
  media: {
    kind: "drawing",
    drawing: "map-driving-reports",
    alt: "Simple drawing of a phone held upright with a road map, a route line with two warning markers on it, a speed circle at the bottom left and a round report button at the bottom right",
    caption: "Our drawing of the layout. The real screens are on Waze's App Store page.",
    credit: { name: "App Store: Waze", url: "https://apps.apple.com/us/app/waze-navigation-live-traffic/id323229106" },
  },
  notes: {
    setup: {
      text: "Install the app, tap Get Started, accept the terms and sign up with a Google account or an email address. You can also continue as a guest. You must be at least 16. Waze is free.",
      sources: ["account", "cost"],
    },
    learning: {
      text: "The main thing to learn is the Report button: tap it, then pick what you see, such as traffic, police, a crash or a hazard. If someone else's report is out of date, tap Not there. In some countries you can just say what you see.",
      sources: ["hazard", "talk"],
    },
    daily: {
      text: "You drive with a map, voice directions, your speed next to the speed limit and warnings of what's ahead. It needs a connection to work out a route. If the signal drops, directions go on, but live reports and new routes stop.",
      sources: ["about", "faq", "cameras"],
    },
    phone: {
      text: "The app needs iOS 18 or Android 10, or later. It also shows on the car's screen through CarPlay and Android Auto. Some settings, such as Siri Shortcuts, are changed on the phone, not in the car.",
      sources: ["cost", "about", "siri"],
    },
    accessibility: {
      text: "We found no public accessibility report: Waze isn't on Google's list of reports, and its App Store page says it hasn't yet indicated which accessibility features the app supports. You can report by voice where that's available.",
      sources: ["reports", "appStore", "talk"],
    },
  },
  sources: {
    account: { name: "Waze Help: Create a Waze account", url: "https://support.google.com/waze/answer/6262597?hl=en" },
    cost: { name: "Waze Help: Availability and cost", url: "https://support.google.com/waze/answer/6071125?hl=en" },
    hazard: { name: "Waze Help: Report road hazards", url: "https://support.google.com/waze/answer/13739290?hl=en" },
    talk: { name: "Waze Help: Talk to Waze to report", url: "https://support.google.com/waze/answer/15714791?hl=en" },
    about: { name: "Waze: About", url: "https://www.waze.com/about" },
    faq: { name: "Waze: FAQ", url: "https://www.waze.com/faq" },
    cameras: { name: "Waze Help: Manage camera alerts", url: "https://support.google.com/waze/answer/7052887?hl=en" },
    siri: { name: "Waze Help: Use Siri Shortcuts", url: "https://support.google.com/waze/answer/9245980?hl=en" },
    reports: { name: "Google: Accessibility conformance reports", url: "https://accessibility.google/accessibility-conformance-reports/" },
    appStore: { name: "App Store: Waze", url: "https://apps.apple.com/us/app/waze-navigation-live-traffic/id323229106" },
  },
  checkedOn: "2026-11-09",
};
