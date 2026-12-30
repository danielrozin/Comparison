import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/utils/constants";
import { AssistantLink, CopyButton } from "@/components/connectors/ConnectorActions";
import { PS5_VS_PS5_PRO } from "@/lib/data/editorial-compares/ps5-vs-ps5-pro";
import { connectorAssistants } from "@/lib/mcp/assistants";
import { TOOL_DEFINITIONS } from "@/lib/mcp/tools";

const TITLE = `${SITE_NAME} connector (MCP) for Claude, ChatGPT, Grok and more`;
const DESC = `Add ${SITE_NAME} to Claude, ChatGPT, Gemini, Grok, Cursor or any MCP client. Ask it to compare two things and get our verdict in the chat, with a link to the full page. Free, no account.`;
const PAGE_URL = `${SITE_URL}/connectors`;
const MCP_URL = `${SITE_URL}/api/mcp`;
const ASSISTANTS = connectorAssistants(MCP_URL, SITE_NAME);

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESC, url: PAGE_URL, type: "website", siteName: SITE_NAME },
};

export default function ConnectorsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav className="mb-6 text-sm text-text-secondary" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-1.5" aria-hidden="true">/</span>
        <span>AI connector</span>
      </nav>

      <header className="max-w-3xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-text mb-4">
          Use {SITE_NAME} inside your AI assistant
        </h1>
        <p className="text-lg text-text-secondary">
          Ask Claude, ChatGPT, Grok or another assistant to compare two things, and it can answer
          from our comparison, with a link to the full page. The connector is free, only reads our
          pages and needs no account with us.
        </p>
      </header>

      <nav aria-label="Pick your assistant" className="mb-10">
        <p className="text-sm font-semibold text-text mb-3">Which assistant do you use?</p>
        <ul className="flex flex-wrap gap-2 list-none">
          {ASSISTANTS.map((a) => (
            <li key={a.id}>
              <a
                href={`#${a.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-border bg-white px-4 text-sm font-medium text-text hover:border-primary-300 hover:bg-primary-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                {a.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="grid gap-6 lg:grid-cols-2 mb-14">
        <section aria-labelledby="example-heading" className="rounded-2xl border border-border bg-surface-alt p-5 sm:p-6">
          <h2 id="example-heading" className="text-lg font-semibold text-text mb-4">What you get</h2>
          <p className="ml-auto mb-3 w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-primary-600 px-4 py-2.5 text-sm text-white">
            <span className="sr-only">You ask: </span>
            Compare the PS5 and the PS5 Pro with {SITE_NAME}.
          </p>
          <div className="max-w-[95%] rounded-2xl rounded-bl-sm border border-border bg-white px-4 py-3 text-sm text-text">
            <p className="sr-only">The connector answers:</p>
            <p>{PS5_VS_PS5_PRO.shortAnswer}</p>
            <p className="mt-2">
              <Link href={`/compare/${PS5_VS_PS5_PRO.slug}`} className="inline-flex min-h-11 items-center text-primary-700 underline">
                {PS5_VS_PS5_PRO.title}: the full comparison
              </Link>
            </p>
          </div>
          <p className="mt-3 text-xs text-text-secondary">
            This is the short answer our connector sends. Your assistant may word it differently.
          </p>
        </section>

        <section aria-labelledby="url-heading" className="rounded-2xl border border-border bg-surface-alt p-5 sm:p-6">
          <h2 id="url-heading" className="text-lg font-semibold text-text mb-2">Connector address</h2>
          <p className="text-sm text-text-secondary mb-3">
            Some assistants fill this in for you. The others ask you to paste it.
          </p>
          <code className="block break-all rounded-lg border border-border bg-white px-3 py-3 text-sm text-text mb-3">
            {MCP_URL}
          </code>
          <CopyButton value={MCP_URL} label="Copy address" assistant="page_top" className="w-full sm:w-auto" />
          <h3 className="mt-6 text-sm font-semibold text-text mb-2">Then ask things like</h3>
          <ul className="list-disc pl-5 space-y-1 text-sm text-text-secondary">
            <li>Compare HBO Max and Netflix with {SITE_NAME}.</li>
            <li>What does {SITE_NAME} say are the best password managers?</li>
            <li>Which alternatives to Notion has {SITE_NAME} compared?</li>
          </ul>
        </section>
      </div>

      <section aria-labelledby="setup-heading" className="mb-14">
        <h2 id="setup-heading" className="text-2xl font-display font-bold text-text mb-2">Connect your assistant</h2>
        <p className="text-text-secondary mb-6">
          It takes a minute or two. You always confirm in your own assistant before anything is added.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {ASSISTANTS.map((a) => (
            <article
              key={a.id}
              id={a.id}
              aria-labelledby={`${a.id}-heading`}
              className="scroll-mt-24 flex flex-col rounded-2xl border border-border bg-white p-5 sm:p-6"
            >
              <h3 id={`${a.id}-heading`} className="text-lg font-semibold text-text mb-3">{a.name}</h3>
              {(a.action || a.copyAddress) && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {a.action && (
                    <AssistantLink href={a.action.href} assistant={a.id} kind={a.action.kind}>
                      {a.action.label}
                    </AssistantLink>
                  )}
                  {a.copyAddress && <CopyButton value={MCP_URL} label="Copy address" assistant={a.id} />}
                </div>
              )}
              {a.command && (
                <div className="mb-4">
                  <code className="block break-all rounded-lg border border-border bg-surface-alt px-3 py-3 text-sm text-text mb-2">
                    {a.command}
                  </code>
                  <CopyButton value={a.command} label="Copy command" assistant={a.id} />
                </div>
              )}
              <ol className="list-decimal pl-5 space-y-1.5 text-sm text-text-secondary">
                {a.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              {a.limits && (
                <p className="mt-4 border-t border-border pt-3 text-sm text-text-secondary">{a.limits}</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="tools-heading" className="mb-14">
        <h2 id="tools-heading" className="text-2xl font-display font-bold text-text mb-4">What it can do</h2>
        <ul className="grid gap-3 md:grid-cols-2 list-none">
          {TOOL_DEFINITIONS.map((tool) => (
            <li key={tool.name} className="rounded-xl border border-border p-4">
              <p className="font-semibold text-text">{tool.title}</p>
              <p className="text-text-secondary text-sm mt-1">{tool.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="privacy-heading" className="max-w-3xl mb-10">
        <h2 id="privacy-heading" className="text-2xl font-display font-bold text-text mb-3">What we record</h2>
        <p className="text-text-secondary">
          The connector only receives what your assistant sends to a tool, such as the two things to
          compare. For each request we record which assistant called it, which tool it used and which
          of our pages it returned. We don&apos;t keep your search words or anything else from your conversation.
          Links from the connector are tagged so we can count visits that come from AI assistants.
          Our answers carry no ads or paid placements. See our{" "}
          <Link href="/privacy" className="text-primary-700 underline">privacy policy</Link> for more.
        </p>
      </section>

      <div className="max-w-3xl space-y-3 text-sm text-text-secondary">
        <p>
          Building something bigger? Our <Link href="/developers" className="underline">developer API</Link>{" "}
          has the full comparison data.
        </p>
        <p>
          Assistant names are trademarks of their owners. {SITE_NAME} isn&apos;t affiliated with them,
          and naming them here doesn&apos;t mean that they endorse us.
        </p>
      </div>
    </div>
  );
}
