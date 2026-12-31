import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the app for publication, and no video we could
 * confirm as ExpressVPN's own. So this uses our own drawing, with a link to ExpressVPN's
 * own setup guide for Windows, which shows the real screen.
 */
export const EXPRESSVPN_UX: UxProfile = {
  slug: "expressvpn",
  name: "ExpressVPN",
  feel: "A power button in front and little else, with speed test, add-ons and settings in tabs of their own.",
  media: {
    kind: "drawing",
    drawing: "vpn-power-button",
    alt: "Simple drawing of a small VPN app window with a large round power button, a card below it with the chosen location, two shortcuts to other locations, and four tabs at the side",
    caption: "Our drawing of the Windows app's layout. The real screen is in ExpressVPN's own setup guide.",
    credit: {
      name: "ExpressVPN Support: Set up on Windows",
      url: "https://www.expressvpn.com/support/vpn-setup/app-for-windows/",
    },
  },
  notes: {
    setup: {
      text: "You install the app and sign in, for example with a code sent by email, a passkey or a password. The app suggests a location, and you click the power button. An iPhone also asks you to allow a VPN configuration, and the setup fails without it.",
      sources: ["windows", "iphone"],
    },
    learning: {
      text: "The Windows app has four tabs: VPN, Speed Test, Add-ons and Settings. A click on the location opens a list with two tabs, one with recommended places and one with all of them. Choosing a place connects you right away.",
      sources: ["windows"],
    },
    daily: {
      text: "After you disconnect, shortcuts take you back to your last location or to the suggested one. The kill switch, which blocks the internet if the VPN drops, is on by default on Windows. You can use 10, 12 or 14 devices at once, depending on the plan.",
      sources: ["windows", "pricing"],
    },
    phone: {
      text: "iPhone and Android, and signing up inside the app gives you three days free. The iPhone app got a new Home screen with a globe in December 2026, and there is an option to go back to the older look.",
      sources: ["trial", "iphoneNotes"],
    },
    accessibility: {
      text: "We found no accessibility statement for ExpressVPN's apps. Its iPhone release notes mention better support for the VoiceOver screen reader in 2019 and for larger text in 2023.",
      sources: ["iphoneNotes"],
    },
  },
  sources: {
    windows: {
      name: "ExpressVPN Support: Set up on Windows",
      url: "https://www.expressvpn.com/support/vpn-setup/app-for-windows/",
    },
    iphone: { name: "ExpressVPN Support: Set up on iOS", url: "https://www.expressvpn.com/support/vpn-setup/app-for-ios/" },
    pricing: { name: "ExpressVPN: Pricing", url: "https://www.expressvpn.com/pricing" },
    trial: { name: "ExpressVPN: VPN trial", url: "https://www.expressvpn.com/features/vpn-trial" },
    iphoneNotes: {
      name: "ExpressVPN Support: iOS release notes",
      url: "https://www.expressvpn.com/support/vpn-setup/release-notes/ios-app/",
    },
  },
  checkedOn: "2026-12-31",
};
