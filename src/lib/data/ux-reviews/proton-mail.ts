import type { UxProfile } from "./types";

/**
 * Proton's media kit (https://proton.me/media/kit, copy of 30 December 2026) says:
 * "These images and brand assets may be freely used, provided the accompanying media
 * refers back to proton.me." Its Proton Mail pictures are behind a Proton Drive link
 * that our reader can't open, so we have not seen whether they show the product. Until
 * someone has, this uses our own drawing. If they do show it, kind "image" is allowed
 * with a credit to proton.me.
 */
export const PROTON_MAIL_UX: UxProfile = {
  slug: "proton-mail",
  name: "Proton Mail",
  feel: "Like an ordinary mailbox with folders and labels, with the encryption done for you in the background.",
  media: {
    kind: "drawing",
    drawing: "mail-folders-and-labels",
    alt: "Simple drawing of a mailbox with a list of folders and a list of colored labels on the left, and a message with a small padlock on the right",
    caption: "Our drawing of the layout. Proton shows the real screen in its own guide to folders and labels.",
    credit: { name: "Proton Support: Folders and labels", url: "https://proton.me/support/using-folders-labels" },
  },
  notes: {
    setup: {
      text: "You can start with a free account. Proton then offers a short checklist: read about privacy, look at importing your old email, calendar and contacts, and install the phone app. Finishing it within 18 days raises free storage from 500 MB to 1 GB.",
      sources: ["checklist"],
    },
    learning: {
      text: "A message sits in one folder but can have several labels. Mail between Proton users is end-to-end encrypted by itself. For someone on another service, you choose a password-protected email if you want the same.",
      sources: ["folders", "encryption"],
    },
    daily: {
      text: "Folders and labels are in the left sidebar, and buttons above the mail move or label it. The free plan has one address and stops at 150 messages a day, three folders and three labels. Paid plans lift those three limits and add addresses.",
      sources: ["folders", "pricing"],
    },
    phone: {
      text: "iPhone and Android. You can read, write and sort mail without a connection, and it syncs later. Some older features aren't back in the current apps yet, such as read receipts and, on iPhone, creating contacts.",
      sources: ["iphone", "android"],
    },
    accessibility: {
      text: "Proton's help lists screen reader support among the features not yet available in the current iPhone and Android apps. We found no public accessibility report from Proton.",
      sources: ["iphone", "android"],
    },
  },
  sources: {
    checklist: { name: "Proton Support: Get started with Proton Mail Free", url: "https://proton.me/support/get-started-mail" },
    folders: { name: "Proton Support: Folders and labels", url: "https://proton.me/support/using-folders-labels" },
    encryption: {
      name: "Proton Support: Proton Mail encryption explained",
      url: "https://proton.me/support/proton-mail-encryption-explained",
    },
    pricing: { name: "Proton Mail: Pricing", url: "https://proton.me/mail/pricing" },
    iphone: { name: "Proton Support: Proton Mail on iPhone", url: "https://proton.me/support/mail-ios" },
    android: { name: "Proton Support: Proton Mail on Android", url: "https://proton.me/support/mail-android" },
  },
  checkedOn: "2026-12-30",
};
