import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the member pages for publication, and no video
 * we could confirm as LifeLock's own tour. So this uses our own drawing, with a link to
 * LifeLock's page about its app, which shows its screens.
 */
export const LIFELOCK_UX: UxProfile = {
  slug: "lifelock",
  name: "LifeLock",
  feel: "Most of the work is at the start: you fill in what to watch, then wait for alerts.",
  media: {
    kind: "drawing",
    drawing: "monitored-info-sections",
    alt: "Simple drawing of a web page with a row of tabs at the top and three blocks below for personal details, dark web monitoring and transactions, each with an Add button",
    caption: "Our drawing of the page where you choose what LifeLock watches. LifeLock shows its app on its own site.",
    credit: { name: "LifeLock: Mobile app", url: "https://lifelock.norton.com/how-it-works/lifelock-mobile-app" },
  },
  notes: {
    setup: {
      text: "After signing up you verify your identity and enter what to watch, such as your Social Security number, addresses, phone numbers and email addresses. LifeLock says dark web monitoring starts by itself at signup, but you press Get Started to add the bank accounts and cards it should look for. Credit features also need enough credit history.",
      sources: ["howItWorks", "setUp", "plans"],
    },
    learning: {
      text: "Nearly everything you fill in sits under one tab, Monitored Info, in sections for personal details, dark web monitoring, transactions and linked accounts. Some members see a page called Member Portal instead, where the tab is named Manage Account.",
      sources: ["setUp", "manageInfo"],
    },
    daily: {
      text: "Alerts reach you in the app, by text or by email, and you choose the dollar amount that sets off a transaction alert. The number of accounts it follows depends on the plan: 2 on Core, 5 on Advanced and no limit on Total.",
      sources: ["howItWorks", "setUp", "app"],
    },
    phone: {
      text: "iPhone (iOS 17 or later) and Android, with alerts and what to do next, your credit score, and a restoration specialist one tap away. LifeLock's instructions for changing what it watches describe the website, not the app.",
      sources: ["app", "appStore", "manageInfo"],
    },
    accessibility: {
      text: "The accessibility policy of Gen Digital, LifeLock's owner, covers its websites and phone apps and names the WCAG 2.1 AA standard. It has no date. The App Store page says Gen has not yet indicated which accessibility features the app supports.",
      sources: ["accessibility", "appStore"],
    },
  },
  sources: {
    howItWorks: { name: "LifeLock: How it works", url: "https://lifelock.norton.com/how-it-works" },
    plans: { name: "LifeLock: Protection plans", url: "https://lifelock.norton.com/products" },
    setUp: {
      name: "Norton Support: Detect and fix identity thefts",
      url: "https://support.norton.com/sp/en/us/home/current/solutions/v134911435",
    },
    manageInfo: {
      name: "LifeLock Support: Updating your monitored information",
      url: "https://support.norton.com/lifelock/en/us/home/current/solutions/v126234485",
    },
    app: { name: "LifeLock: Mobile app", url: "https://lifelock.norton.com/how-it-works/lifelock-mobile-app" },
    appStore: { name: "App Store: LifeLock Identity", url: "https://apps.apple.com/us/app/lifelock-identity/id1422875903" },
    accessibility: {
      name: "Gen Digital: Accessibility policy",
      url: "https://www.gendigital.com/ca/en/legal/accessibility-policy/",
    },
  },
  checkedOn: "2026-12-28",
};
