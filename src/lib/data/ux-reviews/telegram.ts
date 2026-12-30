import type { UxProfile } from "./types";

/**
 * Telegram's page of logos and screenshots says: "All Telegram screenshots on
 * this page are dedicated to the public domain, see CC0 1.0 Universal"
 * (telegram.org/tour/screenshots, copy of 25 October 2026). This is the full-size
 * file of the first one, captioned "List of chats". The page gives no date.
 */
export const TELEGRAM_UX: UxProfile = {
  slug: "telegram",
  name: "Telegram",
  feel: "Centered on one list of chats, which syncs across the devices you sign in on.",
  media: {
    kind: "image",
    src: "https://telegram.org/file/464001413/fd7a/-Ikr2Ki3xgo.760410/3b342d55c89bcb69a8",
    alt: "Part of Telegram's chat list, with a group, a person and a channel, one under another",
    caption: "A screenshot from Telegram's press material. Telegram gives no date for it, so the current app may look different.",
    credit: { name: "Image: Telegram, public domain", url: "https://telegram.org/tour/screenshots" },
  },
  notes: {
    setup: {
      text: "You need a mobile phone number; landlines are not supported. Use the same number to log in on your other devices, and your cloud chats sync there.",
      sources: ["faq"],
    },
    learning: {
      text: "Groups are for conversation and hold up to 200,000 members. Channels are for sending messages to an audience of any size. Secret chats are separate and open only on the devices where they were started.",
      sources: ["faq"],
    },
    daily: {
      text: "You can sort chats into folders, and one chat can be in several. Files can be up to 2 GB each, or 4 GB with the paid Premium plan.",
      sources: ["folders", "faq", "premium"],
    },
    phone: {
      text: "iPhone, iPad and Android. You can stay logged in on several devices at once, and there are also apps for Windows, Mac, Linux and the web. To reply to one message in a group, you swipe left on it.",
      sources: ["apps", "faq", "groups"],
    },
    accessibility: {
      text: "Telegram added support for the VoiceOver screen reader on iPhone and TalkBack on Android in 2019. We found no accessibility report or WCAG statement on its site.",
      sources: ["screenReaders"],
    },
  },
  sources: {
    faq: { name: "Telegram: FAQ", url: "https://telegram.org/faq" },
    folders: { name: "Telegram: Chat folders", url: "https://telegram.org/tour/chat-folders" },
    premium: { name: "Telegram: Premium FAQ", url: "https://telegram.org/faq_premium" },
    apps: { name: "Telegram: Apps", url: "https://telegram.org/apps" },
    groups: { name: "Telegram: Groups", url: "https://telegram.org/tour/groups" },
    screenReaders: {
      name: "Telegram Blog: VoiceOver and TalkBack (March 2019)",
      url: "https://telegram.org/blog/unsend-privacy-emoji",
    },
  },
  checkedOn: "2026-10-24",
};
