import type { UxProfile } from "./types";

/**
 * ElevenLabs' press page (elevenlabs.io/press, copy of 29 December 2026) offers
 * logos and photos of its people, and no product screens. So this uses our own
 * drawing plus ElevenLabs' own video, which its text to speech guide links to.
 *
 * How many Studio projects the free plan has differs between ElevenLabs' pricing
 * page and its Studio guide, so the notes leave it out.
 */
export const ELEVENLABS_UX: UxProfile = {
  slug: "elevenlabs",
  aliases: ["elevenlabs-cloning"],
  name: "ElevenLabs",
  feel: "Text box first: you type or paste your text, pick a voice and press Generate.",
  media: {
    kind: "drawing-video",
    drawing: "voice-text-box",
    youtubeId: "HSJLQFzgNYo",
    videoTitle: "Create Realistic Text to Speech in 111 Seconds with AI",
    alt: "Simple drawing of a voice generator with one large text box and a voice picker below it, and a panel with settings and a history of earlier recordings on the right",
    caption:
      "Our drawing of the layout. Press play for ElevenLabs' own short tutorial from November 2025. Some buttons may look different now.",
    credit: { name: "Video: ElevenLabs on YouTube", url: "https://www.youtube.com/watch?v=HSJLQFzgNYo" },
  },
  notes: {
    setup: {
      text: "Create a free account and open Text to Speech. Pick a voice, type or paste your text and press Generate. You can then download or share the audio.",
      sources: ["quickstart"],
    },
    learning: {
      text: "The voice you choose matters most, then the model, then settings such as stability. Some models also take cues in square brackets, such as [whispers]. Projects with chapters, music or video are made in a separate workspace called Studio.",
      sources: ["guide", "studio"],
    },
    daily: {
      text: "You generate, listen and adjust, and earlier recordings are in a history tab on the right. The free plan has 10,000 credits a month, about 10 minutes of audio. A commercial license comes with the paid plans.",
      sources: ["guide", "pricing"],
    },
    phone: {
      text: "iPhone and Android. You can turn text into speech, browse voices, make an instant voice clone and clean up recordings. Studio, dubbing, music and professional voice cloning are only on the website.",
      sources: ["phone"],
    },
    accessibility: {
      text: "We found no public accessibility report for the website or app in ElevenLabs' help pages. Its trust center opened for us without its list of documents, so we can't rule out that it holds one.",
      sources: ["trust"],
    },
  },
  sources: {
    quickstart: {
      name: "ElevenLabs Docs: Quickstart",
      url: "https://elevenlabs.io/docs/creative-platform/quickstart",
    },
    guide: {
      name: "ElevenLabs Docs: Text to Speech guide",
      url: "https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech",
    },
    studio: {
      name: "ElevenLabs Docs: Studio overview",
      url: "https://elevenlabs.io/docs/eleven-creative/products/studio",
    },
    pricing: { name: "ElevenLabs: Pricing", url: "https://elevenlabs.io/pricing" },
    phone: {
      name: "ElevenLabs Help: Features in the mobile app",
      url: "https://elevenlabs.io/docs/help-center/product/mobile-apps/elevenlabs-for-ios-and-android/what-features-are-available-in-the-elevenlabs-mobile-app",
    },
    trust: { name: "ElevenLabs: Trust center", url: "https://compliance.elevenlabs.io/" },
  },
  checkedOn: "2026-11-30",
};
