import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the app for publication. Dashlane has a video
 * tour on YouTube, but we couldn't confirm its channel. So this uses our own drawing, with
 * a link to Dashlane's own tour, which shows the real screen.
 */
export const DASHLANE_UX: UxProfile = {
  slug: "dashlane",
  name: "Dashlane",
  feel: "It lives in your browser: a small extension fills your logins in, and a fuller web page holds the rest.",
  media: {
    kind: "drawing",
    drawing: "vault-menu-and-action-bar",
    alt: "Simple drawing of a password manager in a browser, with a menu of item types and tools on the left, and a list of logins under a bar with add, share, import and history buttons",
    caption: "Our drawing of the web version's layout. The real screen is in Dashlane's own tour.",
    credit: {
      name: "Dashlane Support: Tour of Dashlane and the browser extension",
      url: "https://support.dashlane.com/hc/en-us/articles/360013436619-How-to-use-the-Dashlane-web-app-and-extension",
    },
  },
  notes: {
    setup: {
      text: "On a computer you install the browser extension, create an account and confirm your email. You then log in with a Master Password, a PIN or a security key. A checklist walks you through the rest, and saved logins can be imported from a browser or another password manager.",
      sources: ["start"],
    },
    learning: {
      text: "The extension fills in logins and makes new passwords. The web version has the full menu on the left: logins, payments, notes and IDs, then the sharing center, a password check and the VPN. To edit a login, the extension sends you there.",
      sources: ["tour"],
    },
    daily: {
      text: "Both personal plans hold unlimited logins on unlimited devices. There is no free plan, only a 14-day trial of Premium without the VPN. If you stop paying, you can still log in and export your passwords, but not view or copy them.",
      sources: ["plans", "trial", "expired"],
    },
    phone: {
      text: "iPhone, iPad and Android. On an iPhone, tabs at the bottom open your vault, notifications, the password generator, tools and settings. You can unlock it with your face or fingerprint. It needs iOS 18 or later.",
      sources: ["iphone", "features"],
    },
    accessibility: {
      text: "Dashlane says it is committed to meeting WCAG 2.1, levels A and AA. The statement doesn't say which of its products already do, and lists no known problems.",
      sources: ["accessibility"],
    },
  },
  sources: {
    start: {
      name: "Dashlane Support: Get started with Dashlane and the browser extension",
      url: "https://support.dashlane.com/hc/en-us/articles/115005432325-Get-started-with-the-Dashlane-web-app",
    },
    tour: {
      name: "Dashlane Support: Tour of Dashlane and the browser extension",
      url: "https://support.dashlane.com/hc/en-us/articles/360013436619-How-to-use-the-Dashlane-web-app-and-extension",
    },
    plans: {
      name: "Dashlane Support: Compare Dashlane personal plans",
      url: "https://support.dashlane.com/hc/en-us/articles/360001166969-Compare-Dashlane-personal-plans",
    },
    trial: {
      name: "Dashlane Support: Try Dashlane with a free Premium trial",
      url: "https://support.dashlane.com/hc/en-us/articles/360001144749-Try-Dashlane-with-a-free-Premium-trial",
    },
    expired: {
      name: "Dashlane Support: Expired personal plans and trials",
      url: "https://support.dashlane.com/hc/en-us/articles/28150025262098-FAQ-about-the-Dashlane-Free-plan-discontinuation",
    },
    iphone: {
      name: "Dashlane Support: Dashlane on iPhone and iPad",
      url: "https://support.dashlane.com/hc/en-us/articles/202699061-Dashlane-on-iPhone-and-iPad",
    },
    features: {
      name: "Dashlane Support: Features available in Dashlane",
      url: "https://support.dashlane.com/hc/en-us/articles/360017489860-Features-available-in-Dashlane",
    },
    accessibility: { name: "Dashlane: Accessibility statement", url: "https://www.dashlane.com/accessibility-statement" },
  },
  checkedOn: "2026-12-30",
};
