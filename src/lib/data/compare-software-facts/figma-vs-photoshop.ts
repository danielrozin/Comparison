// Figma vs Photoshop (/compare/figma-vs-photoshop), checked Dec 31, 2026.
//
// Both prices were wrong: Figma Professional is $16 per Full seat billed yearly
// (not $12) and Photoshop $22.99 on the annual plan (not $22.49), so "88%
// cheaper" was wrong too. The page said Figma can't work offline (it partly can)
// and has unlimited editors (200). Adoption percentages, learning hours and the
// plugin count had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const ADOBE_PLANS = "https://www.adobe.com/creativecloud/plans.html";
const PHOTOSHOP = "https://www.adobe.com/products/photoshop.html";
const PHOTOSHOP_AI = "https://helpx.adobe.com/photoshop/desktop/generative-ai/generative-ai-features-overview.html";
const CAMERA_RAW =
  "https://helpx.adobe.com/camera-raw/desktop/get-started/overview-and-setup/introduction-camera-raw.html";
const PHOTOSHOP_1990 =
  "https://blog.adobe.com/en/publish/2025/02/19/celebrating-35-years-of-creativity-community-innovation-with-adobe-photoshop";
const ADOBE_OFFLINE = "https://helpx.adobe.com/creative-cloud/kb/internet-connection-creative-cloud-apps.html";
const PHOTOSHOP_INVITE = "https://blog.adobe.com/en/publish/2021/03/18/modern-creative-collaboration-cloud-documents";
const PHOTOSHOP_COEDIT =
  "https://blog.adobe.com/en/publish/2025/01/14/photoshop-unlocks-creative-collaboration-with-live-co-editing-join-private-beta";
const FIGMA_PROFESSIONAL = "https://www.figma.com/professional/";
const FIGMA_BILLING =
  "https://forum.figma.com/report-a-problem-6/full-seat-offers-at-16-but-i-am-being-charged-20-57530";
const FIGMA_STARTER = "https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview";
const FIGMA_PLANS = "https://help.figma.com/hc/en-us/articles/360040328273-Compare-Figma-plans-and-features";
const FIGMA_AI = "https://help.figma.com/hc/en-us/articles/23870272542231-Use-AI-tools-in-Figma-Design";
const FIGMA_PEOPLE = "https://help.figma.com/hc/en-us/articles/1500006775761-How-many-people-can-be-in-a-file-at-once";
const FIGMA_OFFLINE = "https://help.figma.com/hc/en-us/articles/360040328553-What-can-I-do-offline-in-Figma";
const FIGMA_IMAGES = "https://help.figma.com/hc/en-us/articles/360041098433-Adjust-the-properties-of-an-image";
const FIGMA_MAKE = "https://help.figma.com/hc/en-us/articles/31304412302231-Explore-Figma-Make";
const FIGMA_IMPORT = "https://help.figma.com/hc/en-us/articles/360040028034-Add-images-and-videos-to-designs";
const FIGMA_SYSTEM = "https://help.figma.com/hc/en-us/articles/360039827194-What-are-the-system-requirements-for-Figma";
const PHOTOSHOP_NEURAL =
  "https://helpx.adobe.com/photoshop/desktop/effects-filters/neural-filters/neural-filters-gallery.html";

export const FIGMA_VS_PHOTOSHOP: Record<string, CompareContentOverride> = {
  "figma-vs-photoshop": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Figma is for designing app and website screens with a team. Photoshop is for editing one picture in detail. Compare prices, tools and offline use.",
    shortAnswer:
      "Figma is for designing app and website screens with other people. Photoshop is for editing and retouching a single picture. Figma has a free plan, and Professional costs $16 per Full seat a month billed yearly, or $20 billed monthly. Photoshop costs $22.99 a month on the annual plan, billed monthly.",
    verdict:
      "Choose Figma if you design apps or websites, work on the same file as other people, or build a shared set of components. Choose Photoshop if you retouch photos, combine images or prepare pictures for print. They do different jobs, so decide by whether you work on screens or on pictures.",
    quickAnswerTldr:
      "Figma is the better fit for designing app and website screens with a team. Photoshop is the better fit for retouching and editing pictures.",
    quickAnswerKeyFact:
      "Figma Professional costs $16 per Full seat a month billed yearly and there is a free plan. Photoshop costs $22.99 a month on the annual plan, billed monthly.",
    quickAnswerWinnerReason:
      "Up to 200 people can edit one Figma file at the same time. Photoshop has the retouching tools and masks for detailed work on one picture.",

    // The label asks for hours, and neither company gives any.
    dropKeyDifferences: ["Learning Curve (Hours to Proficiency)"],
    keyDifferences: {
      "Subscription Cost (Monthly, 2026)": {
        entityAValue: "Professional: $16 per Full seat, billed yearly",
        entityBValue: "$22.99 on the annual plan, billed monthly",
        winner: "a",
      },
      "Collaboration Model": {
        entityAValue: "Up to 200 people editing one file at the same time",
        entityBValue: "Shared cloud documents, edited at different times",
        winner: "a",
      },
      "Raster/Photo Editing Capabilities": {
        entityAValue: "Color sliders, and AI tools to remove backgrounds, erase objects and expand images",
        entityBValue: "Layers, masks, retouching tools, Generative Fill and Generative Upscale",
        winner: "b",
      },
      "Offline Access": {
        entityAValue: "Partly: pages already loaded and one new file",
        entityBValue: "Yes, with a license check every 30 days",
        winner: "b",
      },
      "Vector & Design Systems": {
        entityAValue: "Vector shapes, components, variables and shared libraries",
        entityBValue: "Made for images, not for shared sets of components",
        winner: "a",
      },
    },

    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "monthly-subscription-cost-2026-",
      "real-time-collaborative-editors",
      "ai-photo-enhancement-features",
      "offline-mode",
      "native-design-system-support",
    ],
    attributeUnits: {
      "real-time-collaborative-editors": null,
    },
    attributes: {
      "monthly-subscription-cost-2026-": {
        Figma: {
          valueText: "Free, or Professional at $16 per Full seat billed yearly ($20 billed monthly)",
          valueNumber: 16,
          winner: true,
        },
        "Adobe Photoshop (2026)": {
          valueText: "$22.99 on the annual plan, billed monthly",
          valueNumber: 22.99,
          winner: false,
        },
      },
      "real-time-collaborative-editors": {
        Figma: { valueText: "Up to 200 in one file", valueNumber: 200, winner: true },
        "Adobe Photoshop (2026)": {
          valueText: "Shared cloud documents are edited at different times; live co-editing was announced as a beta in January 2025",
          valueNumber: null,
          winner: false,
        },
      },
      "ai-photo-enhancement-features": {
        Figma: {
          valueText: "Make and edit images, remove backgrounds, erase objects, expand images and boost resolution",
          winner: false,
        },
        "Adobe Photoshop (2026)": {
          valueText: "Generative Fill, Generative Expand, Generative Upscale, Harmonize and Neural Filters",
          winner: true,
        },
      },
      "offline-mode": {
        Figma: {
          valueText: "Partly: you can edit pages already loaded and create one new file, but not open other files",
          winner: false,
        },
        "Adobe Photoshop (2026)": {
          valueText: "Yes: the app checks its license every 30 days, with 99 days of grace on an annual plan",
          winner: true,
        },
      },
      "native-design-system-support": {
        Figma: { valueText: "Yes: components, variants and variables, with shared libraries on paid plans", winner: true },
        "Adobe Photoshop (2026)": { valueText: "No: it is made for editing images", winner: false },
      },
    },

    entityText: {
      Figma: {
        shortDesc: "Design tool for app and website screens, where a team can edit and prototype together in a web browser.",
        bestFor: "UX and UI designers, product teams and anyone who designs app or website screens with other people.",
      },
      "Adobe Photoshop (2026)": {
        shortDesc: "Adobe's image editor, with layers, masks and retouching tools for detailed work on one picture.",
        bestFor: "Photographers, retouchers, digital artists and designers who prepare pictures for print or screen.",
      },
    },
    prosCons: {
      Figma: {
        "Real-time collaborative editing with unlimited team members on the same file":
          "Up to 200 people can edit one file at the same time, with live cursors",
        "Native design system support with components, variants, and tokens":
          "Reusable components and variables, with shared team libraries on paid plans",
        "Significantly lower cost at $12/month per editor vs competitors":
          "Free plan, and Professional at $16 per Full seat a month billed yearly",
        "No installation required—works on Windows, Mac, and Linux browsers":
          "Works in a web browser, with apps for Mac and Windows",
        "Integrated prototyping and handoff tools reduce design-to-dev friction":
          "Prototypes with linked screens, and Dev Mode for developers on paid plans",
        "FigJam whiteboarding built-in for brainstorming and ideation":
          "The free plan includes three files in FigJam, Figma's whiteboard",
        "Requires active internet connection—cannot work offline":
          "Offline, you can only edit pages already loaded and create one new file",
        "Raster/photo editing capabilities are minimal; not suitable for photography":
          "Has sliders and AI tools for images, but not the retouching tools photographers need",
        "Performance can degrade with very large files (10,000+ objects)":
          "The free plan holds three Design and Sites files in total, plus unlimited drafts",
        "Limited 3D design capabilities compared to specialist tools":
          "Conditional prototypes, team libraries and Dev Mode need a paid plan",
      },
      "Adobe Photoshop (2026)": {
        "Generative Expand and Generative Fill use AI to extend and modify photos with one-click simplicity":
          "Generative Fill and Generative Expand add, remove or extend parts of a photo with AI",
        "Content-Aware Fill and advanced masking tools for professional photo retouching":
          "Masks, selections and retouching tools to heal, clone and remove details",
        "Offline desktop application—no internet required for core workflows":
          "The desktop app works offline, with a license check every 30 days",
        "Super Resolution upscaling and Neural Filters for AI-powered enhancements":
          "Generative Upscale and Neural Filters improve or change a picture",
        "Seamless integration with Creative Cloud (Illustrator, InDesign, Premiere)":
          "Opens raw camera files through the included Camera Raw plug-in",
        "30+ year legacy with industry-standard tools, plugins, and community resources":
          "Released in 1990, with versions for desktop, web and mobile in one plan",
        "High subscription cost at $22.49/month (88% more expensive than Figma per seat)":
          "Costs $22.99 a month on the annual plan, billed monthly",
        "Collaboration requires manual file-sharing or Creative Cloud Sync—no real-time co-editing":
          "People edit a shared cloud document at different times; live co-editing was announced as a beta",
        "Steeper learning curve (40-60 hours) due to complex interface and thousands of features":
          "Layers, tools and panels take time to learn",
        "Overkill for UI/UX design; lacks native design system and component framework":
          "Not made for app and website screens: it has no shared component libraries or prototypes",
      },
    },

    faqAnswers: {
      "Can I use Figma and Photoshop together in my workflow?":
        "Yes. A common way is to retouch a photo in Photoshop, save it as a JPG or PNG, and place it in your Figma design. Figma imports JPG, PNG, HEIC, WebP and GIF images, and TIFF in the Safari browser. That way each tool does the job it is made for: Photoshop the picture, Figma the screen around it.",
      "Is Figma suitable for photo editing or graphic design?":
        "Figma suits screens and simple graphics better than photo editing. It has sliders for exposure, contrast, saturation, temperature, tint, highlights and shadows, and AI tools that remove a background, erase an object or expand an image. It doesn't have Photoshop's retouching tools, such as heal and clone, for detailed work on a photo.",
      "Which software has better collaboration features for remote teams?":
        "Figma. Up to 200 people can edit one file at the same time, with live cursors and comments. In Photoshop you can invite others to edit a cloud document, but Adobe describes that as editing at different times. Adobe announced live co-editing as a beta in January 2025.",
      "Will Photoshop's AI features (Generative Fill) make Figma obsolete?":
        "No. Generative Fill changes what is in a picture, by adding, removing or replacing objects. Figma is for laying out screens, linking them into a prototype and handing them to developers. Figma also has its own AI tools, including Figma Make for building prototypes from a prompt.",
      "What if I'm a freelancer choosing between Figma and Photoshop—which is better value?":
        "It depends on your work. For apps and websites, start with Figma's free plan, which has three Design and Sites files in total and unlimited drafts. Professional is $16 per Full seat a month billed yearly, or $20 billed monthly. For photos, Photoshop is $22.99 a month on the annual plan, billed monthly. Adobe's Photography plan includes Photoshop, Lightroom and 1 TB of storage for $19.99 a month on the same terms, so compare the two before you buy.",
    },

    sources: [
      { claim: "Figma: Professional is $16 per Full seat a month", url: FIGMA_PROFESSIONAL },
      { claim: "Figma staff: a Full seat is $16 a month billed yearly and $20 billed monthly", url: FIGMA_BILLING },
      {
        claim: "Figma: Starter has three Design and Sites files in total, three FigJam files and unlimited drafts",
        url: FIGMA_STARTER,
      },
      { claim: "Figma: team libraries, Dev Mode and conditional logic need a paid plan", url: FIGMA_PLANS },
      { claim: "Figma: up to 200 people editing one file", url: FIGMA_PEOPLE },
      { claim: "Figma: what works offline", url: FIGMA_OFFLINE },
      { claim: "Figma: image sliders", url: FIGMA_IMAGES },
      { claim: "Figma: AI image tools", url: FIGMA_AI },
      { claim: "Figma: Figma Make turns a prompt into an interactive app", url: FIGMA_MAKE },
      { claim: "Figma: image formats it imports", url: FIGMA_IMPORT },
      { claim: "Figma: works in a browser, with apps for Mac and Windows", url: FIGMA_SYSTEM },
      {
        claim: "Adobe: Photoshop $22.99 and the Photography plan $19.99 a month, annual plans billed monthly",
        url: ADOBE_PLANS,
      },
      { claim: "Adobe: Photoshop on desktop, web and mobile, with layers, masks and retouching", url: PHOTOSHOP },
      { claim: "Adobe: generative AI features in Photoshop", url: PHOTOSHOP_AI },
      { claim: "Adobe: Neural Filters", url: PHOTOSHOP_NEURAL },
      { claim: "Adobe: license check every 30 days and 99 days of grace on annual plans", url: ADOBE_OFFLINE },
      { claim: "Adobe: invited people edit a cloud document at different times", url: PHOTOSHOP_INVITE },
      { claim: "Adobe: live co-editing announced as a beta in January 2025", url: PHOTOSHOP_COEDIT },
      { claim: "Adobe: raw camera files open through Camera Raw", url: CAMERA_RAW },
      { claim: "Adobe: Photoshop was released in 1990", url: PHOTOSHOP_1990 },
    ],
    retiredClaims: [
      "$12/mo",
      "$22.49",
      "88%",
      "58%",
      "72%",
      "10,000+",
      "20-30 hours",
      "20–30 hours",
      "40-60 hours",
      "40–60 hours",
      "unlimited real-time",
      "Unlimited simultaneous",
      "single editor per file",
      "cannot work offline",
      "cloud-only",
      "Creative Cloud Sync",
    ],
  },
};
