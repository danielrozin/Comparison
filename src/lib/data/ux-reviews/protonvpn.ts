import type { UxProfile } from "./types";

/**
 * Proton's media kit (https://proton.me/media/kit) clears its images with a credit to
 * proton.me, but its product pictures sit behind a Proton Drive link we couldn't open
 * (see proton-mail.ts). Until someone has seen them, this uses our own drawing, with a
 * link to Proton VPN's own guide for Windows, which shows the real screen.
 */
export const PROTONVPN_UX: UxProfile = {
  slug: "protonvpn",
  name: "Proton VPN",
  feel: "A list of places beside a map, and a free plan that picks the country for you.",
  media: {
    kind: "drawing",
    drawing: "vpn-list-and-map",
    alt: "Simple drawing of a VPN app with a list of recent and pinned countries on the left, and a map on the right with a panel of connection details",
    caption: "Our drawing of the Windows app's layout. The real screen is in Proton VPN's own guide.",
    credit: {
      name: "Proton VPN Support: Windows app",
      url: "https://protonvpn.com/support/protonvpn-windows-vpn-application",
    },
  },
  notes: {
    setup: {
      text: "You can start free, without a credit card: sign in to the app and select Connect. On an iPhone you can even continue as a guest, with no account, but you have to allow a VPN configuration before the app works.",
      sources: ["pricing", "windows", "iphone"],
    },
    learning: {
      text: "The left side of the Windows app's Home screen lists places you used recently or pinned. Separate lists hold all countries, with a search, and the profiles you save. Once you're connected, a map shows where the server is, beside its speed and load.",
      sources: ["windows"],
    },
    daily: {
      text: "The free plan works on one device and puts you in a random country out of ten. You can switch to another, after a short wait. VPN Plus covers 10 devices and adds an ad blocker. Both plans have the kill switch.",
      sources: ["windows", "plans"],
    },
    phone: {
      text: "iPhone and Android. The iPhone app needs iOS 17 or later. Its Home screen turns green when you're connected and shows the server on a map, with tabs for countries, profiles and settings.",
      sources: ["pricing", "iphone"],
    },
    accessibility: {
      text: "We found no accessibility statement or public report from Proton on the Proton VPN website or in its help pages.",
      sources: ["pricing", "iphone"],
    },
  },
  sources: {
    pricing: { name: "Proton VPN: Pricing", url: "https://protonvpn.com/pricing" },
    windows: {
      name: "Proton VPN Support: Windows app",
      url: "https://protonvpn.com/support/protonvpn-windows-vpn-application",
    },
    iphone: { name: "Proton VPN Support: iPhone and iPad app", url: "https://protonvpn.com/support/protonvpn-ios-vpn-app" },
    plans: { name: "Proton VPN Support: Plans explained", url: "https://protonvpn.com/support/proton-vpn-plans" },
  },
  checkedOn: "2026-12-30",
};
