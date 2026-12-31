import type { UxProfile } from "./types";

/**
 * What ChatGPT uses to make pictures today, and what took the place of DALL-E 3. OpenAI made a newer
 * image model the default in ChatGPT on March 25, 2025, and shut DALL-E 3 down for developers on
 * May 12, 2026 (developers.openai.com/api/docs/deprecations, copy of December 30, 2026). The current
 * version is Images 2.6, of November 4, 2026.
 *
 * OpenAI's brand page offers no pictures of ChatGPT for publication (see chatgpt.ts), and we found no
 * video of OpenAI's on this version, so this uses our own drawing. OpenAI's help center refuses our
 * reader, so the notes rest on openai.com and chatgpt.com.
 */
export const CHATGPT_IMAGES_UX: UxProfile = {
  slug: "chatgpt-images",
  aliases: ["dall-e-3"],
  name: "ChatGPT Images",
  feel: "A conversation that draws: you describe a picture, look at it, and ask for changes in the same chat.",
  media: {
    kind: "drawing",
    drawing: "chat-and-picture",
    alt: "Simple drawing of a chat with a request at the top, one large picture as the answer, and a message box below it for the next change",
    caption: "Our drawing of the layout. The real tool is on ChatGPT's own images page.",
    credit: { name: "ChatGPT: Images", url: "https://chatgpt.com/images/" },
  },
  notes: {
    setup: {
      text: "Log in to ChatGPT and describe the picture you want. It works on the web, on computers and on phones. Every plan can make images, and the free plan limits how many.",
      sources: ["images", "images26", "pricing"],
    },
    learning: {
      text: "There are no commands to learn. OpenAI suggests one to three clear sentences on the purpose, subject, setting and style. Words that should appear in the picture go in quotes.",
      sources: ["academy"],
    },
    daily: {
      text: "You ask for one change at a time in the same chat, and can mark the part of the picture that should change. Since November 2026 it can also make moving pictures (GIFs).",
      sources: ["academy", "images26"],
    },
    phone: {
      text: "iPhone and Android, in the ChatGPT app. OpenAI offers the current image version on phones as well as on computers and the web.",
      sources: ["download", "images26"],
    },
    accessibility: {
      text: "OpenAI lists an accessibility report (a VPAT) for ChatGPT among the documents on its trust portal. We haven't read the document itself, so we can't say what it covers.",
      sources: ["trust"],
    },
  },
  sources: {
    images: { name: "ChatGPT: Images", url: "https://chatgpt.com/images/" },
    images26: { name: "OpenAI: Introducing Images 2.6", url: "https://openai.com/index/introducing-images-2-6/" },
    pricing: { name: "ChatGPT: Plans and pricing", url: "https://chatgpt.com/pricing" },
    academy: { name: "OpenAI Academy: Image generation", url: "https://openai.com/academy/image-generation" },
    download: { name: "ChatGPT: Download", url: "https://chatgpt.com/download/" },
    trust: { name: "OpenAI: Trust portal", url: "https://trust.openai.com/" },
  },
  checkedOn: "2026-10-18",
};
