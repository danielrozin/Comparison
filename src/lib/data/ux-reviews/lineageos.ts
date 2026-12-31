import type { UxProfile } from "./types";

/**
 * We found no press kit with product screens on LineageOS's site and could not confirm a
 * video on its own channel. So this is our own drawing, with a link to its home page, which
 * has pictures of the Trust notice, the scrambled PIN pad and the core apps.
 *
 * The version is left out on purpose: the changelog about Android 17 (October 11, 2026)
 * did not open for our reader, and its copies of the wiki pages carry no date. checkedOn is
 * the newest post on the copy of the home page we read, the earliest date it can be from.
 */
export const LINEAGEOS_UX: UxProfile = {
  slug: "lineageos",
  name: "LineageOS",
  feel: "Android without the extras: free, plain and open to change, once you have done the installing yourself.",
  media: {
    kind: "drawing",
    drawing: "phone-quick-settings",
    alt: "Simple drawing of a phone with the quick settings panel pulled down, showing a brightness slider, a grid of round switches and one notice below them",
    caption: "Our drawing of the layout. LineageOS's own home page has pictures of the real system.",
    credit: { name: "LineageOS: home page", url: "https://lineageos.org/" },
  },
  notes: {
    setup: {
      text: "You install it yourself by following the guide for your exact phone. On a Pixel 9a, for example, you connect the phone to a computer, unlock it, which resets it completely, add the LineageOS recovery and then load the system. For some phones, new tools do this from a web browser, but the guide stays the main way.",
      sources: ["install", "release"],
    },
    learning: {
      text: "The current version, LineageOS 24, is based on Android 17. Google's apps can't come with it for licensing reasons. If you want them, you add them right after LineageOS, before the phone starts for the first time.",
      sources: ["release", "googleApps", "install"],
    },
    daily: {
      text: "LineageOS promises monthly security updates for supported devices, and its Trust feature warns you about possible threats. Some apps check whether a phone has been unlocked, and LineageOS doesn't hide that, so such an app may refuse to work.",
      sources: ["home", "faq"],
    },
    phone: {
      text: "LineageOS is the phone's system, not an app. It runs on phones and tablets from more than 20 manufacturers, but only on the models it lists. Volunteers look after each one, so support for a model can also end.",
      sources: ["home", "devices", "faq"],
    },
    accessibility: {
      text: "LineageOS said in October 2026 that the a11y project had just finished an accessibility audit of its setup and apps, and that some changes were made. It hasn't published the results. If you rely on a screen reader, ask the project about your phone first.",
      sources: ["release"],
    },
  },
  sources: {
    home: { name: "LineageOS: home page", url: "https://lineageos.org/" },
    install: { name: "LineageOS Wiki: Install on a Pixel 9a", url: "https://wiki.lineageos.org/devices/tegu/install/" },
    googleApps: { name: "LineageOS Wiki: Google apps", url: "https://wiki.lineageos.org/gapps/" },
    release: { name: "LineageOS: Changelog 32, October 2026", url: "https://lineageos.org/Changelog-32/" },
    faq: { name: "LineageOS Wiki: FAQ", url: "https://wiki.lineageos.org/faq" },
    devices: { name: "LineageOS Wiki: Devices", url: "https://wiki.lineageos.org/devices/" },
  },
  checkedOn: "2026-10-11",
};
