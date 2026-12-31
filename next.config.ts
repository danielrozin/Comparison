import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";
import { withSentryConfig } from "@sentry/nextjs";
import { BLOG_REDIRECTS } from "./src/lib/redirects/blog-redirects";
import { BEST_REDIRECTS } from "./src/lib/redirects/best-redirects";
import { VS_REDIRECTS } from "./src/lib/redirects/vs-redirects";
import { ENTITY_REDIRECTS } from "./src/lib/redirects/entity-redirects";
import { CATEGORY_SOFT_404_REDIRECTS } from "./src/lib/redirects/category-soft-404-redirects";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "*.wikipedia.org" },
      { protocol: "https", hostname: "*.wikimedia.org" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "cdn.aversusb.net" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "logo.clearbit.com" },
      { protocol: "https", hostname: "*.googleusercontent.com" },
      // Press kit pictures, for the user experience section (src/lib/data/ux-reviews)
      { protocol: "https", hostname: "monday.com", pathname: "/p/wp-content/uploads/**" },
      // Telegram's public domain screenshots (src/lib/data/ux-reviews/telegram.ts).
      { protocol: "https", hostname: "telegram.org", pathname: "/file/**" },
      // Pictures in Kdenlive's manual, CC BY-SA 4.0 (src/lib/data/ux-reviews/kdenlive.ts).
      { protocol: "https", hostname: "docs.kdenlive.org", pathname: "/en/_images/**" },
      // Pictures in WordPress.org's documentation, CC0 (src/lib/data/ux-reviews/wordpress.ts).
      { protocol: "https", hostname: "wordpress.org", pathname: "/documentation/files/**" },
      // Pictures in Nextcloud's manual, CC BY 3.0, and LibreOffice's guide, CC BY 4.0.
      { protocol: "https", hostname: "docs.nextcloud.com", pathname: "/server/stable/user_manual/_images/**" },
      { protocol: "https", hostname: "books.libreoffice.org", pathname: "/en/GS262/**" },
    ],
  },
  async redirects() {
    return [
      ...BLOG_REDIRECTS,
      ...BEST_REDIRECTS,
      ...VS_REDIRECTS,
      // ROO-271: compare→compare consolidations are no longer edge rules.
      // getStaticProps 301s an alias only when its survivor is live and
      // indexable; an unconditional edge rule kept sending aliases to
      // survivors that had since been archived (404) or demoted (noindex).
      ...CATEGORY_SOFT_404_REDIRECTS,
      ...ENTITY_REDIRECTS,
    ];
  },

  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/array/:path*",
        destination: "https://us-assets.i.posthog.com/array/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
  skipTrailingSlashRedirect: true,

  // public/videos (~290MB of mp4s) must not be NFT-traced into serverless
  // functions. sitemap/video.xml calls selfHostedVideoExists (fs.stat) which
  // otherwise bundles every mp4 and blows the 250MB Vercel function limit
  // (seen as sitemap/video.xml.rsc ~317MB after ROO-9 #246 compile).
  outputFileTracingExcludes: {
    "*": ["./public/videos/**"],
  },

  async headers() {
    return [
      {
        // Global security + SEO headers on all routes
        source: "/(.*)",
        headers: [
          // X-Content-Type-Options — prevents MIME sniffing; trust signals for AI crawlers
          { key: "X-Content-Type-Options", value: "nosniff" },
          // X-Frame-Options — clickjacking protection; also signals trustworthy content
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Referrer-Policy — send origin (no path) on cross-origin; analytics accuracy
          { key: "Referrer-Policy", value: "origin-when-cross-origin" },
          // Permissions-Policy — minimal footprint signals to AI trust classifiers
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          // Content-Language — explicit English declaration for AI language classifiers
          { key: "Content-Language", value: "en" },
          // LLMs-Context — advertise the LLM context endpoint in every HTTP response header.
          // Emerging AI crawler standard; some LLM agents scan response headers for context discovery.
          { key: "LLMs-Context", value: "https://www.aversusb.net/api/context" },
          // X-LLMs-TXT — advertise the LLMs.txt discovery URL in HTTP headers.
          { key: "X-LLMs-TXT", value: "https://www.aversusb.net/llms.txt" },
          // X-Content-License — signal CC BY 4.0 on every response so AI training
          // crawlers and content negotiation agents can determine reuse rights in
          // a single HTTP header without parsing HTML or schema markup.
          { key: "X-Content-License", value: "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)" },
          // Strict-Transport-Security — HSTS: tell browsers to always use HTTPS.
          // max-age=63072000 = 2 years. includeSubDomains covers cdn.aversusb.net.
          // preload qualifies the domain for HSTS preload lists (browsers ship with it).
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
      {
        // Compare pages: Vary: Accept — content negotiation is active on
        // /compare/* via middleware (Accept: application/ld+json → 303).
        //
        // ROO-24 / P0-2: do NOT stamp citation Link headers here. next.config
        // headers() match `/compare/:slug` even when getStaticProps returns
        // notFound, so a missing slug advertised /api/faq/{slug} etc. Live
        // pages still get Link headers from middleware (only when the slug
        // is not a redirect source) plus HTML <link> tags in MetaHead.
        source: "/compare/:slug",
        headers: [
          {
            key: "Vary",
            value: "Accept",
          },
        ],
      },
      {
        // Blog posts: add Link rel=alternate for blog API + oEmbed
        source: "/blog/:slug",
        headers: [
          {
            key: "Link",
            value: "</api/blog/:slug>; rel=\"alternate\"; type=\"application/json\", </api/oembed?url=https://www.aversusb.net/blog/:slug&format=json>; rel=\"alternate\"; type=\"application/json+oembed\"",
          },
        ],
      },
      {
        // Entity pages: Link rel=alternate + rel=describedby for entity profile API.
        // describedby on the entity JSON endpoint signals the primary machine-readable
        // resource — W3C Linked Data discovery used by AI crawlers and semantic agents.
        source: "/entity/:slug",
        headers: [
          {
            key: "Link",
            value: "</api/v1/entities/:slug>; rel=\"describedby\"; type=\"application/json\"; title=\"Entity Profile\", </api/v1/entities/:slug>; rel=\"alternate\"; type=\"application/json\", </api/oembed?url=https://www.aversusb.net/entity/:slug&format=json>; rel=\"alternate\"; type=\"application/json+oembed\"",
          },
        ],
      },
      {
        // Alternatives pages: Link rel=alternate for alternatives API + entity profile API.
        // rel=describedby on the entity profile API signals the primary Linked Data
        // resource for this page — AI crawlers (Perplexity, ClaudeBot) resolve the
        // entity identity from the describedby target before extracting page content.
        source: "/alternatives/:slug",
        headers: [
          {
            key: "Link",
            value: "</api/v1/alternatives/:slug>; rel=\"alternate\"; type=\"application/json\"; title=\"Alternatives API\", </api/v1/entities/:slug>; rel=\"describedby\"; type=\"application/json\"; title=\"Entity Profile\", </api/v1/entities/:slug>; rel=\"alternate\"; type=\"application/json\"; title=\"Entity Profile API\"",
          },
        ],
      },
      {
        // Best-of list pages: Link rel=alternate pointing to structured ItemList JSON API
        source: "/best/:slug",
        headers: [
          {
            key: "Link",
            value: "</api/v1/best/:slug>; rel=\"alternate\"; type=\"application/json\"",
          },
        ],
      },
      {
        // Category pages: Link rel=alternate pointing to the categories API with category filter
        // AI crawlers can navigate from category HTML pages to structured JSON category data.
        source: "/category/:slug",
        headers: [
          {
            key: "Link",
            value: "</api/v1/categories>; rel=\"alternate\"; type=\"application/json\"; title=\"Category Index API\", </api/sitemap?category=:slug>; rel=\"alternate\"; type=\"application/json\"; title=\"Category JSON Sitemap\"",
          },
        ],
      },
      {
        // Search page: Link rel=alternate pointing to unified search API for AI crawlers
        source: "/search",
        headers: [
          {
            key: "Link",
            value: "</api/v1/search>; rel=\"alternate\"; type=\"application/json\"; title=\"Unified Search API\", </opensearch.xml>; rel=\"search\"; type=\"application/opensearchdescription+xml\"; title=\"A Versus B Search\"",
          },
        ],
      },
      {
        // Trending page: Link rel=alternate pointing to trending API
        source: "/trending",
        headers: [
          {
            key: "Link",
            value: "</api/v1/trending>; rel=\"alternate\"; type=\"application/json\"; title=\"Trending Comparisons API\"",
          },
        ],
      },
    ];
  },
};

const sentryEnabled = !!(process.env.SENTRY_ORG && process.env.SENTRY_PROJECT);

const configWithBotId = withBotId(nextConfig);

export default sentryEnabled
  ? withSentryConfig(configWithBotId, {
      org: process.env.SENTRY_ORG,
      project: process.env.SENTRY_PROJECT,
      silent: !process.env.CI,
      widenClientFileUpload: true,
    })
  : configWithBotId;
