import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the app for publication, and no video we could
 * confirm as NordPass's own. So this uses our own drawing, with a link to NordPass's own
 * guide, which shows the real screen. The guide shows the business version.
 */
export const NORDPASS_UX: UxProfile = {
  slug: "nordpass",
  name: "NordPass",
  feel: "One list for what you store, and a separate Security Hub for the checks.",
  media: {
    kind: "drawing",
    drawing: "vault-table-with-tabs",
    alt: "Simple drawing of a password manager window with folders on the left, tabs for passwords, passkeys and notes across the top, a search box, a button to create an item, and a table of saved items",
    caption: "Our drawing of the computer app's layout. The real screen is in NordPass's own guide, which shows the business version.",
    credit: {
      name: "NordPass: Guide to getting started (PDF)",
      url: "https://assets.nordpass.com/nordpass-business-onboarding.pdf",
    },
  },
  notes: {
    setup: {
      text: "You enter your email in the app, the browser extension or the web version, create a Nord Account and type in a code sent by email. Then you choose a separate Master Password. NordPass advises making a Recovery Code too, in case you lose it.",
      sources: ["account"],
    },
    learning: {
      text: "There are two passwords to keep apart: the Nord Account one signs you in, and the Master Password opens your vault. On a computer, the breach scanner and emergency access sit in a part called Security Hub, apart from your saved items.",
      sources: ["manager", "scanner", "emergency"],
    },
    daily: {
      text: "NordPass puts icons in login fields, and you click one to fill in the login. The free plan stores unlimited passwords, but keeps you logged in on one device at a time. Premium lifts that limit, and adds sharing and 3 GB for files.",
      sources: ["desktop", "review", "versions", "files"],
    },
    phone: {
      text: "iPhone and Android. On an iPhone you switch NordPass on in the phone's own autofill settings, and logins then appear above the keyboard. The breach scanner is under Tools.",
      sources: ["manager", "ios", "scanner"],
    },
    accessibility: {
      text: "Nord's accessibility statement covers its websites and apps in general, without naming NordPass. It says Nord updates them to meet WCAG 2.2 AA, and tested them during 2025 and 2026. It lists no known problems.",
      sources: ["accessibility"],
    },
  },
  sources: {
    account: {
      name: "NordPass Support: Creating a new account",
      url: "https://support.nordpass.com/hc/en-us/articles/360006698698-Creating-a-New-Account",
    },
    manager: { name: "NordPass: Password manager", url: "https://nordpass.com/password-manager/" },
    desktop: {
      name: "NordPass Support: How to use NordPass on desktop devices",
      url: "https://support.nordpass.com/hc/en-us/articles/360006638797-How-to-use-NordPass-on-desktop-devices",
    },
    versions: {
      name: "NordPass Support: Premium vs Free",
      url: "https://support.nordpass.com/hc/en-us/articles/360006700458-Premium-vs-Free-version-of-NordPass",
    },
    review: { name: "NordVPN (same owner): About NordPass", url: "https://nordvpn.com/review/nordpass/" },
    files: {
      name: "NordPass Support: Attach files to NordPass items",
      url: "https://support.nordpass.com/hc/en-us/articles/10716769637137-Attach-files-to-NordPass-items",
    },
    scanner: {
      name: "NordPass Support: How to use the Data Breach Scanner",
      url: "https://support.nordpass.com/hc/en-us/articles/360012509998-How-to-use-the-Data-Breach-Scanner-in-NordPass",
    },
    emergency: {
      name: "NordPass Support: How to give Emergency Access",
      url: "https://support.nordpass.com/hc/en-us/articles/5691777958929-How-to-give-Emergency-Access-in-NordPass",
    },
    ios: {
      name: "NordPass Support: How to enable autofill on iOS",
      url: "https://support.nordpass.com/hc/en-us/articles/360004303777-How-to-enable-autofill-on-iOS",
    },
    accessibility: {
      name: "Nord: Accessibility statement",
      url: "https://support.nordlocker.com/hc/en-us/articles/46365741244561-Nord-Accessibility-Statement",
    },
  },
  checkedOn: "2026-12-31",
};
