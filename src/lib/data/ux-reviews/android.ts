import type { UxProfile } from "./types";

/**
 * Google allows unaltered screenshots for instructional or informational use without
 * asking, but asks for approval in other cases (see google-meet.ts), and we could not
 * confirm a video as Google's own. So this is our own drawing, with a link to Google's guide.
 *
 * Phone makers change Android's look, so the notes keep to what Google's own help says
 * of Android in general.
 */
export const ANDROID_UX: UxProfile = {
  slug: "android",
  aliases: ["android-worldwide"],
  name: "Android",
  feel: "Ready when you open the box: sign in, copy your old phone over and go, with a look that differs a little from one phone maker to the next.",
  media: {
    kind: "drawing",
    drawing: "phone-home",
    alt: "Simple drawing of a phone's home screen with a search bar, a few rows of app icons and a row of favorite apps at the bottom",
    caption: "Our drawing of the layout. Google's own guide shows how to get around the real one.",
    credit: { name: "Android Help: Get around on your Android device", url: "https://support.google.com/android/answer/9079644?hl=en" },
  },
  notes: {
    setup: {
      text: "Android is already on the phone. When you first turn it on, it offers to copy your data from another Android phone, an iPhone or an iPad. Signing in with a Google Account moves the most across. The steps vary a little by phone.",
      sources: ["switching"],
    },
    learning: {
      text: "You swipe up from the bottom to go to the Home screen and in from the side to go back. If you'd rather press something, you can switch to three buttons: Home, Back and Recents. Quick Settings open when you swipe down from the top.",
      sources: ["getAround"],
    },
    daily: {
      text: "You can have several Home screens and swipe between them. Google publishes security fixes in regular bulletins and tells phone makers about them at least a month before. Each maker then sends the update to its own phones, so the date depends on whose phone you have.",
      sources: ["getAround", "bulletin"],
    },
    phone: {
      text: "Android is the phone's system, not an app, and it comes on phones and tablets from many makers. Your Google Account carries your data to the next one, so without the old phone you need that account and its password to restore.",
      sources: ["switching", "getAround"],
    },
    accessibility: {
      text: "It has a screen reader called TalkBack, Select to Speak for hearing only what you choose, control by voice or by switches, magnification and captions. Google has written a conformance report for Android 16, which its Pixel 10 Pro XL report of August 2026 refers to. We couldn't find the report itself.",
      sources: ["accessibility", "pixelReport"],
    },
  },
  sources: {
    switching: { name: "Android Help: Switch to a new Android device", url: "https://support.google.com/android/answer/6193424?hl=en" },
    getAround: { name: "Android Help: Get around on your Android device", url: "https://support.google.com/android/answer/9079644?hl=en" },
    bulletin: {
      name: "Android Security Bulletin, December 2026",
      url: "https://source.android.com/docs/security/bulletin/2026/2026-12-01",
    },
    accessibility: { name: "Android Accessibility Help: Overview", url: "https://support.google.com/accessibility/android/answer/6006564?hl=en" },
    pixelReport: {
      name: "Google: Pixel 10 Pro XL accessibility conformance report",
      url: "https://support.google.com/product-documentation/answer/18721071?hl=en-GB",
    },
  },
  checkedOn: "2026-11-07",
};
