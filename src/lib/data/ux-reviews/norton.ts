import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, and could not
 * confirm the channel of the YouTube videos we found. So this uses our own drawing, with
 * a link to Norton's guide to its Windows app.
 */
export const NORTON_UX: UxProfile = {
  slug: "norton-360",
  aliases: ["norton"],
  name: "Norton",
  feel: "A toolbox behind one dashboard: scans, backup, clean-up tools and a VPN, sorted into a few groups.",
  media: {
    kind: "drawing",
    drawing: "security-tool-groups",
    alt: "Simple drawing of a security app: a dashboard with three groups below each other, named Security, Performance and Privacy, each with a few tool buttons",
    caption: "Our drawing of how Norton's guide to its Windows app groups the tools.",
    credit: {
      name: "Norton Support: Get help using your Norton device security app on Windows",
      url: "https://support.norton.com/sp/en/us/home/current/solutions/v20230821132624457",
    },
  },
  notes: {
    setup: {
      text: "On a computer you sign in to your Norton account, click Download and run the file. On a phone you install the Norton 360 app and sign in there. Plans renew by themselves unless you cancel.",
      sources: ["install", "products"],
    },
    learning: {
      text: "The Windows app opens on a dashboard. Behind it, scans, backup and passwords sit under Security, clean-up tools under Performance, and the VPN under Privacy. Which of them you get depends on your plan.",
      sources: ["guide", "products"],
    },
    daily: {
      text: "Scans can be ready-made, your own or on a schedule. The VPN comes with every Norton 360 plan, without a data limit, but not with AntiVirus Plus. Cloud backup is for Windows only, and parental control doesn't work on a Mac.",
      sources: ["guide", "norton360", "products"],
    },
    phone: {
      text: "The Norton 360 app needs Android 10 or iOS 17, or later. Both versions warn about risky websites and Wi-Fi networks. Norton lists the tool that checks your installed apps, and new ones in Google Play, for Android only.",
      sources: ["install", "mobile"],
    },
    accessibility: {
      text: "Norton's owner, Gen, says it works to WCAG 2.1 at level AA, a common accessibility standard, for its websites and mobile apps. The policy has no date, and we found no public report on the Norton computer app.",
      sources: ["access"],
    },
  },
  sources: {
    products: { name: "Norton: Products and pricing", url: "https://us.norton.com/products" },
    install: {
      name: "Norton Support: Download and install your Norton device security app",
      url: "https://support.norton.com/sp/en/us/home/current/solutions/kb20090708112600EN",
    },
    guide: {
      name: "Norton Support: Get help using your Norton device security app on Windows",
      url: "https://support.norton.com/sp/en/us/home/current/solutions/v20230821132624457",
    },
    norton360: { name: "Norton: What its 360 plans include", url: "https://us.norton.com/blog/software/norton-vs-mcafee" },
    mobile: { name: "Norton: Norton 360 for Mobile", url: "https://us.norton.com/products/norton-360-for-mobile" },
    access: { name: "Gen: Accessibility policy", url: "https://www.gendigital.com/ca/en/legal/accessibility-policy/" },
  },
  checkedOn: "2026-12-31",
};
