import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the app for publication, and could not confirm a
 * video tour as Aura's own. So this uses our own drawing, with a link to Aura's App Store
 * page, which shows the real app. Aura's help center did not load for us.
 */
export const AURA_UX: UxProfile = {
  slug: "aura",
  name: "Aura",
  feel: "Several jobs in one place: identity and credit alerts, data removal, a VPN and passwords under one sign-in.",
  media: {
    kind: "drawing",
    drawing: "protection-app-tiles",
    alt: "Simple drawing of a phone with a short list of alerts at the top and tiles for a credit lock, a VPN, passwords and data removal below",
    caption: "Our drawing of what the app brings together, not of where each part stands. The real app is on Aura's App Store page.",
    credit: { name: "App Store: Aura", url: "https://apps.apple.com/us/app/id1547735089" },
  },
  notes: {
    setup: {
      text: "You pick a plan, install the app and sign in with a second check on top of your password. Then you link the bank, card, loan and investment accounts to watch. Some features wait until Aura has verified your identity and your credit file qualifies.",
      sources: ["howItWorks", "pricing"],
    },
    learning: {
      text: "Aura is several tools, and they live in different places. Alerts are on the website and in the app. The VPN needs the computer or phone app. The password manager works in the phone app or as an add-on for your browser.",
      sources: ["howItWorks", "faq"],
    },
    daily: {
      text: "You read alerts and act on them. A dashboard lists data removal requests as completed, in progress or pending, and some of them need your authorization. One tap in the app locks your credit file at Experian, one of the three credit bureaus.",
      sources: ["howItWorks", "removal"],
    },
    phone: {
      text: "iPhone, iPad (both iOS 16 or later) and Android, with alerts, the credit lock, the VPN and passwords. Antivirus is for Windows, Mac and Android. Aura doesn't list it for iPhone or iPad.",
      sources: ["appStore", "faq", "howItWorks"],
    },
    accessibility: {
      text: "The App Store page says Aura has not yet indicated which accessibility features the app supports. The website has a switch that reduces motion. We found no accessibility statement on Aura's site.",
      sources: ["appStore", "faq"],
    },
  },
  sources: {
    howItWorks: { name: "Aura: Identity theft protection", url: "https://www.aura.com/identity-theft-protection" },
    pricing: { name: "Aura: Choose your plan", url: "https://www.aura.com/pricing" },
    faq: { name: "Aura: Frequently asked questions", url: "https://www.aura.com/faq" },
    removal: { name: "Aura: Data removal service", url: "https://www.aura.com/data-removal-service" },
    appStore: { name: "App Store: Aura", url: "https://apps.apple.com/us/app/id1547735089" },
  },
  checkedOn: "2026-12-20",
};
