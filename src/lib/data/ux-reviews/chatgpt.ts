import type { UxProfile } from "./types";

/**
 * OpenAI's brand page (openai.com/brand, copy of 30 December 2026) offers no
 * pictures of ChatGPT for publication, and asks partners for separate permission to
 * show its interface. So this uses our own drawing plus OpenAI's own video. The help center
 * (help.openai.com) refuses our reader, so the notes rest on chatgpt.com,
 * learn.chatgpt.com and OpenAI's trust portal. In December 2026 the separate Chat
 * and Work tabs became one.
 */
export const CHATGPT_UX: UxProfile = {
  slug: "chatgpt",
  aliases: ["chatgpt-gpt-5-2"],
  name: "ChatGPT",
  feel: "One running conversation: you ask, read the answer and ask for changes in the same chat.",
  media: {
    kind: "drawing-video",
    drawing: "assistant-chat-list",
    youtubeId: "4UTn7oWvSJc",
    videoTitle: "Meet ChatGPT: Ask Your First Question | OpenAI Academy",
    alt: "Simple drawing of a chat assistant with a list of new chat, projects and recent chats on the left, and a conversation with a message box on the right",
    caption: "Our drawing of the layout. Press play for the real screen in OpenAI's own beginner video from September 2026.",
    credit: { name: "Video: OpenAI on YouTube", url: "https://www.youtube.com/watch?v=4UTn7oWvSJc" },
  },
  notes: {
    setup: {
      text: "Open ChatGPT and type a question, an idea or a task. You don't need special commands. Logging in lets it answer from your saved chats, make images and take file uploads.",
      sources: ["getStarted", "images"],
    },
    learning: {
      text: "The sidebar holds new chats, projects and recent chats. A project keeps related chats, files and instructions together. In the message box you pick Instant for a quick reply, or a higher reasoning setting for a longer task.",
      sources: ["web"],
    },
    daily: {
      text: "You ask, read the answer and ask for changes. The free plan has unlimited text chats, subject to rules against abuse. File uploads, image creation, voice chats and deep research are limited on it.",
      sources: ["getStarted", "pricing"],
    },
    phone: {
      text: "iPhone and Android. You can chat and hand over tasks on the go. The tools for longer jobs, such as making slides, are rolling out on phones for Plus, Pro and Business plans.",
      sources: ["download", "chatAndWork"],
    },
    accessibility: {
      text: "OpenAI lists an accessibility report (a VPAT) among the documents on its trust portal. We haven't read the document itself, so we can't say what it covers or which gaps it names.",
      sources: ["trust"],
    },
  },
  sources: {
    getStarted: {
      name: "ChatGPT Docs: Get started with ChatGPT",
      url: "https://learn.chatgpt.com/docs/get-started-with-chatgpt",
    },
    images: { name: "ChatGPT: Images", url: "https://chatgpt.com/images/" },
    web: { name: "ChatGPT Docs: ChatGPT on the web", url: "https://learn.chatgpt.com/docs/web" },
    pricing: { name: "ChatGPT: Plans and pricing", url: "https://chatgpt.com/pricing" },
    download: { name: "ChatGPT: Download", url: "https://chatgpt.com/download/" },
    chatAndWork: {
      name: "ChatGPT Docs: Chat and Work are now in one place",
      url: "https://learn.chatgpt.com/docs/whats-new/chat-and-work",
    },
    trust: { name: "OpenAI: Trust portal", url: "https://trust.openai.com/" },
  },
  checkedOn: "2026-10-18",
};
