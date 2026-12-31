// Canva vs Photoshop (/compare/canva-vs-photoshop), checked Dec 31, 2026.
//
// The page priced Photoshop at $22.99 in the table and $54.99 in the analysis
// (it is $22.99 on the annual plan) and Canva Pro at $10, $12.99 and $13 (it is
// $12 billed yearly or $18 monthly). It sold Canva Teams, which is closed to new
// customers, dated Photoshop to 1988 (1990) and said it has no templates and
// Canva no CMYK. Company value, margins, scores and hours had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const CANVA_PLANS = "https://www.canva.com/learn/canva-pro-vs-canva-enterprise/";
const CANVA_PLAN_CONTENTS = "https://www.canva.com/learn/everything-about-canvas-new-pricing/";
const CANVA_PRO = "https://www.canva.com/pro/";
const CANVA_DOWNLOADS = "https://www.canva.com/help/download-file-types/";
const CANVA_SHARING = "https://www.canva.com/design-school/resources/sharing-collaborating-and-downloading/";
const CANVA_USERS = "https://www.canva.com/newsroom/news/canva-create-2026-ai/";
const CANVA_TIMELINE = "https://www.canva.com/newsroom/news/canva-10-year-timeline/";
const CANVA_AFFINITY = "https://www.canva.com/newsroom/news/affinity-free/";
const CANVA_2024 = "https://www.canva.com/newsroom/news/canva-2024-wrap/";
const ADOBE_PLANS = "https://www.adobe.com/creativecloud/plans.html";
const PHOTOSHOP = "https://www.adobe.com/products/photoshop.html";
const ADOBE_CREDITS = "https://helpx.adobe.com/creative-cloud/apps/generative-ai/generative-credits-faq.html";
const PHOTOSHOP_FILL = "https://www.adobe.com/products/photoshop/generative-fill.html";
const PHOTOSHOP_FILL_BETA = "https://blog.adobe.com/en/publish/2023/05/23/future-of-photoshop-powered-by-adobe-firefly";
const CAMERA_RAW =
  "https://helpx.adobe.com/camera-raw/desktop/get-started/overview-and-setup/introduction-camera-raw.html";
const PHOTOSHOP_PRINT = "https://helpx.adobe.com/photoshop/desktop/print/prepare-images-for-commercial-printing.html";
const PHOTOSHOP_1990 =
  "https://blog.adobe.com/en/publish/2025/02/19/celebrating-35-years-of-creativity-community-innovation-with-adobe-photoshop";
const CANVA_BUSINESS = "https://www.canva.com/newsroom/news/introducing-canva-business/";

export const CANVA_VS_PHOTOSHOP: Record<string, CompareContentOverride> = {
  "canva-vs-photoshop": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Canva builds layouts from templates. Photoshop edits photos with layers and masks. Compare prices, templates, AI tools and who each one suits.",
    keyDifferences: {
      "Learning Curve": {
        entityAValue: "You change a ready-made template",
        entityBValue: "You learn layers, tools and panels first",
      },
      "Professional Features": {
        entityAValue: "Layouts, text, brand kits and simple photo edits",
        entityBValue: "Layers, masks, retouching and raw photos",
      },
      "Monthly Cost": {
        entityAValue: "Free, or Pro at $12 a month billed yearly",
        entityBValue: "$22.99 a month on the annual plan, billed monthly",
      },
      "Photo Retouching": {
        entityAValue: "Simple edits; Background Remover needs Pro",
        entityBValue: "Heal, clone, remove and refine details",
      },
      "Template Library": {
        entityAValue: "1.6M+ on Free, 3.6M+ with Pro",
        entityBValue: "Templates through Adobe Stock and Adobe Express",
      },
    },

    keepAttributeSlugs: [
      "professional-templates",
      "free-tier-availability",
      "primary-market-focus",
      "monthly-cost",
      "file-format-support",
      "real-time-collaboration",
    ],
    attributeUnits: {
      "professional-templates": null,
      "file-format-support": null,
    },
    attributes: {
      "professional-templates": {
        Canva: { valueText: "1.6M+ on Free, 3.6M+ with Pro", valueNumber: null, winner: true },
        Photoshop: { valueText: "Templates through Adobe Stock and Adobe Express", valueNumber: null, winner: false },
      },
      "free-tier-availability": {
        Canva: { valueText: "Yes: 5 GB of storage, 1.6M+ templates and one Brand Kit", valueNumber: null, winner: true },
        Photoshop: { valueText: "No free plan for the desktop app, but a free trial", valueNumber: null, winner: false },
      },
      "primary-market-focus": {
        Canva: { valueText: "Marketing teams and people without design training", valueNumber: null, winner: false },
        Photoshop: { valueText: "Photographers, retouchers and designers", valueNumber: null, winner: false },
      },
      "monthly-cost": {
        Canva: { valueText: "Free, or Pro at $12 a month billed yearly ($18 billed monthly)", valueNumber: 0, winner: true },
        Photoshop: { valueText: "$22.99 a month on the annual plan, billed monthly", valueNumber: 22.99, winner: false },
      },
      "file-format-support": {
        Canva: { valueText: "Downloads as JPG, PNG, PDF, PPTX, GIF or MP4, and as SVG on paid plans" },
        Photoshop: { valueText: "Opens raw camera files; saves as PSD, JPEG, TIFF and more" },
      },
      "real-time-collaboration": {
        Canva: { valueText: "Several people can edit one design at the same time" },
        Photoshop: { valueText: "Shared cloud documents are edited at different times; live co-editing was announced as a beta in January 2025" },
      },
    },

    entityText: {
      Photoshop: {
        shortDesc: "Adobe's image editor, with layers, masks and retouching tools for detailed work on one picture.",
      },
    },
    prosCons: {
      Canva: {
        "No design skills required": "You start from a finished template and change its text, pictures and colors",
        "Thousands of templates": "More than 1.6 million templates on the free plan and 3.6 million with Pro",
        "Free tier available": "The free plan has 5 GB of storage and downloads as PDF, JPG and PNG",
        "Easy collaboration": "Several people can edit the same design at the same time",
        "Limited professional features": "Background Remover, Magic Resize and CMYK downloads need a paid plan",
      },
      Photoshop: {
        "Industry standard (required for jobs)": "Opens raw camera files through the included Camera Raw plug-in",
        "$22.99/month subscription": "Costs $22.99 a month on the annual plan, billed monthly",
        "Steep learning curve": "Layers, tools and panels take time to learn",
      },
    },

    expertAnalysisReplacements: {
      "Canva and Photoshop represent two fundamentally different approaches to visual design — Canva is a browser-based, template-driven tool for non-designers, while Photoshop is the professional standard for pixel-level image editing and manipulation. The comparison increasingly matters as Canva adds professional features and Photoshop adds AI tools, but the core user distinction remains clear: Canva is for creating, Photoshop is for editing.":
        "Canva and Photoshop represent two different approaches to visual design. Canva is a template-based tool for people without design training, while Photoshop is Adobe's image editor for detailed work on a picture. Canva has added AI tools and Photoshop has added its own, but the main difference remains: in Canva you start from a finished layout, and in Photoshop you build up one image in layers.",
      "Canva (founded 2012, Sydney, Australia; CEO Melanie Perkins; last valued at $26 billion in 2021): Canva has achieved remarkable scale: 170+ million monthly active users by 2026, making it one of the most-used design tools globally. Canva's success is built on radical accessibility — anyone can design without design training, using thousands of pre-built templates for social media posts, presentations, flyers, posters, logos, videos, websites, and more. Canva's drag-and-drop editor, stock library (100+ million assets), and AI features (Canva AI: text-to-image generation, Magic Write for copywriting, Background Remover, Magic Expand) have made it the default choice for marketing teams, small businesses, educators, and non-designers. Canva Teams now competes with basic brand management tools: Brand Kit (company colors, fonts, logos), content approval workflows, and template locking for brand compliance. Pricing: Free (250K templates, 5GB storage); Pro $12.99/month (100M+ stock assets, unlimited storage, Canva AI); Teams $149.90/year (per 5 people); Enterprise (custom). Canva acquired Affinity (Serif) in 2024 — giving it access to Affinity Photo, Designer, and Publisher as professional-grade alternatives to Adobe CC.":
        "Canva launched in 2013 and is led by its cofounder Melanie Perkins. It says more than a quarter of a billion people use it every month. You pick a template for a social post, presentation, flyer, poster, logo, video or website, then change the text, pictures and colors. The free plan has more than 1.6 million templates, 5 GB of storage and a small monthly allowance for AI tools. Pro is $12 a month billed yearly, or $18 billed monthly, with more than 3.6 million templates, a library of more than 141 million photos, videos, graphics and audio files, 100 GB of storage, Background Remover and Magic Resize. Business is $20.83 per person a month billed yearly, or $25 billed monthly, and adds approvals and up to 100 Brand Kits. Enterprise is priced on request. Canva Teams is closed to new sign-ups. Canva also bought Affinity in March 2024, and that app, which combines vector, photo and layout tools, is now free.",
      "Adobe Photoshop (Adobe Inc., San Jose, California; first released 1988 by Thomas and John Knoll; flagship of Adobe Creative Cloud): Photoshop is the industry standard for image editing, photo retouching, digital painting, compositing, and print design — used by photographers, photo retouchers, graphic designers, VFX artists, and print professionals. Photoshop's capabilities that Canva cannot replicate: non-destructive layer editing, professional color management (CMYK, 16-bit/32-bit color depth), pixel-level masking and selection, RAW file processing (Bridge/Camera Raw), professional retouching (frequency separation, dodge/burn), 3D workflow integration, and output-specific control (print bleed, color profiles, spot colors). Adobe Photoshop has been dramatically enhanced by Generative Fill AI (powered by Adobe Firefly, launched 2023) — which allows seamless object addition, removal, and background expansion using text prompts. Adobe Firefly Generative Fill is commercially safe (trained on licensed images only). Photoshop is $54.99/month (standalone) or included in Creative Cloud All Apps ($59.99/month). Adobe Express (previously Adobe Spark) is Adobe's direct Canva competitor — a simpler template-based tool at $9.99/month.":
        "Adobe Photoshop was released in 1990 and was created by Thomas and John Knoll. It is made for image editing, retouching, compositing and preparing pictures for print. You work with layers, masks and selections, so you can change one part of a picture without touching the rest. It opens raw camera files through Camera Raw and has RGB and CMYK workflows for commercial printing. Canva can also download a PDF in CMYK on its paid plans, but it doesn't offer the same control over a single image. Generative Fill, which adds or removes objects from a text prompt, arrived in the Photoshop beta in May 2023. Adobe says its Firefly model was trained on licensed content, such as Adobe Stock, and public domain content. The Photoshop plan includes 25 generative credits a month, and one Generative Fill with Firefly uses one credit. Photoshop costs $22.99 a month on the annual plan, billed monthly. The Photography plan, with Photoshop, Lightroom and 1 TB of storage, is $19.99 a month on the same terms, and Creative Cloud Pro is $69.99. Adobe Express, at $9.99 a month for Premium, is Adobe's own template-based tool and the closer match for Canva. Express Premium is included in the Photoshop plan.",
      "Key differences: Canva wins on accessibility (zero design training needed), template library depth, speed for social/marketing content, AI copywriting, and price for non-designers. Photoshop wins on technical depth, image quality control, RAW processing, professional retouching, and color management for print and professional output. The two tools serve different jobs: Canva for content production at scale; Photoshop for image quality at the pixel level.":
        "Key differences: Canva is quicker to start with, has far more templates and costs less, with a free plan. Photoshop is stronger at retouching, raw photos, masks and detailed control of an image. They do different jobs: Canva for producing finished layouts, Photoshop for working on the picture itself.",
      "The 2026 verdict: Non-designers and marketing teams should use Canva — it enables fast, professional-looking output without design expertise. Professional designers, photographers, and anyone who needs pixel-level control, print-ready output, or professional photo editing should use Photoshop. Many professionals use both: Photoshop for editing and retouching, Canva for quick social content creation.":
        "The 2026 verdict: people without design training and marketing teams should start with Canva, because a template gives them a finished layout to change. Photographers, retouchers and designers who need detailed control of an image should use Photoshop. You can also use both: edit the photo in Photoshop, then place it in a Canva layout.",
    },

    sources: [
      {
        claim: "Canva: Pro is $12 a month billed yearly or $18 billed monthly; Business is $20.83 or $25 per person",
        url: CANVA_PLANS,
      },
      {
        claim:
          "Canva: 1.6M+ templates, 4.7M+ stock items and 5 GB on Free; 3.6M+ templates, 141M+ stock items and 100 GB with Pro",
        url: CANVA_PLAN_CONTENTS,
      },
      { claim: "Canva: Background Remover and Magic Resize are in Pro", url: CANVA_PRO },
      { claim: "Canva: download file types, with SVG and CMYK on paid plans", url: CANVA_DOWNLOADS },
      { claim: "Canva: several people can work on a design at the same time", url: CANVA_SHARING },
      { claim: "Canva: more than a quarter of a billion people a month", url: CANVA_USERS },
      { claim: "Canva: launched in 2013, led by Melanie Perkins", url: CANVA_TIMELINE },
      { claim: "Canva: Affinity joined in March 2024", url: CANVA_2024 },
      { claim: "Canva: Affinity is free", url: CANVA_AFFINITY },
      { claim: "Canva: Canva Teams is closed to new sign-ups", url: CANVA_BUSINESS },
      {
        claim:
          "Adobe: Photoshop $22.99, Photography $19.99, Creative Cloud Pro $69.99 (annual plans billed monthly) and Express Premium $9.99 a month",
        url: ADOBE_PLANS,
      },
      { claim: "Adobe: what Photoshop and its plan include, with 25 generative credits a month", url: PHOTOSHOP },
      {
        claim: "Adobe: live co-editing announced as a beta in January 2025",
        url: "https://blog.adobe.com/en/publish/2025/01/14/photoshop-unlocks-creative-collaboration-with-live-co-editing-join-private-beta",
      },
      { claim: "Adobe: one Generative Fill with Firefly uses one credit", url: ADOBE_CREDITS },
      { claim: "Adobe: what the Firefly model was trained on", url: PHOTOSHOP_FILL },
      { claim: "Adobe: Generative Fill in the Photoshop beta on May 23, 2023", url: PHOTOSHOP_FILL_BETA },
      { claim: "Adobe: raw files open in Photoshop through Camera Raw; saving as PSD, JPEG or TIFF", url: CAMERA_RAW },
      { claim: "Adobe: RGB and CMYK workflows for commercial printing", url: PHOTOSHOP_PRINT },
      { claim: "Adobe: Photoshop was released in 1990", url: PHOTOSHOP_1990 },
    ],
    retiredClaims: [
      "$12.99",
      "$13/mo",
      "$10/month",
      "$120/year",
      "$5/person",
      "$149.90",
      "$54.99",
      "$59.99",
      "170+ million",
      "170M+",
      "30M paid",
      "$26 billion",
      "$42 billion",
      "250K templates",
      "10,000+ templates",
      "100 million images",
      "first released 1988",
      "8-bit only",
      "None built-in",
    ],
  },
};
