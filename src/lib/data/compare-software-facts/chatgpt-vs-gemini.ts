// ChatGPT vs Gemini (/compare/chatgpt-vs-gemini), checked Dec 31, 2026.
//
// The page compared two old model versions with figures that had no maker source:
// benchmark scores, response times, parameter counts, training dates and API prices.
// Its context windows were wrong for both apps, and it said ChatGPT takes only text
// and images (it has voice, and voice with video). The page now compares the two
// apps and their plans. Prices sit in the short answer, verdict and questions, since
// the stored table has no row for a subscription price.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const CHATGPT_PLANS = "https://learn.chatgpt.com/docs/pricing";
const CHATGPT_LIMITS = "https://chatgpt.com/pricing";
const CHATGPT_FREE = "https://chatgpt.com/plans/free/";
const CHATGPT_VOICE = "https://chatgpt.com/features/voice/";
const CHATGPT_WEB = "https://learn.chatgpt.com/docs/web";
const CHATGPT_IMAGES = "https://openai.com/index/introducing-chatgpt-images-2-5/";
const GEMINI_PLANS = "https://gemini.google/subscriptions/";
const GEMINI_LIMITS = "https://support.google.com/gemini/answer/16275805?hl=en";
const GEMINI_FILES = "https://support.google.com/gemini/answer/14903178?hl=en&co=GENIE.Platform%3DAndroid";
const GEMINI_SOURCES = "https://support.google.com/gemini/answer/14143489?hl=en&co=GENIE.Platform%3DDesktop";
const GEMINI_START = "https://support.google.com/gemini/answer/13275745?hl=en";
const GEMINI_NEWS = "https://gemini.google/release-notes/";

export const CHATGPT_VS_GEMINI: Record<string, CompareContentOverride> = {
  "chatgpt-vs-gemini": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    title: "ChatGPT vs Gemini",
    entityNames: { "ChatGPT (GPT-5.2)": "ChatGPT", "Gemini (3.0 Pro)": "Gemini" },
    metaTitle: "ChatGPT vs Gemini 2026: Plans, Limits and Features",
    metaDescription:
      "ChatGPT and Gemini both have a free plan. Compare paid prices, free limits, context windows, file and video uploads, and who each one suits.",
    shortAnswer:
      "ChatGPT is OpenAI's assistant and Gemini is Google's. Both have a free plan, can use the web and make images. The main paid plans cost almost the same: ChatGPT Plus is $20 a month and Google AI Pro is $19.99 a month. On those plans Gemini has the larger context window, which is how much text it can work with at once. ChatGPT's free plan has unlimited text chats, subject to rules against abuse.",
    verdict:
      "Choose ChatGPT if you mostly chat in text and want a free plan without a set number of messages, or if you like to keep related chats, files and instructions together in a project. Choose Gemini if you work with very long documents, want to ask about a video without a paid plan, or already use Google storage, since its paid plans add storage for Gmail, Drive and Photos. Try the same few tasks in both free plans before you pay.",
    quickAnswerTldr:
      "ChatGPT suits people who mostly chat in text and want a free plan without a set number of messages. Gemini suits people with very long documents, or who already use Google storage.",
    quickAnswerKeyFact:
      "ChatGPT Plus costs $20 a month and Google AI Pro $19.99 a month. The context window, or how much text it can work with at once, is 1 million tokens on Google AI Pro. ChatGPT Plus lists 54K tokens with Instant and 256K with reasoning.",
    quickAnswerWinnerReason: "It depends on your work: everyday text chats, or very long documents and Google storage.",
    quickAnswerWinnerName: null,
    keyDifferences: {
      "Native Multimodal Support": {
        entityAValue: "Text, images, documents and voice, plus voice with live video. Audio and video files on some paid plans.",
        entityBValue: "Text, images, documents, audio and video files, plus live voice",
        winner: "tie",
      },
      "Context Window Size": {
        entityAValue: "Free 27K tokens with Instant; Plus 54K with Instant and 256K with reasoning",
        entityBValue: "Free 32K tokens; Google AI Plus 128K; Google AI Pro and Ultra 1 million",
        winner: "b",
      },
    },
    dropKeyDifferences: [
      "Training Data Cutoff",
      "Average Response Latency",
      "Reasoning Tasks (MATH Benchmark)",
      "Cost per 1M Input Tokens",
      "Code Generation (HumanEval)",
    ],
    keepAttributeSlugs: [
      "context-window",
      "real-time-search-integration",
      "multimodal-capabilities",
      "native-multimodal-input-types",
    ],
    attributeUnits: { "context-window": null, "real-time-search-integration": null, "native-multimodal-input-types": null },
    attributes: {
      "context-window": {
        "ChatGPT (GPT-5.2)": {
          valueText: "Free 27K tokens with Instant; Plus 54K with Instant and 256K with reasoning",
          valueNumber: null,
          winner: false,
        },
        "Gemini (3.0 Pro)": {
          valueText: "Free 32K tokens; Google AI Plus 128K; Google AI Pro and Ultra 1 million",
          valueNumber: null,
          winner: true,
        },
      },
      "real-time-search-integration": {
        "ChatGPT (GPT-5.2)": { valueText: "Searches the web in the chat, also on the free plan", valueNumber: null, winner: false },
        "Gemini (3.0 Pro)": { valueText: "Can use the web, and links to its sources on some answers", valueNumber: null, winner: false },
      },
      "multimodal-capabilities": {
        "ChatGPT (GPT-5.2)": { valueText: "Makes and edits images, limited on the free plan", valueNumber: null, winner: false },
        "Gemini (3.0 Pro)": { valueText: "Makes images and music on every plan, and video on paid plans", valueNumber: null, winner: false },
      },
      "native-multimodal-input-types": {
        "ChatGPT (GPT-5.2)": { valueText: "Text, images, documents and voice, plus voice with live video; video files up to 512 MB on Plus, Pro, Business and Enterprise", valueNumber: null, winner: false },
        "Gemini (3.0 Pro)": {
          valueText: "Up to 10 files per prompt, including video up to 2 GB (5 minutes in total, 1 hour on Google AI Pro and Ultra)",
          valueNumber: null,
          winner: false,
        },
      },
    },
    entityText: {
      "ChatGPT (GPT-5.2)": {
        shortDesc: "OpenAI's AI assistant for the web, computers and phones, with a free plan and paid plans from $8 a month.",
        bestFor: "People who mostly chat in text, write or study, and want related chats and files kept together",
      },
      "Gemini (3.0 Pro)": {
        shortDesc: "Google's AI assistant for the web, computers and phones, with a free plan and paid plans from $4.99 a month.",
        bestFor: "People who work with very long documents, and people who already use Google storage",
      },
    },
    prosCons: {
      "ChatGPT (GPT-5.2)": {
        "94.2% accuracy on mathematical reasoning (MATH benchmark)":
          "Unlimited text chats on the free plan, subject to rules against abuse",
        "Superior narrative coherence and creative writing quality":
          "You can choose Instant for a quick reply, or a higher reasoning setting for a longer task",
        "Extensive fine-tuning for instruction-following across 100+ languages":
          "Projects keep related chats, files and instructions together",
        "Mature API ecosystem with 15,000+ third-party integrations":
          "Plugins connect services such as Google Drive, GitHub and Slack",
        "Advanced reasoning chains for complex multi-step problems":
          "Rated slightly easier to use, set up and manage than Gemini by G2 reviewers",
        "Context window 8x smaller than Gemini (128K vs 1M tokens)":
          "Smaller context window than Google AI Pro: 54K tokens with Instant and 256K with reasoning on Plus",
        "No native audio or video processing—requires preprocessing":
          "File uploads, image creation, voice chats and deep research are limited on the free plan",
        "Training data cutoff April 2024 (8 months stale vs competitors)":
          "The Pro plan, for heavier use, starts at $100 a month",
      },
      "Gemini (3.0 Pro)": {
        "1,000,000 token context window enables processing 300+ page documents":
          "Context window of 1 million tokens with Google AI Pro and Ultra",
        "Native audio and video understanding without conversion preprocessing":
          "Takes audio and video files as well as documents and images",
        "92.1% code generation accuracy (HumanEval benchmark)":
          "Makes images and music on every plan, including the free one",
        "0.075 USD per 1M input tokens—100x cheaper than ChatGPT":
          "Its cheapest paid plan, Google AI Plus, costs $4.99 a month",
        "0.8 second average latency—33% faster inference": "Connects to more than 40 apps, most of them only in English in the US",
        "December 2024 training data—8 months more current":
          "Google AI Pro includes 5 TB of storage for Gmail, Drive and Photos",
        "91.8% mathematical reasoning (1.4% lower than ChatGPT on MATH)":
          "Google describes its limits as multiples of a standard limit and gives no number of messages",
        "Shorter historical training reduces knowledge of pre-2023 events": "Making videos needs a paid plan",
        "Less developed third-party integration ecosystem vs ChatGPT":
          "The context window is 32K tokens without a paid plan, far less than with Google AI Pro",
      },
    },
    fanoutFaqs: [
      {
        question: "How much do ChatGPT and Gemini cost?",
        answer:
          "Both have a free plan. ChatGPT Go costs $8 a month, Plus $20, and Pro starts at $100. Google AI Plus costs $4.99 a month, Pro $19.99, and Ultra $99.99 or $199.99, with 5 or 20 times the limits of Pro.",
      },
      {
        question: "What are the limits of the free plans of ChatGPT and Gemini?",
        answer:
          "ChatGPT's free plan has unlimited text chats, subject to rules against abuse, but limits file uploads, image creation, voice chats and deep research. Gemini's free plan has standard limits that depend on how complex your requests are, the features you use and the length of the chat. The limit refreshes every five hours, until you reach a weekly limit. Making videos in Gemini needs a paid plan.",
      },
      {
        question: "Can ChatGPT and Gemini work with video?",
        answer:
          "Gemini takes video files of up to 2 GB each, five minutes in total, or one hour with Google AI Pro or Ultra. ChatGPT takes MP4 and WebM files of up to 512 MB on its Plus, Pro, Business and Enterprise plans, when you use its tools for longer tasks. It also has voice with video, so you can talk about what you're seeing.",
      },
    ],
    faqAnswers: {
      "Which AI is better, ChatGPT or Gemini?":
        "Neither is better for everyone. ChatGPT's free plan has unlimited text chats, subject to rules against abuse. Gemini has a larger context window on its $19.99 plan than ChatGPT has on its $20 plan, and it takes short video files without a paid plan. Reviewers on G2 rate ChatGPT slightly higher for ease of use, setup and administration.",
    },
    sources: [
      {
        claim: "ChatGPT: audio files on paid plans",
        url: "https://help.openai.com/articles/8555545",
      },
      {
        claim: "ChatGPT: MP4 and WebM files of up to 512 MB on Plus, Pro, Business and Enterprise",
        url: "https://help.openai.com/en/articles/20001708",
      },
      { claim: "ChatGPT: Go $8, Plus $20 and Pro from $100 a month", url: CHATGPT_PLANS },
      { claim: "ChatGPT: unlimited text chats and limited uploads, images, voice and deep research on the free plan; context windows by plan", url: CHATGPT_LIMITS },
      { claim: "ChatGPT: web search, images and file questions on the free plan", url: CHATGPT_FREE },
      { claim: "ChatGPT: voice, and voice with video", url: CHATGPT_VOICE },
      { claim: "ChatGPT: projects, reasoning setting, and plugins for Google Drive, GitHub or Slack", url: CHATGPT_WEB },
      { claim: "ChatGPT: makes and edits images, for all users", url: CHATGPT_IMAGES },
      { claim: "Gemini: Free, Google AI Plus $4.99, Pro $19.99, Ultra $99.99 or $199.99 a month, and storage by plan", url: GEMINI_PLANS },
      { claim: "Gemini: how limits work, context windows by plan, images and music on every plan, video on paid plans", url: GEMINI_LIMITS },
      { claim: "Gemini: 10 files per prompt, video up to 2 GB, 5 minutes in total or 1 hour with Pro and Ultra", url: GEMINI_FILES },
      { claim: "Gemini: links to sources on some answers, in a side panel", url: GEMINI_SOURCES },
      { claim: "Gemini: text, files and images in the web app", url: GEMINI_START },
      { claim: "Gemini: connects to 40+ apps (October 2026)", url: GEMINI_NEWS },
      { claim: "G2 reviewers: ChatGPT slightly higher than Gemini for ease of use and setup", url: "https://www.g2.com/compare/chatgpt-vs-google-gemini" },
    ],
    retiredClaims: [
      "94.2%",
      "91.8%",
      "89.4%",
      "92.1%",
      "$2.50",
      "$0.075",
      "0.075 USD",
      "33x cheaper",
      "100x cheaper",
      "1.2 seconds",
      "0.8 seconds",
      "0.8 second",
      "175 billion",
      "340 billion",
      "April 2024",
      "December 2024",
      "128,000",
      "15,000+",
    ],
  },
};
