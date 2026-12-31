import type { UxProfile } from "./types";

/**
 * We found no press kit with product screens on GrapheneOS's site, and could not
 * confirm a video on its own channel. So this is our own drawing, with a link to
 * its own guide to the features the drawing shows.
 *
 * Supported phones change with each new Pixel: read https://grapheneos.org/faq#supported-devices
 * again when the page is refreshed. Pixel 11 support was experimental on December 30, 2026,
 * and Motorola's Signature 27 was announced for early 2027.
 */
export const GRAPHENEOS_UX: UxProfile = {
  slug: "grapheneos",
  name: "GrapheneOS",
  feel: "Android with the locks turned up: it looks familiar, comes without Google's apps, and lets you decide what each app may reach.",
  media: {
    kind: "drawing",
    drawing: "phone-app-permissions",
    alt: "Simple drawing of a phone showing the settings page of one app, with a list of permissions and on/off switches for network and sensors",
    caption: "Our drawing of the layout. GrapheneOS's own guide describes the real switches.",
    credit: { name: "GrapheneOS: Features overview", url: "https://grapheneos.org/features" },
  },
  notes: {
    setup: {
      text: "You install it yourself on a supported Google Pixel, from a web page opened on a computer or on another Android phone. You unlock the phone, copy the system over and lock it again, which wipes all its data. Avoid phones sold by a carrier, because they may not unlock.",
      sources: ["install"],
    },
    learning: {
      text: "It is based on Android, with extra controls to learn. Google's apps aren't included: you can add Google Play from GrapheneOS's own App Store, and it runs without special access. Every app also has a switch for the network and one for the sensors.",
      sources: ["usage", "features"],
    },
    daily: {
      text: "Updates install in the background and ask for a restart. A locked phone restarts by itself after 18 hours, unless you change that. Many banking apps need Google Play added first, and some may still refuse, because Google hasn't certified the system.",
      sources: ["usage", "features"],
    },
    phone: {
      text: "GrapheneOS is the phone's system, not an app. Today it runs on Google Pixels only: full support for the Pixel 6a to Pixel 10a, experimental for the Pixel 11 phones, and stopgap updates for the Pixel 6 and 6 Pro. The project says Motorola's Signature 27 can run it when that launches in early 2027.",
      sources: ["faq", "motorola"],
    },
    accessibility: {
      text: "It includes its own version of the TalkBack screen reader and a voice to go with it. In English, both work even before the phone is first unlocked. The project advises against accessibility services from other makers. We found no public accessibility report.",
      sources: ["usage"],
    },
  },
  sources: {
    install: { name: "GrapheneOS: Web installer", url: "https://grapheneos.org/install/web" },
    usage: { name: "GrapheneOS: Usage guide", url: "https://grapheneos.org/usage" },
    features: { name: "GrapheneOS: Features overview", url: "https://grapheneos.org/features" },
    faq: { name: "GrapheneOS: Frequently asked questions", url: "https://grapheneos.org/faq" },
    motorola: {
      name: "GrapheneOS on Mastodon, December 18, 2026",
      url: "https://grapheneos.social/@GrapheneOS/117809974755322940",
    },
  },
  checkedOn: "2026-12-30",
};
