import type { UxProfile } from "./types";

/**
 * Linux has many desktops. These notes describe one, Ubuntu Desktop (26.04 LTS), from
 * Ubuntu's own documentation, and the name and first note say so.
 *
 * Canonical's intellectual property policy says nothing about screenshots, and claims the
 * look and feel of Ubuntu (read December 31, 2026). We could not confirm a video on its
 * own channel either. So this is our own drawing, with a link to Ubuntu's documentation.
 * help.ubuntu.com did not open for our reader, so nothing here rests on it.
 */
export const LINUX_UX: UxProfile = {
  slug: "linux",
  name: "Linux (Ubuntu)",
  feel: "Free to try first: Ubuntu runs from a USB stick before you install it, and then asks you to get used to new names and new apps.",
  media: {
    kind: "drawing",
    drawing: "desktop-side-dock",
    alt: "Simple drawing of a computer desktop with a thin bar along the top, a column of app icons down the left side and one open window",
    caption: "Our drawing of the Ubuntu layout. Ubuntu's own documentation covers the real desktop.",
    credit: { name: "Ubuntu Desktop documentation", url: "https://ubuntu.com/desktop/docs/en/latest/" },
  },
  notes: {
    setup: {
      text: "Linux comes in many versions, and these notes are about Ubuntu Desktop. You copy it to a USB stick, start the computer from it, and try it or install it. It can sit beside Windows, but not on a drive locked with BitLocker unless you turn that off first.",
      sources: ["install", "distributions"],
    },
    learning: {
      text: "The Super key opens the Activities overview, where you type the first letters of an app, a contact or a document. Workspaces hold separate groups of windows, and you move between them with the keyboard.",
      sources: ["shortcuts"],
    },
    daily: {
      text: "You find apps in the App Center: search, click Install and enter your password. The long-term version gets five years of free updates. The versions in between have newer parts but nine months of support, so you upgrade more often.",
      sources: ["apps", "download"],
    },
    phone: {
      text: "Ubuntu Desktop is for computers. Its documentation has no phone app, and no guide to linking a phone, that we could find.",
      sources: ["docs"],
    },
    accessibility: {
      text: "Ubuntu has a screen reader with braille support, a magnifier, text size and contrast settings, and full keyboard control. The newest conformance report we found is from March 2021. It covers versions 18.04 and 20.04, and marks most WCAG 2.1 A and AA points as met and some as partly met.",
      sources: ["accessibility", "report"],
    },
  },
  sources: {
    install: {
      name: "Ubuntu documentation: Install Ubuntu Desktop",
      url: "https://ubuntu.com/os/docs/latest/tutorial/install-ubuntu/install-ubuntu-desktop/",
    },
    distributions: {
      name: "Microsoft Azure: Linux versions it supports",
      url: "https://azure.microsoft.com/en-us/products/virtual-machines/linux",
    },
    shortcuts: {
      name: "Ubuntu Desktop documentation: Keyboard shortcuts",
      url: "https://ubuntu.com/desktop/docs/en/latest/reference/keyboard-navigation-shortcuts/",
    },
    apps: {
      name: "Ubuntu Desktop documentation: Install an application",
      url: "https://ubuntu.com/desktop/docs/en/latest/how-to/software/install-an-application/",
    },
    download: { name: "Ubuntu: Download Ubuntu Desktop", url: "https://ubuntu.com/download/desktop" },
    docs: { name: "Ubuntu Desktop documentation", url: "https://ubuntu.com/desktop/docs/en/latest/" },
    accessibility: {
      name: "Ubuntu Desktop documentation: Accessibility",
      url: "https://ubuntu.com/desktop/docs/en/latest/how-to/accessibility/",
    },
    report: {
      name: "Ubuntu: Accessibility conformance report, March 2021",
      url: "https://assets.ubuntu.com/v1/cda246df-Ubuntu.Accessibility.Conformance.Report_17.11.21.3+%281%29.pdf",
    },
  },
  checkedOn: "2026-10-25",
};
