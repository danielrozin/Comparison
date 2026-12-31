import type { UxProfile } from "./types";

/**
 * Microsoft allows screenshots on websites only under conditions (see microsoft-teams.ts).
 * Its overview page links to a video (youtube.com/watch?v=cCfPxElfAz0), but we could not read
 * its title. So this uses our own drawing, with a link to Microsoft's own guide.
 */
export const MICROSOFT_CLARITY_UX: UxProfile = {
  slug: "microsoft-clarity",
  name: "Microsoft Clarity",
  feel: "More watching than counting: you play back real visits and see where people click.",
  media: {
    kind: "drawing",
    drawing: "recording-list-and-player",
    alt: "Simple drawing of a list of recorded visits on the left, and a player on the right showing a web page with a mouse trail and playback controls",
    caption: "Our drawing of the layout. Microsoft describes the real screen in its own guide.",
    credit: {
      name: "Microsoft Learn: Recordings overview",
      url: "https://learn.microsoft.com/en-us/clarity/session-recordings/recordings-overview",
    },
  },
  notes: {
    setup: {
      text: "You add your website as a project and paste a piece of code into its head section, or install it through a website platform or Google Tag Manager. Microsoft says recordings and dashboard data show up as soon as the code is in place.",
      sources: ["setup"],
    },
    learning: {
      text: "Three things to know. A recording plays back one person's visit, a heatmap shows where people click and how far they scroll on a page, and the dashboard sums up trends across the site.",
      sources: ["about"],
    },
    daily: {
      text: "Recordings are listed on the left, newest first, and play on the same screen. You can skip the parts where nothing happens or have AI sum up several at once. Recordings are kept for 30 days, and those you mark as favorites for up to 9 months.",
      sources: ["recordings", "faq"],
    },
    phone: {
      text: "Microsoft has an Android app with recordings, heatmaps and the dashboard. We found no iPhone version. This is separate from recording visits inside an app of your own, which Clarity can do on iPhone and Android.",
      sources: ["android", "mobile"],
    },
    accessibility: {
      text: "We found no public accessibility report for Clarity. Microsoft keeps the reports for its products in a search tool, where we couldn't open one for Clarity, and the Clarity help pages that we read don't mention one.",
      sources: ["reports", "faq"],
    },
  },
  sources: {
    setup: {
      name: "Microsoft Learn: How to set up Clarity manually",
      url: "https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-setup",
    },
    about: {
      name: "Microsoft Learn: Clarity overview",
      url: "https://learn.microsoft.com/en-us/clarity/setup-and-installation/about-clarity",
    },
    recordings: {
      name: "Microsoft Learn: Recordings overview",
      url: "https://learn.microsoft.com/en-us/clarity/session-recordings/recordings-overview",
    },
    faq: {
      name: "Microsoft Learn: Clarity FAQ",
      url: "https://learn.microsoft.com/en-us/clarity/faq",
    },
    android: {
      name: "Google Play: Microsoft Clarity",
      url: "https://play.google.com/store/apps/details?id=com.microsoft.clarity&hl=en_US",
    },
    mobile: {
      name: "Microsoft Learn: Clarity for mobile apps",
      url: "https://learn.microsoft.com/en-us/clarity/mobile-sdk/mobile-sdk-overview",
    },
    reports: {
      name: "Microsoft: Accessibility conformance reports",
      url: "https://www.microsoft.com/en-us/accessibility/conformance-reports",
    },
  },
  checkedOn: "2026-11-23",
};
