import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the app for publication, and no video on
 * LastPass's own pages. So this uses our own drawing, with a link to LastPass's own page on
 * how it works, which has a picture of the real vault.
 */
export const LASTPASS_UX: UxProfile = {
  slug: "lastpass",
  name: "LastPass",
  feel: "It works from your browser: the extension offers to save a login, then fills it in the next time.",
  media: {
    kind: "drawing",
    drawing: "vault-popup-on-login",
    alt: "Simple drawing of a website's sign-in form in a browser, with a small password manager window open at the top right that lists saved logins",
    caption: "Our drawing of the browser extension at work. LastPass shows its real vault on its own page.",
    credit: { name: "LastPass: How LastPass works", url: "https://www.lastpass.com/how-lastpass-works" },
  },
  notes: {
    setup: {
      text: "You create an account, choose a master password and install the browser extension. You can import logins from another password manager or a file. A new account starts with a 30-day trial of Premium, without a card.",
      sources: ["how", "start", "pricing"],
    },
    learning: {
      text: "One master password opens your vault, where logins and notes are kept. When you log in to a website, the extension asks whether to save the login. A Security Dashboard gives your passwords a score and points out weak and reused ones.",
      sources: ["how", "start", "features"],
    },
    daily: {
      text: "On a computer, LastPass fills in saved logins only when the browser extension is installed. The free plan holds unlimited passwords but works on one type of device: computers, or phones, tablets and watches. Premium works on all of them and adds 1 GB for files.",
      sources: ["start", "pricing"],
    },
    phone: {
      text: "iPhone, iPad and Android, plus an app for Apple Watch. On the free plan, choosing the phone means you can't use LastPass on your computer.",
      sources: ["how", "pricing"],
    },
    accessibility: {
      text: "In September 2022, LastPass said its accessibility report put the vault at 83 percent of WCAG 2.1 AA, with full AA as the goal. The report isn't public: customers can ask for it under a confidentiality agreement.",
      sources: ["accessibility"],
    },
  },
  sources: {
    how: { name: "LastPass: How LastPass works", url: "https://www.lastpass.com/how-lastpass-works" },
    start: {
      name: "LastPass Community: Get started with LastPass",
      url: "https://community.lastpass.com/kb/articles/50-get-started-with-lastpass",
    },
    pricing: { name: "LastPass: Plans and pricing", url: "https://www.lastpass.com/pricing" },
    features: { name: "LastPass: Features", url: "https://www.lastpass.com/features" },
    accessibility: {
      name: "LastPass Blog: LastPass's accessibility commitment (September 2022)",
      url: "https://blog.lastpass.com/posts/lastpasss-accessibility-commitment",
    },
  },
  checkedOn: "2026-12-31",
};
