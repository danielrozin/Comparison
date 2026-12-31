import type { UxProfile } from "./types";

/**
 * No picture: the manual has a screenshot, but its pages name no licence, only "Copyright ©
 * 2026 OpenCloud, powered by Heinlein Gruppe". OpenCloud's press terms allow its "logos,
 * drawings, and images", restrict copying them for commercial use, and can be withdrawn
 * (opencloud.eu/en/press/terms-of-use). The software's own licence (Apache 2.0 and AGPL-3.0)
 * doesn't mention screenshots. So this uses our own drawing (read 31 December 2026).
 */
export const OPENCLOUD_UX: UxProfile = {
  slug: "opencloud",
  name: "OpenCloud",
  feel: "Focused on files: your own, and those your team keeps in shared Spaces.",
  media: {
    kind: "drawing",
    drawing: "file-list",
    alt: "Simple drawing of a browser page with a short menu on the left, a search bar on top and a list of folders and files in the middle",
    caption: "Our drawing of the layout. The real screen is in OpenCloud's own manual.",
    credit: { name: "OpenCloud manual: Overview of the web client", url: "https://docs.opencloud.eu/docs/user/general/overview" },
  },
  notes: {
    setup: {
      text: "Someone has to install it on a Linux server, for example with Docker. OpenCloud also has a public demo to try first. Everyone else uses it in a browser, or through the desktop and phone apps.",
      sources: ["requirements", "docker", "community", "features"],
    },
    learning: {
      text: "Files live in two kinds of place: your personal storage, and Spaces, which are shared areas for a team or a project. A sidebar leads to Files, Spaces, Shares and Settings.",
      sources: ["spaces", "overview"],
    },
    daily: {
      text: "You can show the file list as a table or as tiles. Every change is saved as a version you can bring back. Office documents open in the browser if the server also runs Collabora Online. Calendars and contacts have no screen of their own: you see them in another app.",
      sources: ["webClient", "features", "calendar"],
    },
    phone: {
      text: "iPhone, iPad and Android, for your files, Spaces and shares. You can search, share, and keep files on the device for offline use. The oldest versions that work are iOS 15.4 and Android 8.",
      sources: ["ios", "android", "requirements"],
    },
    accessibility: {
      text: "OpenCloud says its web interface is optimized for WCAG 2.1 and Germany's BITV 2.0 rules. We found no report on the product. Its accessibility statement covers only its website, which it calls not fully accessible.",
      sources: ["features", "statement"],
    },
  },
  sources: {
    requirements: { name: "OpenCloud docs: Requirements", url: "https://docs.opencloud.eu/docs/admin/getting-started/requirements/" },
    docker: { name: "OpenCloud docs: Docker", url: "https://docs.opencloud.eu/docs/admin/getting-started/container/docker/" },
    community: { name: "OpenCloud: Community", url: "https://opencloud.eu/en/opencloud-community" },
    features: { name: "OpenCloud docs: Features", url: "https://docs.opencloud.eu/docs/admin/features/" },
    spaces: { name: "OpenCloud manual: Spaces", url: "https://docs.opencloud.eu/docs/user/spaces/" },
    overview: { name: "OpenCloud manual: Overview of the web client", url: "https://docs.opencloud.eu/docs/user/general/overview" },
    webClient: { name: "OpenCloud manual: Web client", url: "https://docs.opencloud.eu/docs/user/general/" },
    calendar: {
      name: "OpenCloud docs: Calendar and contacts with Radicale",
      url: "https://docs.opencloud.eu/docs/admin/configuration/integrations/radicale-integration/",
    },
    ios: { name: "OpenCloud manual: iOS app", url: "https://docs.opencloud.eu/docs/user/ios-app/" },
    android: { name: "OpenCloud manual: Android app", url: "https://docs.opencloud.eu/docs/user/android-app/general/overview/" },
    statement: { name: "OpenCloud: Accessibility statement", url: "https://opencloud.eu/en/accessibility-statement" },
  },
  checkedOn: "2026-12-30",
};
