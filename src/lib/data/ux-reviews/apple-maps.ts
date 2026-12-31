import type { UxProfile } from "./types";

/**
 * We found no page where Apple clears Maps screenshots for publication by others, and
 * could not confirm a video on Apple's own channel (YouTube did not open for our reader).
 * So this is our own drawing, with a link to the page where Apple shows the app.
 */
export const APPLE_MAPS_UX: UxProfile = {
  slug: "apple-maps",
  aliases: ["apple-maps-watch"],
  name: "Apple Maps",
  feel: "One map for driving, walking, cycling and transit, tied in with your other Apple devices.",
  media: {
    kind: "drawing",
    drawing: "map-and-route-card",
    alt: "Simple drawing of a phone held upright with a map and a route line, and a card along the bottom with four buttons for the ways to travel and a start button",
    caption: "Our drawing of the layout. The real screens are on Apple's own page.",
    credit: { name: "Apple: Maps", url: "https://www.apple.com/maps/" },
  },
  notes: {
    setup: {
      text: "Turn on Location Services, then add your home, work and school addresses and choose whether you usually drive, walk, cycle or take transit. You don't have to sign in to use Maps.",
      sources: ["setUp", "privacy"],
    },
    learning: {
      text: "Search for a place, open its card and ask for directions, then pick Drive, Walk, Transit or Cycle. You can add stops, choose when to leave, and avoid tolls or highways.",
      sources: ["directions"],
    },
    daily: {
      text: "On the road it shows lanes, speed limits and nearby speed cameras. Tap Report an Incident, or tell Siri, to pass on a crash or hazard. A map you downloaded gives directions without a connection. Search shows ads in the US and Canada.",
      sources: ["maps", "report", "offline", "ads"],
    },
    phone: {
      text: "The app runs on iPhone, iPad, Mac and Apple Watch, and in the car through CarPlay. On an Android phone or a PC, Maps opens in Chrome, Edge or Firefox instead. Downloaded maps don't sync between devices.",
      sources: ["maps", "web", "offline"],
    },
    accessibility: {
      text: "Apple publishes reports for iOS 18 and macOS Sequoia, but none for Maps by name. Maps' App Store page says it hasn't yet indicated which accessibility features the app supports. The Apple Watch taps your wrist during directions.",
      sources: ["vpat", "appStore", "maps"],
    },
  },
  sources: {
    setUp: { name: "Apple Support: Set up Maps on Mac", url: "https://support.apple.com/guide/maps/set-up-maps-mps9e1cde143/mac" },
    privacy: { name: "Apple: Maps and privacy", url: "https://www.apple.com/legal/privacy/data/en/apple-maps/" },
    directions: { name: "Apple Support: Get directions in Maps on Mac", url: "https://support.apple.com/guide/maps/get-directions-mps4d8a6bd2f/mac" },
    maps: { name: "Apple: Maps", url: "https://www.apple.com/maps/" },
    report: { name: "Apple Support: Report an incident in Maps", url: "https://support.apple.com/en-us/105024" },
    offline: { name: "Apple Support: Download maps to use offline", url: "https://support.apple.com/en-us/105084" },
    ads: { name: "Apple: Ads on Apple Maps", url: "https://ads.apple.com/maps" },
    web: { name: "Apple Support: Browsers for Maps on the web", url: "https://support.apple.com/en-us/120585" },
    vpat: { name: "Apple Support: Accessibility reports", url: "https://support.apple.com/accessibility/vpat" },
    appStore: { name: "App Store: Apple Maps", url: "https://apps.apple.com/us/app/apple-maps/id915056765" },
  },
  checkedOn: "2026-11-28",
};
