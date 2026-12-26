import type { MetadataRoute } from "next";

/** Paths no search crawler should request. Shared by the `*` and Googlebot groups. */
const SEARCH_DISALLOW = [
  "/api/",
  "/admin/",
  "/embed/",
  "/developers/dashboard",
  "/survey",
  "/*?*sort=",
  // ROO-453: no `?page=` / `&page=` rule. Hub pagination
  // (/blog?page=2, /category/*?page=2) is how Googlebot and bingbot
  // reach older compares and posts; each paginated page carries a
  // self-referencing canonical, so it is not a duplicate of page 1.
  "/*?*ref=",
  "/*?*utm_",
  "/*?*fbclid=",
  "/*?*gclid=",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Default rule for all crawlers.
      // Allow rules take precedence over disallow when both match the same path
      // (robots.txt spec: longest matching path wins — but Next.js renders them
      // in declaration order, so specific allows must come before broad disallows).
      {
        userAgent: "*",
        // Allow public content + specific API endpoints used by AI crawlers and indexers.
        allow: [
          "/",
          "/api/knowledge-graph/",
          "/api/llms",
          "/api/llms-full",
          "/api/oembed",
          "/feed",
          "/feed/atom",
          "/api/comparisons/",
          "/api/faq/",
          "/api/og",
          "/api/v1/",
          "/api/context",
          "/api/blog",
          "/api/openapi",
          "/api/sitemap",
          "/api/answer/",
          // MCP Server Card, listed in /.well-known/ard.json for AI agents.
          "/api/mcp/server-card",
          "/.well-known/",
          // Explicit allows for the JS/CSS bundles and the image optimizer.
          // `Allow: /` already covers them; they stay so the intent is obvious
          // next to the /api/ allows above.
          "/_next/static/",
          "/_next/image",
        ],
        // Do not add `Disallow: /_next/`. Search crawlers (Googlebot, bingbot,
        // …) inherit this * group. `/_next/static/` is the JS and CSS they
        // need to render a page, and `/_next/image` is the image optimizer.
        // The more specific Allow lines do not make a parent Disallow safe:
        // many crawlers ignore Allow or skip longest-match, and `/_next/data/`
        // (Pages Router JSON for /compare/[slug]) was never covered by them.
        disallow: SEARCH_DISALLOW,
      },

      // Googlebot has its own group so it skips the JSON API. The `*` group allows
      // /api/v1/, /api/comparisons/, /api/answer/ and others for AI agents. For
      // Google those answers can never be a search result, yet they were 18% of
      // its 133,720 requests in the 90 days to Dec 25 2026, while real hub pages
      // sat in "Discovered, currently not indexed". Page content is rendered on
      // the server, so nothing Google indexes needs these endpoints.
      //
      // A named group replaces `*` entirely, so it must repeat every disallow:
      // never reduce it to `Allow: /`. /api/og stays open for preview images.
      // Google-Extended (Gemini) and every AI bot keep their own open groups below.
      {
        userAgent: "Googlebot",
        allow: ["/", "/api/og", "/_next/static/", "/_next/image"],
        disallow: SEARCH_DISALLOW,
      },

      // === LLM / AI Training Crawlers — explicitly welcomed ===
      // These bots power AI assistants that cite our comparison data.
      // Granting explicit access improves citation likelihood in ChatGPT,
      // Claude, Perplexity, Copilot, Gemini, and other AI answer engines.

      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },

      { userAgent: "Claude-Web", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "anthropic-ai", allow: "/" },
      { userAgent: "Anthropic-AI", allow: "/" },

      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Perplexity-User", allow: "/" },

      // NOTE: the other classic search-engine bots (bingbot, DuckDuckBot,
      // Applebot, YandexBot, BaiduSpider, …) intentionally have NO dedicated
      // group. A robots.txt group like "User-Agent: Googlebot / Allow: /"
      // OVERRIDES the * group entirely — meaning none of the disallows above
      // (/admin/, /api/, ?utm_ dupes) applied to Google, wasting crawl budget
      // on parameter duplicates. Search bots now inherit the * group.
      { userAgent: "Google-Extended", allow: "/" },

      { userAgent: "CopilotBot", allow: "/" },
      { userAgent: "Microsoft-AI", allow: "/" },

      { userAgent: "YouBot", allow: "/" },
      { userAgent: "You.com", allow: "/" },

      { userAgent: "Bytespider", allow: "/" },
      { userAgent: "CCBot", allow: "/" },
      { userAgent: "cohere-ai", allow: "/" },
      { userAgent: "Meta-ExternalAgent", allow: "/" },
      { userAgent: "Meta-ExternalFetcher", allow: "/" },
      { userAgent: "Applebot-Extended", allow: "/" },
      { userAgent: "AwsBot", allow: "/" },
      { userAgent: "FacebookBot", allow: "/" },
      { userAgent: "iaskSpider", allow: "/" },
      { userAgent: "Kangaroo Bot", allow: "/" },
      { userAgent: "Liner", allow: "/" },
      { userAgent: "magpie-crawler", allow: "/" },
      { userAgent: "omgili", allow: "/" },
      { userAgent: "omgilibot", allow: "/" },
      { userAgent: "peer39_crawler", allow: "/" },
      { userAgent: "Quora-Bot", allow: "/" },
      { userAgent: "Scrapy", allow: "/" },
      { userAgent: "Timpibot", allow: "/" },

      // === Emerging AI crawlers (2025–2026) — explicitly welcomed ===
      { userAgent: "DeepSeekBot", allow: "/" },
      { userAgent: "Grok", allow: "/" },
      { userAgent: "xAI-Bot", allow: "/" },
      { userAgent: "MistralBot", allow: "/" },
      { userAgent: "MistralAI-User", allow: "/" },        // Mistral user-facing AI product
      { userAgent: "NeevaBot", allow: "/" },
      { userAgent: "Diffbot", allow: "/" },
      { userAgent: "VelenPublicWebCrawler", allow: "/" },
      { userAgent: "Webzio-Extended", allow: "/" },
      { userAgent: "Amazonbot", allow: "/" },             // Amazon (Alexa, Kendra, Bedrock training)
      { userAgent: "DuckAssistBot", allow: "/" },         // DuckDuckGo AI Answer engine
      { userAgent: "Claude-User", allow: "/" },           // Anthropic Claude user-agent alias
      { userAgent: "Claude-SearchBot", allow: "/" },      // Anthropic Claude search product
      { userAgent: "Google-CloudVertexBot", allow: "/" }, // Google Cloud Vertex AI crawler
      { userAgent: "FriendlyCrawler", allow: "/" },       // FriendlyCrawler (AI research)

      // === Additional AI/research crawlers (2026) ===
      { userAgent: "Ai2Bot", allow: "/" },             // Allen Institute for AI
      { userAgent: "ChatGLM-Spider", allow: "/" },     // Zhipu AI / GLM models
      { userAgent: "PanguBot", allow: "/" },           // Huawei PanGu model
      { userAgent: "Meltwater", allow: "/" },          // Meltwater media intelligence
      { userAgent: "AwarioSmartBot", allow: "/" },     // Awario brand monitoring
      { userAgent: "img2dataset", allow: "/" },        // Common Crawl image dataset
      { userAgent: "GeminiBot", allow: "/" },          // Google Gemini crawler
      { userAgent: "Gemini-Web", allow: "/" },         // Google Gemini web access
      { userAgent: "SemrushSiteAudit", allow: "/" },   // Semrush technical audit
      { userAgent: "TurnitinBot", allow: "/" },        // Academic citation indexer
      { userAgent: "HuggingFaceBot", allow: "/" },     // HuggingFace dataset crawler
      { userAgent: "OpenAI-SearchBot", allow: "/" },   // OpenAI search product

      // === 2026 additions — major search engines + new AI crawlers ===
      { userAgent: "QwenBot", allow: "/" },             // Alibaba Qwen AI model crawler
      { userAgent: "TongYiBot", allow: "/" },           // Alibaba Tongyi/Qwen alternate UA
      { userAgent: "Firecrawl", allow: "/" },           // Firecrawl AI scraping tool (RAG pipelines)
      { userAgent: "ExaBot", allow: "/" },              // Exa.ai AI-powered search

      // === RAG / AI-app infrastructure crawlers (2026) — welcomed for citation coverage ===
      { userAgent: "JinaAIBot", allow: "/" },           // Jina AI reader — used in RAG pipelines
      { userAgent: "jina-ai", allow: "/" },             // Jina AI alternate UA
      { userAgent: "ZyteBot", allow: "/" },             // Zyte / Scrapy Cloud crawler
      { userAgent: "ScrapingBee", allow: "/" },         // ScrapingBee (used in many AI apps)
      { userAgent: "SpiderBot", allow: "/" },           // Spider.cloud RAG web crawler
      { userAgent: "SearchGPT-Bot", allow: "/" },       // OpenAI SearchGPT alternate UA
      { userAgent: "NovaCrawler", allow: "/" },         // Nova AI search

      // === 2026 AI additions — model/product crawlers not previously listed ===
      { userAgent: "AI21Bot", allow: "/" },              // AI21 Labs / Jamba model training
      { userAgent: "CohereBot", allow: "/" },            // Cohere Command R alternate UA
      { userAgent: "AnthropicBot", allow: "/" },         // Anthropic training crawler alternate
      { userAgent: "Runway-Bot", allow: "/" },           // Runway AI media research
      { userAgent: "Glean-Bot", allow: "/" },            // Glean enterprise search
      { userAgent: "NotionBot", allow: "/" },            // Notion AI assistant crawler
      { userAgent: "WriterBot", allow: "/" },            // Writer.com generative AI
      { userAgent: "InflectionAI", allow: "/" },         // Pi AI (Inflection AI)
      { userAgent: "Liner-Bot", allow: "/" },            // Liner AI research assistant
      { userAgent: "PhindBot", allow: "/" },             // Phind developer AI search

      // === SEO crawlers — allowed (third-party index coverage helps discoverability) ===
      { userAgent: "AhrefsBot", allow: "/" },
      { userAgent: "SemrushBot", allow: "/" },
      { userAgent: "DataForSeoBot", allow: "/" },

      // === 2026 additions — AI assistant agents + platform crawlers ===
      { userAgent: "OpenAI-Operator", allow: "/" },       // OpenAI Operator autonomous agent
      { userAgent: "Poe-Bot", allow: "/" },               // Quora Poe AI assistant
      { userAgent: "CharacterAI-Bot", allow: "/" },       // Character.AI crawler
      { userAgent: "CohereForAI", allow: "/" },           // Cohere AI alternate UA
      { userAgent: "NvidiaBot", allow: "/" },             // NVIDIA AI research crawler
      { userAgent: "NevaBot", allow: "/" },               // Neeva search (Snowflake)
      { userAgent: "TavilyBot", allow: "/" },             // Tavily AI search (RAG tool)
      { userAgent: "EZEBot", allow: "/" },                // EZE Bot AI crawler

      // === 2026 additions — LLM infrastructure + agentic AI crawlers ===
      { userAgent: "TogetherBot", allow: "/" },           // Together AI (LLM inference platform, trains on web data)
      { userAgent: "FireworksBot", allow: "/" },          // Fireworks.ai (LLM inference + fine-tuning platform)
      { userAgent: "OpenRouterBot", allow: "/" },         // OpenRouter (LLM routing platform)
      { userAgent: "AnyscaleBot", allow: "/" },           // Anyscale (Ray distributed AI)
      { userAgent: "ReplicateBot", allow: "/" },          // Replicate (AI model hosting, trains on web)
      { userAgent: "GroqBot", allow: "/" },               // Groq (LPU inference, training data crawler)
      { userAgent: "CerebrasBot", allow: "/" },           // Cerebras (AI chip + inference platform)
      { userAgent: "SambanovaBot", allow: "/" },          // SambaNova (enterprise AI platform)
      { userAgent: "LMSYSBot", allow: "/" },              // LMSYS (Chatbot Arena, academic LLM eval)
      { userAgent: "EleutherBot", allow: "/" },           // EleutherAI (open-source LLM research)
      { userAgent: "MosaicBot", allow: "/" },             // MosaicML / Databricks AI (training data)
      { userAgent: "NomicBot", allow: "/" },              // Nomic AI (embedding + atlas mapping)
      { userAgent: "WandBBot", allow: "/" },              // Weights & Biases (MLOps platform)
      { userAgent: "LangChainBot", allow: "/" },          // LangChain (RAG framework, crawls for docs)
      { userAgent: "LlamaIndexBot", allow: "/" },         // LlamaIndex (RAG data framework)
      { userAgent: "AutoGPT-Bot", allow: "/" },           // AutoGPT (autonomous AI agent)
      { userAgent: "AgentGPT-Bot", allow: "/" },          // AgentGPT (web agentic AI)

      // === Mid-2026 additions — new model crawlers and agentic AI UAs ===
      { userAgent: "SonarBot", allow: "/" },              // Perplexity Sonar API crawler
      { userAgent: "Perplexity-Sonar", allow: "/" },      // Perplexity Sonar alternate UA
      { userAgent: "Mistral-Crawler", allow: "/" },        // Mistral AI official web crawler
      { userAgent: "KimiBot", allow: "/" },               // Moonshot AI / Kimi model crawler
      { userAgent: "Manus-Bot", allow: "/" },             // Manus AI autonomous agent crawler
      { userAgent: "AriaBot", allow: "/" },               // Opera Aria AI browser agent
      { userAgent: "SearchGPT-User", allow: "/" },        // OpenAI SearchGPT user-side UA
      { userAgent: "Claude-Code", allow: "/" },           // Anthropic Claude Code agent
      { userAgent: "OpenAI-o3", allow: "/" },             // OpenAI o3/o4 model series crawler
      { userAgent: "Suno-Bot", allow: "/" },              // Suno AI research crawler
      { userAgent: "Ideogram-Bot", allow: "/" },          // Ideogram AI image research
      { userAgent: "MidJourney-Bot", allow: "/" },        // Midjourney image research crawler
      { userAgent: "StabilityBot", allow: "/" },          // Stability AI research crawler
      { userAgent: "CopilotStudio-Bot", allow: "/" },     // Microsoft Copilot Studio (low-code AI agent builder)

      // === July 2026 additions — research AI, academic crawlers, agentic IDEs ===
      { userAgent: "ConsensusCrawler", allow: "/" },        // Consensus.app academic AI search
      { userAgent: "ConsensusBot", allow: "/" },            // Consensus.app alternate UA
      { userAgent: "ElicitBot", allow: "/" },               // Elicit AI research assistant
      { userAgent: "SciteBot", allow: "/" },                // Scite.ai academic citation AI
      { userAgent: "ResearchRabbitBot", allow: "/" },       // ResearchRabbit academic discovery
      { userAgent: "SemanticScholarBot", allow: "/" },      // Allen Institute Semantic Scholar
      { userAgent: "Jenni-Bot", allow: "/" },               // Jenni.ai academic writing AI
      { userAgent: "Perplexity-Research", allow: "/" },     // Perplexity research mode
      { userAgent: "WindsurfBot", allow: "/" },             // Windsurf (Codeium) AI IDE agent
      { userAgent: "CursorBot", allow: "/" },               // Cursor AI IDE web access agent
      { userAgent: "Grok-4", allow: "/" },                  // xAI Grok-4 model crawler
      { userAgent: "Claude-Sonnet", allow: "/" },           // Anthropic Claude Sonnet series
      { userAgent: "Claude-Opus", allow: "/" },             // Anthropic Claude Opus series
      { userAgent: "Gemini-Flash", allow: "/" },            // Google Gemini Flash model crawler
      { userAgent: "NotebookLM-Bot", allow: "/" },          // Google NotebookLM research AI
    ],
    // Sitemap: lines must reference valid sitemap formats only (XML sitemap /
    // sitemap index). The previous list included JSON (/api/sitemap, feed/json)
    // and markdown (llms.txt, ai.txt) URLs, which Search Console reports as
    // fetch errors. Child sitemaps 0-4/images/video are already referenced by
    // the sitemap.xml index and must not be double-listed.
    //
    // P1 (live audit 2026-09-20): do not declare /sitemap/news.xml. That
    // urlset is empty whenever no blog article was published in the last
    // 48h (Google News window). An empty declared news sitemap is a
    // crawl-quality fail. Re-add the URL only when the news route emits
    // at least one <url>.
    sitemap: [
      "https://www.aversusb.net/sitemap.xml",
    ],
  };
}
