import type { UxProfile } from "./types";

/**
 * We found no page where Murf offers pictures of its Studio for publication, and
 * no video we could confirm as Murf's own (YouTube refused our reader). So this
 * uses our own drawing, with a link to the help page that shows the timeline.
 *
 * The notes are about Murf Studio, not its API or dubbing tool. Most help pages
 * came without a copy date.
 */
export const MURF_UX: UxProfile = {
  slug: "murf",
  name: "Murf",
  feel: "Like a script editor: you work paragraph by paragraph, with a timeline underneath.",
  media: {
    kind: "drawing",
    drawing: "voice-script-timeline",
    alt: "Simple drawing of a voiceover editor with a script in separate blocks, each with its own voice, and a timeline with rows for voice, pictures and music at the bottom",
    caption: "Our drawing of the layout. The real screen is in Murf's own help.",
    credit: { name: "Murf Help: Timeline introduction", url: "https://help.murf.ai/timeline-introduction" },
  },
  notes: {
    setup: {
      text: "Sign up with Google, Microsoft, Slack or an email address. Create a project, type or paste your script, and choose a voice by language, accent and style.",
      sources: ["signUp", "firstVoiceover"],
    },
    learning: {
      text: "The script is split into blocks. A block is a paragraph, and holds a smaller part for each sentence. A timeline at the bottom lines up the voice with pictures, video and music.",
      sources: ["blocks", "timeline"],
    },
    daily: {
      text: "You adjust pitch, pauses and speed, and play the result before you export it. The free plan has 10 minutes of voice generation in total and 10 projects, without downloads or commercial rights. Commenting on a project is for Enterprise plans.",
      sources: ["studio", "firstVoiceover", "pricing", "comments"],
    },
    phone: {
      text: "Murf has a mobile web version, with all the Studio's voices, some of which need a higher plan, and up to five text boxes of 1,000 characters. For advanced features it sends you to the Studio on a computer. Downloading audio there needs a paid plan.",
      sources: ["phone"],
    },
    accessibility: {
      text: "We found no public accessibility report in Murf's help center or on its security page.",
      sources: ["security"],
    },
  },
  sources: {
    signUp: { name: "Murf Help: Signing up", url: "https://help.murf.ai/how-to-create-an-account" },
    firstVoiceover: {
      name: "Murf Help: Creating a voice-over",
      url: "https://help.murf.ai/exploring-the-voice-selector-menu",
    },
    blocks: { name: "Murf Help: Working with blocks", url: "https://help.murf.ai/working-with-a-block" },
    timeline: { name: "Murf Help: Timeline introduction", url: "https://help.murf.ai/timeline-introduction" },
    studio: { name: "Murf: Murf Studio", url: "https://murf.ai/murf-studio" },
    pricing: { name: "Murf: Pricing", url: "https://murf.ai/pricing" },
    comments: { name: "Murf Help: Comments and feedback", url: "https://help.murf.ai/comments" },
    phone: { name: "Murf Help: Mobile web app", url: "https://help.murf.ai/mobile-web-app" },
    security: { name: "Murf: Security", url: "https://murf.ai/security" },
  },
  checkedOn: "2026-12-31",
};
