import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication. So this uses our
 * own drawing, with a link to Avast's article, which shows the real dashboard.
 */
export const AVAST_UX: UxProfile = {
  slug: "avast-one",
  aliases: ["avast"],
  name: "Avast One",
  feel: "One free app that opens the others: you start with antivirus and switch on more when you want it.",
  media: {
    kind: "drawing",
    drawing: "security-app-switchboard",
    alt: "Simple drawing of a security app with a protection status at the top and a row of separate apps below, some switched on and some with a plus sign",
    caption: "Our drawing of the idea. The real dashboard is pictured in Avast's own article.",
    credit: { name: "Avast: What is the new Avast One?", url: "https://www.avast.com/c-what-is-the-new-avast-one" },
  },
  notes: {
    setup: {
      text: "You download Avast One from Avast's website or an app store, sign in or create an account, and start with the free protection. Then you choose what else to turn on. The phone app offers a Smart Scan first, which you can skip.",
      sources: ["article", "phone"],
    },
    learning: {
      text: "Avast One is no longer a fixed package but one app that opens, buys and manages separate Avast apps. Avast Free Antivirus is free. The paid plans are Avast Premium Security and Avast Ultimate, which adds a VPN.",
      sources: ["faq", "store"],
    },
    daily: {
      text: "One dashboard shows your protection status and which parts are on. The VPN, clean-up and tracking tools come with Avast Ultimate or are sold on their own. Live help by phone or chat is for paying customers.",
      sources: ["article", "store", "care"],
    },
    phone: {
      text: "On Android and iPhone the new app replaces Avast Mobile Security. Its paid plans there are called Basic, Premium and Ultimate, and the VPN needs Ultimate. Locking apps, clearing junk files and scheduled scans are on Android only.",
      sources: ["faq", "phone"],
    },
    accessibility: {
      text: "Avast's statement covers its websites and apps and names the WCAG 2.1 guidelines. It gives no level, no test results and no date for its last review.",
      sources: ["access"],
    },
  },
  sources: {
    article: { name: "Avast: What is the new Avast One?", url: "https://www.avast.com/c-what-is-the-new-avast-one" },
    faq: { name: "Avast Support: New Avast One FAQs", url: "https://support.avast.com/en-us/article/new-one-faq" },
    store: { name: "Avast: Store", url: "https://www.avast.com/en-us/store" },
    phone: {
      name: "Avast Support: New Avast One for Android and iOS, getting started",
      url: "https://support.avast.com/en-en/article/use-new-avast-one/",
    },
    care: { name: "Avast Support: Expert Care FAQs", url: "https://support.avast.com/en-us/article/avast-expert-care" },
    access: { name: "Avast: Accessibility statement", url: "https://www.avast.com/en-ca/accessibility-statement" },
  },
  checkedOn: "2026-12-31",
};
