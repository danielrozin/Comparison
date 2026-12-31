import type { UxProfile } from "./types";

/**
 * Microsoft allows screenshots on websites only under conditions (see microsoft-teams.ts),
 * and we could not confirm a video as Microsoft's own. So this is our own drawing, with a link to Microsoft's
 * own page, which opens with a picture of the real screen.
 */
export const WINDOWS_11_UX: UxProfile = {
  slug: "windows-11",
  aliases: ["windows-ecosystem"],
  name: "Windows 11",
  feel: "Guided from the first screen: Windows walks you through the setup, and after that most things start from the Start menu.",
  media: {
    kind: "drawing",
    drawing: "desktop-windows",
    alt: "Simple drawing of a computer desktop with two windows side by side and a taskbar along the bottom with its buttons in the middle",
    caption: "Our drawing of the layout. Microsoft's own page shows the real screen.",
    credit: {
      name: "Microsoft: Organize your screen with Snap layouts",
      url: "https://www.microsoft.com/en-us/windows/learning-center/organize-screen-with-snap-layouts",
    },
  },
  notes: {
    setup: {
      text: "On a new PC you choose a language, time zone and keyboard, connect to the internet and sign in with a Microsoft account. Home needs that account, and so does Pro for personal use. An older PC needs a TPM 2.0 security chip and a compatible processor first.",
      sources: ["newPc", "requirements"],
    },
    learning: {
      text: "Most things start from the Start menu, in the middle of the taskbar unless you move it. It holds the apps you pinned, recent files and a list of everything installed, and you can type to search for an app, a file or a setting.",
      sources: ["start"],
    },
    daily: {
      text: "Press the Windows key and Z, or drag a window to the top, to arrange several windows side by side. Security updates come on the second Tuesday of each month, and one larger update comes in the second half of the year.",
      sources: ["snap", "releases"],
    },
    phone: {
      text: "The Phone Link app connects an Android phone (Android 10 or later) and shows its messages, calls and notifications, also in the Start menu. Both devices need to be on the same Wi-Fi to pair. Microsoft has separate steps for iPhones, and what you can do depends on the phone.",
      sources: ["phoneLink", "start"],
    },
    accessibility: {
      text: "Built in are the Narrator screen reader, a magnifier, voice control, live captions for any sound and color filters. Microsoft publishes conformance reports through a search page, by product name. We couldn't open the one for Windows 11.",
      sources: ["accessibility", "reports"],
    },
  },
  sources: {
    newPc: {
      name: "Microsoft: Set up and customize your new computer",
      url: "https://www.microsoft.com/en-us/windows/learning-center/how-to-set-up-customize-new-computer",
    },
    requirements: {
      name: "Microsoft: Windows 11 specs and system requirements",
      url: "https://www.microsoft.com/en-us/windows/windows-11-specifications",
    },
    start: {
      name: "Microsoft Support: Customize the Windows Start menu",
      url: "https://support.microsoft.com/en-us/windows/experience/personalization/customize-the-windows-start-menu",
    },
    snap: {
      name: "Microsoft: Organize your screen with Snap layouts",
      url: "https://www.microsoft.com/en-us/windows/learning-center/organize-screen-with-snap-layouts",
    },
    releases: {
      name: "Microsoft Learn: Windows 11 release information",
      url: "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information",
    },
    phoneLink: {
      name: "Microsoft Support: Phone Link requirements and setup",
      url: "https://support.microsoft.com/en-us/windows/apps/phonelink/phone-link-requirements-and-setup",
    },
    accessibility: { name: "Microsoft: Windows 11 accessibility features", url: "https://www.microsoft.com/en-us/windows/accessibility-features" },
    reports: { name: "Microsoft: Accessibility conformance reports", url: "https://www.microsoft.com/en-us/accessibility/conformance-reports" },
  },
  checkedOn: "2026-10-24",
};
