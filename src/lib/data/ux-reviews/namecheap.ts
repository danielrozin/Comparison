import type { UxProfile } from "./types";

/**
 * Namecheap's domains and shared hosting, not EasyWP.
 *
 * We found no page that clears pictures of the account for publication and no video on the
 * help pages we read. So this uses our own drawing, with a link to Namecheap's own guide
 * to the account panel.
 */
export const NAMECHEAP_UX: UxProfile = {
  slug: "namecheap",
  name: "Namecheap",
  feel: "Domain first: a plain list of your domains, with hosting one entry below it.",
  media: {
    kind: "drawing",
    drawing: "domain-list-manage",
    alt: "Simple drawing of an account page with a menu on the left and a list of domains in the middle, each with a Manage button",
    caption: "Our drawing of the layout. Namecheap describes the real screen in its own guide to the account panel.",
    credit: {
      name: "Namecheap Help: Features in the account panel",
      url: "https://www.namecheap.com/support/knowledgebase/article.aspx/9639/46/features-in-the-namecheap-account-panel/",
    },
  },
  notes: {
    setup: {
      text: "Hosting usually starts within a few minutes of your order, and an email brings your login details. You point your domain at the hosting, which can take up to 48 hours. Then you open cPanel and install WordPress from there with Softaculous, a tool that adds apps.",
      sources: ["started"],
    },
    learning: {
      text: "The menu on the left of your account lists Domain List, Hosting List, Private Email and SSL Certificates. Click Manage next to a domain to change where it points. The hosting itself runs in cPanel, a separate panel for email accounts and WordPress.",
      sources: ["panel", "dns", "started"],
    },
    daily: {
      text: "Automatic backups you can count on start at Stellar Plus: on Stellar, Namecheap copies sites about twice a week and doesn't guarantee it. For help there is chat, day and night, and email. Namecheap has no phone support.",
      sources: ["shared", "support"],
    },
    phone: {
      text: "The app for iPhone and Android is about domains: search, buy and renew them, change DNS settings and turn automatic renewal on or off. Its description doesn't mention managing hosting.",
      sources: ["app", "appPage"],
    },
    accessibility: {
      text: "We found no accessibility statement or public report from Namecheap on its website or in its help center.",
      sources: ["support", "shared"],
    },
  },
  sources: {
    started: {
      name: "Namecheap Help: Getting started with shared hosting",
      url: "https://www.namecheap.com/support/knowledgebase/article.aspx/177/27/shared-hosting-getting-started/",
    },
    panel: {
      name: "Namecheap Help: Features in the account panel",
      url: "https://www.namecheap.com/support/knowledgebase/article.aspx/9639/46/features-in-the-namecheap-account-panel/",
    },
    dns: {
      name: "Namecheap Help: Change DNS for a domain",
      url: "https://www.namecheap.com/support/knowledgebase/article.aspx/767/10/how-to-change-dns-for-a-domain/",
    },
    shared: { name: "Namecheap: Shared hosting", url: "https://www.namecheap.com/hosting/shared/" },
    support: {
      name: "Namecheap Help: Do you provide phone support?",
      url: "https://www.namecheap.com/support/knowledgebase/article.aspx/487/5/do-you-provide-phone-support/",
    },
    app: { name: "App Store: Namecheap", url: "https://apps.apple.com/us/app/namecheap/id482604032" },
    appPage: { name: "Namecheap: Download the app", url: "https://mobile.namecheap.com/" },
  },
  checkedOn: "2026-11-12",
};
