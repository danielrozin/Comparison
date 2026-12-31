import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the app for publication, and no video we could
 * confirm as NordVPN's own. So this uses our own drawing, with a link to NordVPN's own
 * article on its redesigned desktop app, which shows the real screen.
 */
export const NORDVPN_UX: UxProfile = {
  slug: "nordvpn",
  name: "NordVPN",
  feel: "One button to connect, a map if you want to choose, and extra security tools in tabs beside it.",
  media: {
    kind: "drawing",
    drawing: "vpn-map-and-search",
    alt: "Simple drawing of a VPN app with a search box at the top, a map with a location pin, a card with a connect button and recent connections, and a strip of tabs on the left",
    caption: "Our drawing of the computer app's layout. The real screen is in NordVPN's own article on its redesign.",
    credit: {
      name: "NordVPN: Redesigned desktop experience",
      url: "https://nordvpn.com/blog/desktop-app-redesign-2026/",
    },
  },
  notes: {
    setup: {
      text: "You choose a plan, create a Nord Account, install the app and log in. One button, \"Secure my connection\", then picks a server for you. An iPhone also asks you to allow a new VPN configuration, and the app can't connect without it.",
      sources: ["howTo", "iphone"],
    },
    learning: {
      text: "The computer app has a search box at the top, a suggested location and your recent connections. On Windows you can also connect from a map. The security tools that aren't the VPN sit in tabs of their own.",
      sources: ["redesign", "windowsNotes"],
    },
    daily: {
      text: "One account covers 10 devices at once on every plan. The ad blocker and the password manager need the Complete plan. On Windows, one kill switch cuts the internet when the VPN is off, and another closes only the programs you list.",
      sources: ["pricing", "killSwitch"],
    },
    phone: {
      text: "iPhone and Android, with the same connect button. On an iPhone, a pin on the map turns green once you're connected, and \"All locations\" lists countries and cities. Android has a kill switch, and the iPhone app has a similar setting that forces traffic through the VPN.",
      sources: ["howTo", "iphone", "killSwitch"],
    },
    accessibility: {
      text: "NordVPN's statement of March 2026 names WCAG 2.2 AA as the standard it is working toward for its websites and apps. It says they may not yet fully support people who use assistive technology. An outside firm, User Vision, tested them during 2025.",
      sources: ["accessibility"],
    },
  },
  sources: {
    howTo: { name: "NordVPN: How to use NordVPN", url: "https://nordvpn.com/blog/how-to-use-nordvpn/" },
    iphone: {
      name: "NordVPN Support: Install on an iPhone or iPad",
      url: "https://support.nordvpn.com/hc/en-us/articles/19451338152849-How-to-download-and-install-the-NordVPN-app-on-an-iPhone-or-iPad",
    },
    redesign: { name: "NordVPN: Redesigned desktop experience", url: "https://nordvpn.com/blog/desktop-app-redesign-2026/" },
    windowsNotes: { name: "NordVPN: Windows release notes", url: "https://nordvpn.com/blog/nordvpn-windows-release-notes/" },
    pricing: { name: "NordVPN: Pricing", url: "https://nordvpn.com/pricing/" },
    killSwitch: {
      name: "NordVPN Support: Kill Switch",
      url: "https://support.nordvpn.com/hc/en-us/articles/19509682644369-NordVPN-Kill-Switch-how-does-it-work",
    },
    accessibility: { name: "NordVPN: Accessibility statement", url: "https://nordvpn.com/accessibility-statement/" },
  },
  checkedOn: "2026-12-30",
};
