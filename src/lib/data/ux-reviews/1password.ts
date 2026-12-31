import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the app for publication, and could not confirm a
 * YouTube video as 1Password's own. So this uses our own drawing, with a link to 1Password's
 * own guide to the app, which shows the real screen.
 */
export const ONEPASSWORD_UX: UxProfile = {
  slug: "1password",
  name: "1Password",
  feel: "One list for everything you save, with alerts and favorites beside it. The part to take care of is the Secret Key.",
  media: {
    kind: "drawing",
    drawing: "vault-three-columns",
    alt: "Simple drawing of a computer app with a sidebar for favorites and alerts on the left, a list of saved items in the middle, and the details of one login on the right",
    caption: "Our drawing of the Windows app's layout. The real screen is in 1Password's own guide.",
    credit: {
      name: "1Password Support: Get to know 1Password for Windows",
      url: "https://support.1password.com/getting-started-windows/",
    },
  },
  notes: {
    setup: {
      text: "You sign up on 1Password.com and confirm your email. You then save an Emergency Kit, a document with your Secret Key and space for your password. After that you install the apps and the browser extension, and can bring in logins from another password manager.",
      sources: ["start", "secretKey"],
    },
    learning: {
      text: "Two things open your account on a new device: your account password and the Secret Key. After that, the password is enough. In the app, everything is in one list, and Watchtower in the sidebar warns you about breaches and other problems with your logins.",
      sources: ["secretKey", "windows"],
    },
    daily: {
      text: "On a computer, the browser extension saves and fills in logins. On Windows, a small window called Quick Access does it for other apps. There is no free plan, only a 14-day trial. If you cancel, you can still view and export what you saved.",
      sources: ["start", "windows", "pricing", "billing"],
    },
    phone: {
      text: "iPhone, iPad and Android. On an iPhone you can choose what the Home tab shows, such as favorites, and the Items tab holds the full list. It fills in logins in Safari and in apps. There is also an app for Apple Watch.",
      sources: ["iphone", "pricing"],
    },
    accessibility: {
      text: "1Password's accessibility policy, updated in November 2026, says it aims for its websites to meet WCAG 2.1, levels A and AA. In 2024 it said it had made hundreds of accessibility improvements to its apps and website. We found no public report on the apps.",
      sources: ["accessibility", "accessibilityBlog"],
    },
  },
  sources: {
    start: { name: "1Password Support: Get started with 1Password", url: "https://support.1password.com/explore/get-started/" },
    secretKey: {
      name: "1Password Support: Find your Secret Key or Setup Code",
      url: "https://support.1password.com/secret-key/",
    },
    windows: {
      name: "1Password Support: Get to know 1Password for Windows",
      url: "https://support.1password.com/getting-started-windows/",
    },
    iphone: {
      name: "1Password Support: Get to know 1Password for iOS",
      url: "https://support.1password.com/getting-started-ios/",
    },
    pricing: { name: "1Password: Pricing", url: "https://1password.com/pricing/password-manager" },
    billing: {
      name: "1Password Support: About 1Password subscription billing",
      url: "https://support.1password.com/membership-billing-policy/",
    },
    accessibility: { name: "1Password: Accessibility policy", url: "https://1password.com/legal/accessibility" },
    accessibilityBlog: {
      name: "1Password: Expanding accessibility standards",
      url: "https://1password.com/blog/digital-accessibility",
    },
  },
  checkedOn: "2026-12-30",
};
