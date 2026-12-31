import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, and could not
 * confirm the channel of the YouTube videos we found. So this uses our own drawing, with
 * a link to Kaspersky's own article that shows the screens.
 *
 * Kaspersky Internet Security was replaced by the Standard, Plus and Premium plans.
 */
export const KASPERSKY_UX: UxProfile = {
  slug: "kaspersky-internet-security",
  aliases: ["kaspersky"],
  name: "Kaspersky",
  feel: "One quick scan on the first screen, and everything else sorted into a few sections.",
  media: {
    kind: "drawing",
    drawing: "security-scan-and-sections",
    alt: "Simple drawing of a security app: a large scan button in the middle of the first screen, and a side menu with the sections Security, Performance, Privacy and Identity",
    caption: "Our drawing of the layout. Kaspersky shows the real screens in its own article about the plans.",
    credit: {
      name: "Kaspersky: New product line",
      url: "https://www.kaspersky.com/blog/kaspersky-home-products-2022/45268/",
    },
  },
  notes: {
    setup: {
      text: "Kaspersky has not been allowed to sell its software to new customers in the United States since July 20, 2024, or to update it there since September 29, 2024. Elsewhere, the installer talks you through the steps like a chat, looks for other security software that would clash and asks you to remove it.",
      sources: ["ban", "line", "install"],
    },
    learning: {
      text: "The Home screen has a quick scan button and links to sections such as Security, Performance, Privacy and Identity. The plan decides how much of them you get, and Identity needs the Premium plan.",
      sources: ["line", "compare"],
    },
    daily: {
      text: "Every plan has the antivirus, a firewall, protection for payments and tools that clean up and speed up a PC. The VPN and the password manager start with Plus. The basic Standard plan has neither.",
      sources: ["compare"],
    },
    phone: {
      text: "The Android app isn't in Google Play. You get it from the Samsung, Huawei or Vivo store, or from Kaspersky's website. If you use the website, you install updates yourself. On an iPhone, the app blocks fake sites and has the VPN and leak alerts.",
      sources: ["android", "iphone"],
    },
    accessibility: {
      text: "Kaspersky added basic support for Narrator, the screen reader in Windows, in version 21.24 of its Windows app. We found no accessibility statement or public report on its website.",
      sources: ["news"],
    },
  },
  sources: {
    ban: { name: "US Commerce Department: Kaspersky prohibition", url: "https://www.bis.gov/kaspersky" },
    line: { name: "Kaspersky: New product line", url: "https://www.kaspersky.com/blog/kaspersky-home-products-2022/45268/" },
    install: {
      name: "Kaspersky Help: How to install the application",
      url: "https://support.kaspersky.com/help/Kaspersky/Win21.5/en-US/43538.htm",
    },
    compare: {
      name: "Kaspersky Help: Comparison of subscription plans",
      url: "https://support.kaspersky.com/help/Kaspersky/Win21.20/en-US/152975.htm",
    },
    android: {
      name: "Kaspersky: How to download, install and update its Android apps",
      url: "https://www.kaspersky.com/blog/how-to-install-kaspersky-apps-from-alternative-stores/52889/",
    },
    iphone: { name: "Kaspersky: Protection for iPhone and iPad", url: "https://www.kaspersky.com/ios-antivirus" },
    news: {
      name: "Kaspersky Help: What's new in the latest version",
      url: "https://support.kaspersky.com/kaspersky-for-windows/21.26/119653",
    },
  },
  checkedOn: "2026-12-30",
};
