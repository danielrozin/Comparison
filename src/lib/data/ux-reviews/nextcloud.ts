import type { UxProfile } from "./types";

/**
 * The picture is from the web interface page of Nextcloud's own user manual (version 35,
 * copy of 22 December 2026), under the heading about the Dashboard. The manual's home page says: "All
 * documentation licensed under the Creative Commons Attribution 3.0 Unported license"
 * (docs.nextcloud.com, copy of 30 December 2026). Nothing else is stated for this picture
 * and the page gives no date for it. "stable" in the address follows the newest version, so
 * the file can change.
 *
 * If the picture can't be used, the drawing "app-dashboard" fits, with the same page as credit.
 */
export const NEXTCLOUD_UX: UxProfile = {
  slug: "nextcloud",
  name: "Nextcloud",
  feel: "Like a small office in the browser: a Dashboard to start on, with files and other apps one click away along the top.",
  media: {
    kind: "image",
    whole: true,
    src: "https://docs.nextcloud.com/server/stable/user_manual/_images/webinterface_dashboard.png",
    alt: "Nextcloud's Dashboard, the first page after logging in, with a greeting and a row of widgets",
    caption:
      "A screenshot from Nextcloud's own user manual, licensed CC BY 3.0. The manual gives no date for it, so the current version may look different.",
    credit: {
      name: "Image: Nextcloud user manual, CC BY 3.0",
      url: "https://docs.nextcloud.com/server/stable/user_manual/en/webinterface.html",
    },
  },
  notes: {
    setup: {
      text: "Someone has to run the server. You can sign up with one of the listed providers, who offer free accounts with 2 to 5 GB. Or you install it yourself; Nextcloud's All-in-One version runs in Docker or a virtual machine.",
      sources: ["signUp", "install"],
    },
    learning: {
      text: "After logging in you land on the Dashboard, which you can customize. Icons beside the logo switch between apps, and each app has its own sidebar. One search covers all of them.",
      sources: ["webInterface"],
    },
    daily: {
      text: "In Files, the + button creates or uploads something. A file's details open in a sidebar, with its activity, sharing and earlier versions. Calendar, Contacts and Mail are separate apps, which are added to the server from an app store.",
      sources: ["files", "server"],
    },
    phone: {
      text: "iPhone and Android, with separate apps for Files and for Talk. The manual says that full two-way sync isn't finished in the Android app.",
      sources: ["install", "sync"],
    },
    accessibility: {
      text: "Nextcloud says it aims for WCAG 2.1 AA, and for AAA with its high contrast theme. There is also a dark theme and a font meant to help people with dyslexia. The manual page links to no report.",
      sources: ["access"],
    },
  },
  sources: {
    signUp: { name: "Nextcloud: Sign up", url: "https://nextcloud.com/sign-up/" },
    install: { name: "Nextcloud: Download and install", url: "https://nextcloud.com/install/" },
    webInterface: {
      name: "Nextcloud user manual: The web interface",
      url: "https://docs.nextcloud.com/server/stable/user_manual/en/webinterface.html",
    },
    files: {
      name: "Nextcloud user manual: Files in the web interface",
      url: "https://docs.nextcloud.com/server/stable/user_manual/en/files/access_webgui.html",
    },
    server: { name: "Nextcloud: Server on GitHub", url: "https://github.com/nextcloud/server" },
    sync: {
      name: "Nextcloud user manual: Desktop and mobile sync",
      url: "https://docs.nextcloud.com/server/stable/user_manual/en/files/desktop_mobile_sync.html",
    },
    access: {
      name: "Nextcloud user manual: Universal access",
      url: "https://docs.nextcloud.com/server/stable/user_manual/en/universal_access.html",
    },
  },
  checkedOn: "2026-12-02",
};
