import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the app for publication, and no video we could
 * confirm as Surfshark's own. So this uses our own drawing, with a link to Surfshark's own
 * setup guide for Windows, which shows the real screen.
 */
export const SURFSHARK_UX: UxProfile = {
  slug: "surfshark",
  name: "Surfshark",
  feel: "Press once to connect, with a list of places under the button and the other tools in a side menu.",
  media: {
    kind: "drawing",
    drawing: "vpn-button-and-locations",
    alt: "Simple drawing of a VPN app with a narrow bar of icons on the left, a wide connect button at the top, and a search bar and a list of locations below it",
    caption: "Our drawing of the Windows app's layout. The real screen is in Surfshark's own setup guide.",
    credit: {
      name: "Surfshark Support: Set up on Windows",
      url: "https://support.surfshark.com/hc/en-us/articles/360009416914-How-to-set-up-Surfshark-VPN-on-Windows",
    },
  },
  notes: {
    setup: {
      text: "You install the app, log in and press \"Quick connect\", which picks the fastest server available. On the website, 12- and 24-month plans start with a 7-day free trial. It needs your payment details and covers three devices at once.",
      sources: ["windows", "trial"],
    },
    learning: {
      text: "In the Windows app, the locations are listed under the connect button, with a search bar. Tabs above the list hold special connections, such as Multi Hop. The bar on the left leads to the tools that aren't the VPN, including antivirus and data leak alerts.",
      sources: ["windows"],
    },
    daily: {
      text: "A paid plan has no limit on devices. You can pause the VPN as well as disconnect it. The kill switch, which cuts the internet if the VPN drops, is a setting you turn on. Antivirus and data leak alerts need the One plan or higher.",
      sources: ["pricing", "windows", "killSwitch", "plans"],
    },
    phone: {
      text: "iPhone and Android, with the kill switch on both. The iPhone app has four tabs at the bottom: Home, Solutions, News and Settings. Places you used recently are on the Home screen, and an Advanced button opens Multi Hop and fixed addresses.",
      sources: ["iphone", "killSwitch"],
    },
    accessibility: {
      text: "We found no accessibility statement or public report from Surfshark on its website or in its help center. Its Android change log says support for TalkBack, the phone's screen reader, came in September 2026 and was improved in October.",
      sources: ["androidLog"],
    },
  },
  sources: {
    windows: {
      name: "Surfshark Support: Set up on Windows",
      url: "https://support.surfshark.com/hc/en-us/articles/360009416914-How-to-set-up-Surfshark-VPN-on-Windows",
    },
    trial: { name: "Surfshark: Free trial", url: "https://surfshark.com/free-trial" },
    pricing: { name: "Surfshark: Pricing", url: "https://surfshark.com/pricing" },
    plans: { name: "Surfshark: VPN plans explained", url: "https://surfshark.com/blog/surfshark-vpn-plans" },
    killSwitch: {
      name: "Surfshark Support: Kill switch",
      url: "https://support.surfshark.com/hc/en-us/articles/360016978413-How-to-use-Kill-Switch",
    },
    iphone: {
      name: "Surfshark Support: iOS Home screen",
      url: "https://support.surfshark.com/hc/en-us/articles/39589699624850-How-to-use-the-new-iOS-Home-Screen",
    },
    androidLog: { name: "Surfshark: Android change log", url: "https://downloads.surfshark.com/android/changelog.txt" },
  },
  checkedOn: "2026-12-31",
};
