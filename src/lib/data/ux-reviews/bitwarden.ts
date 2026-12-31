import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the app for publication, and could not confirm a
 * YouTube video as Bitwarden's own. So this uses our own drawing, with a link to Bitwarden's
 * own guide to the web app, which shows the real screen.
 */
export const BITWARDEN_UX: UxProfile = {
  slug: "bitwarden",
  name: "Bitwarden",
  feel: "A plain list of logins, sorted into folders you make yourself. You can learn it on the free plan.",
  media: {
    kind: "drawing",
    drawing: "vault-list-and-folders",
    alt: "Simple drawing of a web page with filters for favorites and folders on the left, and one long list of logins, cards and notes on the right",
    caption: "Our drawing of the web app's layout. The real screen is in Bitwarden's own guide.",
    credit: {
      name: "Bitwarden Help: Password Manager web app",
      url: "https://bitwarden.com/help/getting-started-webvault/",
    },
  },
  notes: {
    setup: {
      text: "Bitwarden's guide starts in the web app: make a folder, add a login, let it create a strong password, then switch on two-step login. You can import what you have from a browser or another password manager, instead of typing it in.",
      sources: ["web"],
    },
    learning: {
      text: "The web app opens on All items, a list of logins, cards, identities and secure notes. You put them in folders or mark favorites. The browser extension is the part you use most: its Vault tab suggests the logins that fit the page you're on.",
      sources: ["web", "extension"],
    },
    daily: {
      text: "Click a suggestion and the extension fills it in. The free plan has no limit on logins or devices, and you can share with one other person. Storing files, emergency access and most reports on weak passwords need Premium. Without internet, you can read your vault but not change it.",
      sources: ["extension", "premium", "pricing", "reports", "offline"],
    },
    phone: {
      text: "iPhone and Android. You can add logins, make folders and create passwords in the app. To have it fill in logins elsewhere, you first switch it on in the phone's settings. You can unlock it with your face or fingerprint.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "Bitwarden says it uses the WCAG level AA requirements to guide its work, and that text can be enlarged to 200 percent. The page has no date and doesn't say that the apps meet the standard already.",
      sources: ["accessibility"],
    },
  },
  sources: {
    web: { name: "Bitwarden Help: Password Manager web app", url: "https://bitwarden.com/help/getting-started-webvault/" },
    extension: {
      name: "Bitwarden Help: Password Manager browser extensions",
      url: "https://bitwarden.com/help/getting-started-browserext/",
    },
    mobile: {
      name: "Bitwarden Help: Password Manager mobile apps",
      url: "https://bitwarden.com/help/getting-started-mobile/",
    },
    pricing: { name: "Bitwarden: Pricing", url: "https://bitwarden.com/pricing/" },
    premium: {
      name: "Bitwarden: The Premium and free plans (January 2026)",
      url: "https://bitwarden.com/blog/bitwarden-launches-enhanced-premium-plan/",
    },
    reports: { name: "Bitwarden Help: Vault health reports", url: "https://bitwarden.com/help/reports/" },
    offline: {
      name: "Bitwarden: Offline access",
      url: "https://bitwarden.com/blog/configuring-bitwarden-clients-for-offline-access/",
    },
    accessibility: {
      name: "Bitwarden: Accessibility on Bitwarden",
      url: "https://bitwarden.com/resources/accessibility-on-bitwarden/",
    },
  },
  checkedOn: "2026-12-22",
};
