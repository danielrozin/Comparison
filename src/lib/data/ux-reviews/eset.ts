import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, and could not
 * confirm the channel of the YouTube videos we found. So this uses our own drawing, with
 * a link to ESET's guide to the main window, which shows the real screen.
 *
 * ESET Internet Security is now the Windows app inside the ESET HOME Security plans.
 */
export const ESET_UX: UxProfile = {
  slug: "eset-internet-security",
  aliases: ["eset"],
  name: "ESET",
  feel: "Plain and orderly: one menu on the left, and the details of what you picked on the right.",
  media: {
    kind: "drawing",
    drawing: "security-left-menu",
    alt: "Simple drawing of a security app: a menu with seven lines on the left, and on the right a large check mark that shows the computer is protected",
    caption: "Our drawing of the layout. The real screen is in ESET's own guide to its Windows app.",
    credit: {
      name: "ESET Online Help: Working with ESET Internet Security",
      url: "https://help.eset.com/eis/19/en-US/idh_page_status.html",
    },
  },
  notes: {
    setup: {
      text: "Remove any other antivirus first. You then need an ESET HOME account, where you add your plan or start a 30-day trial and download the app. A first scan starts by itself shortly after the installation.",
      sources: ["install"],
    },
    learning: {
      text: "Seven menu items: Overview, Device scan, Update, Tools, Setup, Help and support, and your ESET HOME account. Overview tells you if you're protected. The finer settings sit one step deeper, in Advanced setup.",
      sources: ["window"],
    },
    daily: {
      text: "The Essential plan covers the antivirus, a firewall and safer online banking. ESET's VPN starts with the Premium plan. There is no password manager for new customers, as ESET stopped selling its own in October 2025.",
      sources: ["plans", "portal", "passwords"],
    },
    phone: {
      text: "On Android, the app scans the phone. On an iPhone it checks your settings and suspicious links instead, and with a paid plan also warns you about fake sites in Safari and unsafe networks.",
      sources: ["iphone"],
    },
    accessibility: {
      text: "ESET lists three screen readers that work with its Windows app: JAWS, NVDA and Narrator. It has a light and a dark theme. We found no public accessibility report on the home app.",
      sources: ["readers", "window"],
    },
  },
  sources: {
    install: {
      name: "ESET Knowledgebase: Download and install ESET home applications for Windows",
      url: "https://support.eset.com/en/kb3419-download-and-install-eset-home-security-products-for-windows",
    },
    window: {
      name: "ESET Online Help: Working with ESET Internet Security",
      url: "https://help.eset.com/eis/19/en-US/idh_page_status.html",
    },
    plans: { name: "ESET: Home protection plans", url: "https://www.eset.com/us/home/protection-plans/" },
    portal: {
      name: "ESET Online Help: Products and security features",
      url: "https://help.eset.com/home_eset/en-US/products_features.html",
    },
    passwords: {
      name: "ESET: Password Manager is discontinuing",
      url: "https://support-eol.eset.com/en/pwm_discontinuing.html",
    },
    iphone: { name: "ESET: Mobile Security for iPhone", url: "https://www.eset.com/us/home/mobile-security-ios/" },
    readers: {
      name: "ESET Online Help: Screen reader support",
      url: "https://help.eset.com/essp/19/en-US/screen_readers.html",
    },
  },
  checkedOn: "2026-12-30",
};
