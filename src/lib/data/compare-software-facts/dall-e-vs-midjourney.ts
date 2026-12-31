// DALL-E vs Midjourney (/compare/dall-e-vs-midjourney), checked Dec 31, 2026.
//
// The page compared DALL-E 3, which OpenAI has retired: a newer model became the default
// in ChatGPT on March 25, 2025, and DALL-E 3 was shut down for developers on May 12, 2026.
// ChatGPT now makes pictures with ChatGPT Images 2.6. The first column therefore shows
// ChatGPT Images, the tool that a reader can use today, and the title and first sentence
// say what happened to DALL-E. On Midjourney the page was wrong on the free trial (there is
// none on its website), on needing Discord (Google works too), on the size and on the plans.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const OPENAI_RETIRED = "https://developers.openai.com/api/docs/deprecations";
const OPENAI_DEFAULT = "https://openai.com/index/introducing-4o-image-generation/";
const OPENAI_IMAGES = "https://openai.com/index/introducing-images-2-6/";
const OPENAI_ACADEMY = "https://openai.com/academy/image-generation";
const CHATGPT_PLANS = "https://learn.chatgpt.com/docs/pricing";
const CHATGPT_LIMITS = "https://chatgpt.com/pricing";
const OPENAI_SIZES = "https://developers.openai.com/api/docs/guides/image-prompting";
const MJ_PLANS = "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans";
const MJ_TRIALS = "https://docs.midjourney.com/hc/en-us/articles/27870399340173-Free-Trials";
const MJ_LOGIN = "https://docs.midjourney.com/hc/en-us/articles/33390994570509-Logging-In-Connecting-Accounts";
const MJ_START = "https://docs.midjourney.com/hc/en-us/articles/33329261836941-Getting-Started-Guide";
const MJ_CREATE = "https://docs.midjourney.com/hc/en-us/articles/33390732264589-Creating-on-Web";
const MJ_PAGES = "https://docs.midjourney.com/hc/en-us/articles/33329460426765-Website-Overview";
const MJ_VERSION = "https://docs.midjourney.com/docs/models";
const MJ_TEXT = "https://docs.midjourney.com/hc/en-us/articles/32502277092109-Text-Generation";
const MJ_SIZE = "https://docs.midjourney.com/hc/en-us/articles/33329374594957-Image-Size-Resolution";

const CHATGPT_COST = "Included in ChatGPT: free with a limit, Go $8, Plus $20 a month";
const MJ_COST = "Basic $10 and Standard $30 a month, or $8 and $24 a month billed yearly";
const CHATGPT_SIZE = "OpenAI names no size for ChatGPT itself";
const MJ_SIZES = "Square: 1024 pixels wide in standard, 2048 in HD, 4096 with a 4K upscale";
const CHATGPT_TEXT = "Yes: put the words in quotes and check the spelling";
const MJ_TEXT_VALUE = "Yes: put the words in double quotes; works best in the Latin alphabet";
const CHATGPT_ACCESS = "In a ChatGPT chat, on the web, computers and phones";
const MJ_ACCESS = "On midjourney.com or in Discord; log in with Google or Discord";
const CHATGPT_WAY = "You describe a picture, then ask for changes in the same chat";
const MJ_WAY = "Four pictures at a time, with subtle or strong variations of the one you like";
const CHATGPT_FREE = "Yes, with a limited number of images";
const MJ_FREE = "No, not on its website or in Discord";

export const DALL_E_VS_MIDJOURNEY: Record<string, CompareContentOverride> = {
  "dall-e-vs-midjourney": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    title: "DALL-E (now ChatGPT Images) vs Midjourney",
    entityNames: { "DALL-E 3": "ChatGPT Images" },
    metaTitle: "DALL-E vs Midjourney 2026: DALL-E Is Now ChatGPT Images",
    metaDescription:
      "OpenAI has retired DALL-E 3, and ChatGPT Images took its place. How it compares with Midjourney on price, free use, text in pictures and size.",
    shortAnswer:
      "OpenAI has retired DALL-E 3. In its place ChatGPT now makes pictures with ChatGPT Images, version 2.6 since November 2026. You describe a picture in a chat, ask for changes there, and can try it on the free plan within a limit. Midjourney is still sold as a tool of its own: it makes four pictures at a time and gives you more settings, but needs a paid plan, from $10 a month.",
    verdict:
      "Don't look for DALL-E 3 any more: OpenAI shut it down for developers on May 12, 2026, and ChatGPT uses ChatGPT Images instead. Choose ChatGPT Images if you want to try it for free, change a picture by asking in plain words, or already use ChatGPT for other work. Choose Midjourney if pictures are your main work, you like to pick from four results and fine-tune the style, and you are ready to pay from the first day.",
    quickAnswerTldr:
      "DALL-E 3 is retired, and ChatGPT Images took its place in ChatGPT. It suits people who want to describe and change pictures in a chat, also for free. Midjourney suits people who make many pictures and want more settings, from $10 a month.",
    quickAnswerKeyFact:
      "OpenAI shut DALL-E 3 down for developers on May 12, 2026. ChatGPT's current image version is Images 2.6, from November 4, 2026, and Midjourney's is V9, the default since December 9, 2026.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on how you work: ChatGPT Images for a quick picture in a chat, Midjourney for making many pictures with more settings.",

    keyDifferences: {
      "Maximum Image Resolution": {
        label: "What Is Current",
        entityAValue: "Images 2.6 of November 4, 2026; DALL-E 3 is retired",
        entityBValue: "V9, the default since December 9, 2026",
        winner: "tie",
      },
      "Prompt Understanding Accuracy": {
        label: "How You Work With It",
        entityAValue: CHATGPT_WAY,
        entityBValue: MJ_WAY,
        winner: "tie",
      },
      "Primary Access Method": { label: "Where You Use It", entityAValue: CHATGPT_ACCESS, entityBValue: MJ_ACCESS, winner: "tie" },
      "Free Trial Availability (2026)": { label: "Free Use", entityAValue: CHATGPT_FREE, entityBValue: MJ_FREE, winner: "a" },
      "Subscription Cost (Monthly)": { entityAValue: CHATGPT_COST, entityBValue: MJ_COST, winner: "a" },
      "Community & Showcase Features": {
        label: "What Else You Get",
        entityAValue: "The rest of ChatGPT, such as text chats and file questions",
        entityBValue: "A public showcase of other people's work, and videos besides pictures",
        winner: "tie",
      },
      "Text-in-Image Rendering Quality": {
        label: "Words Inside the Picture",
        entityAValue: CHATGPT_TEXT,
        entityBValue: MJ_TEXT_VALUE,
        winner: "tie",
      },
    },

    keepAttributeSlugs: [
      "monthly-subscription-cost",
      "free-trial-images-per-month",
      "maximum-output-resolution",
      "text-rendering-accuracy-in-images",
      "primary-platform",
      "release-date",
    ],
    attributeNames: {
      "free-trial-images-per-month": "Free Images",
      "release-date": "Current Version",
      "text-rendering-accuracy-in-images": "Words in Pictures",
    },
    attributeUnits: {
      "monthly-subscription-cost": null,
      "free-trial-images-per-month": null,
      "maximum-output-resolution": null,
      "text-rendering-accuracy-in-images": null,
      "primary-platform": null,
      "release-date": null,
    },
    attributes: {
      "monthly-subscription-cost": {
        "DALL-E 3": { valueText: CHATGPT_COST, valueNumber: null, winner: true },
        Midjourney: { valueText: MJ_COST, valueNumber: null, winner: false },
      },
      "free-trial-images-per-month": {
        "DALL-E 3": { valueText: "Limited; OpenAI gives no fixed number", valueNumber: null, winner: true },
        Midjourney: { valueText: "None on its website or in Discord", valueNumber: null, winner: false },
      },
      "maximum-output-resolution": {
        "DALL-E 3": { valueText: CHATGPT_SIZE, valueNumber: null, winner: false },
        Midjourney: { valueText: MJ_SIZES, valueNumber: null, winner: false },
      },
      "text-rendering-accuracy-in-images": {
        "DALL-E 3": { valueText: CHATGPT_TEXT, valueNumber: null, winner: false },
        Midjourney: { valueText: MJ_TEXT_VALUE, valueNumber: null, winner: false },
      },
      "primary-platform": {
        "DALL-E 3": { valueText: CHATGPT_ACCESS, valueNumber: null, winner: false },
        Midjourney: { valueText: MJ_ACCESS, valueNumber: null, winner: false },
      },
      "release-date": {
        "DALL-E 3": { valueText: "Images 2.6, November 4, 2026", valueNumber: null, winner: false },
        Midjourney: { valueText: "V9, the default since December 9, 2026", valueNumber: null, winner: false },
      },
    },

    entityText: {
      "DALL-E 3": {
        shortDesc: "The image maker inside ChatGPT, which took the place of DALL-E 3. You describe a picture and change it in a chat.",
        bestFor: "People who want a picture now and then, or who used DALL-E in ChatGPT",
      },
      Midjourney: {
        shortDesc: "AI image generator on its own website and in Discord, with four pictures per request and detailed settings.",
        bestFor: "Artists, designers and hobbyists who make many pictures and want control over the style",
      },
    },
    prosCons: {
      "DALL-E 3": {
        "Superior text rendering within images with accurate placement and readability":
          "You can try it on ChatGPT's free plan, with a limited number of images",
        "Exceptional prompt understanding and literal interpretation of complex descriptions":
          "You ask for changes in plain words, in the same chat",
        "Maximum resolution of 1792×1024 pixels for detailed outputs":
          "You can mark the part of a picture that should change",
        "Seamless ChatGPT Plus integration for conversational image generation":
          "Comes with the rest of ChatGPT, on the free plan and every paid plan",
        "Direct web portal access without requiring third-party platforms":
          "Works on the web, on computers and in the phone app, and makes GIFs too",
        "Higher subscription cost at $20/month (though includes full ChatGPT access)":
          "The free plan limits the number of images, and OpenAI gives no fixed number",
        "Smaller creative community compared to Midjourney's Discord ecosystem":
          "DALL-E 3 itself is gone, so an old prompt can give a different kind of picture",
        "Less emphasis on artistic style variation and aesthetic refinement":
          "You steer it mostly with words and preset filters, and we found no menu of settings like Midjourney's",
      },
      Midjourney: {
        "Produces highly polished, aesthetically refined images with strong visual appeal":
          "Makes four pictures for each request, so you can pick one and vary it",
        "Extensive style and artistic parameter controls for creative customization":
          "Settings for the version, speed, style and how unusual the result may be",
        "Generous free trial with 25 free images per month":
          "Unlimited images in the slower Relax mode, from the Standard plan at $30 a month",
        "Lower subscription pricing ($10-30/month based on tier)":
          "The cheapest plan, Basic, is $10 a month, or $8 a month billed yearly",
        "Vibrant Discord community with public galleries, showcases, and inspiration sharing":
          "Works on its own website and in Discord, where its community helps",
        "Requires Discord account and operates primarily through Discord bot interface":
          "No free trial on its website or in Discord",
        "Historically weaker at rendering readable text within images":
          "Words in pictures work best in the Latin alphabet, and Midjourney's text guide still advises keeping them short",
        "Standard maximum resolution limited to 1024×1024 pixels":
          "Basic has only 3.3 hours of fast image making a month and no Relax mode",
      },
    },

    fanoutFaqs: [
      {
        question: "Is DALL-E 3 still available?",
        answer:
          "No. OpenAI shut DALL-E 3 down for developers on May 12, 2026, after announcing it on November 14, 2025. In ChatGPT a newer image model has been the default since March 25, 2025. The current version there is ChatGPT Images 2.6, from November 4, 2026.",
      },
      {
        question: "What replaced DALL-E in ChatGPT?",
        answer:
          "ChatGPT Images. You use it the same way, by describing a picture in a chat, and you can now ask for changes to that picture or mark the part that should change. It is available on every ChatGPT plan, and the free plan limits how many images you can make.",
      },
    ],
    faqAnswers: {
      "Which AI image generator is better for rendering text within images?":
        "Both can put words in a picture today. In ChatGPT Images you put the words in quotes and check the spelling, and OpenAI advises keeping them short. Midjourney also wants them in double quotes, and says that its version V9 renders text more reliably, including longer passages. It works best with the Latin alphabet.",
      "Can I use DALL-E 3 or Midjourney for free?":
        "DALL-E 3 is retired, but its successor, ChatGPT Images, works on ChatGPT's free plan with a limited number of images. Midjourney has no free trial on its website or in Discord. It does point to a limited trial in the niji journey app for iPhone and Android.",
      "Which produces more aesthetically beautiful images?":
        "That is a matter of taste, and we have no fair measurement to offer. Midjourney gives you four pictures at a time and settings for style, which suits people who like to try many looks. ChatGPT Images gives you a picture that you adjust in words. Try the same description in both before you pay for a longer plan.",
      "Do I need Discord to use these tools?":
        "No. ChatGPT Images works inside ChatGPT. Midjourney has its own website, where you can log in with a Google or a Discord account. You need Discord only if you want to make images there.",
      "Which is cheaper: DALL-E 3 or Midjourney?":
        "ChatGPT Images, which replaced DALL-E 3, costs nothing extra on ChatGPT's free plan, within a limit. ChatGPT Go is $8 a month and Plus $20. Midjourney starts at $10 a month for Basic, or $8 a month billed yearly, and Standard is $30 a month, or $24 billed yearly. A ChatGPT plan also covers chats and other tools, and a Midjourney plan covers images and video.",
    },

    sources: [
      { claim: "OpenAI: DALL-E 3 announced as retiring on November 14, 2025, and shut down on May 12, 2026", url: OPENAI_RETIRED },
      { claim: "OpenAI: a newer image model became the default in ChatGPT on March 25, 2025", url: OPENAI_DEFAULT },
      { claim: "ChatGPT Images 2.6: November 4, 2026, on every plan, on the web, computers and phones, with GIFs and marking", url: OPENAI_IMAGES },
      { claim: "ChatGPT Images: how to describe, change and add words to a picture", url: OPENAI_ACADEMY },
      { claim: "ChatGPT: Go $8 and Plus $20 a month", url: CHATGPT_PLANS },
      { claim: "ChatGPT: limited image creation on the free plan", url: CHATGPT_LIMITS },
      { claim: "OpenAI: check spelling and legibility of words in a picture", url: OPENAI_SIZES },
      { claim: "Midjourney: Basic $10, Standard $30, fast hours and Relax mode, yearly prices", url: MJ_PLANS },
      { claim: "Midjourney: no free trial on the website or in Discord", url: MJ_TRIALS },
      { claim: "Midjourney: log in with Google or Discord", url: MJ_LOGIN },
      { claim: "Midjourney: a set of four images for each request", url: MJ_START },
      { claim: "Midjourney: settings and variations", url: MJ_CREATE },
      { claim: "Midjourney: a community showcase, and videos", url: MJ_PAGES },
      { claim: "Midjourney: V9 is the default since December 9, 2026, and renders text more reliably", url: MJ_VERSION },
      { claim: "Midjourney: words in double quotes, best in the Latin alphabet", url: MJ_TEXT },
      { claim: "Midjourney: image sizes in V9", url: MJ_SIZE },
    ],
    retiredClaims: [
      "1792×1024",
      "1024×1024",
      "25 free",
      "25 images",
      "$10-30",
      "October 2023",
      "July 2022",
      "Discord-based",
      "requires Discord",
      "75% more",
      "DALL-E 3 wins",
    ],
  },
};
