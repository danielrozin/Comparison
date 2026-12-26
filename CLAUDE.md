# A Versus B (aversusb.net)

Side-by-side comparisons that help people decide: compare pages, buying guides, hubs, a blog, and a data connector for AI assistants. The number that matters: monetizable actions a month from real visitors (`docs/experiments/KPIS.md`).

Next.js 15 (App Router, plus the Pages Router for `/compare/*`), React 19, TypeScript, Tailwind 4, Prisma on Neon Postgres, Vitest, PostHog, Vercel.

**This repository is public.** No passwords, keys, customer details, revenue or private plans in code, commits or pull requests.

## Commands

- Install: `npm ci`, then `npx prisma generate`
- Run: `npm run dev` (port 3000). It starts without a database, with sample data
- Test: `npm run test`. One file: `npx vitest run path/to/file.test.ts`
- Types: `npx tsc --noEmit`. Lint: `npm run lint`
- Build: `npm run build`. Never set `VERCEL_ENV=production` yourself: that build migrates the live database

CI (`.github/workflows/ci.yml`) runs lint, types, tests, build and a secret scan on each pull request, in about 10 minutes. The red `Workers Builds: comparison` check is left over from an old setup (`docs/CI.md`): ignore it.

## Before you say it's done

- Run the verify skill on every change to what a visitor sees or does.
- Say what you ran and what it showed. If something didn't start, give the error.
- For a bug: reproduce it, find the cause, add a test that fails because of it, fix it, then look for the same mistake elsewhere.
- Never skip, weaken or delete a test to make it pass.

## Rules

- Work on a branch and open a pull request. A merge to `main` goes straight to the live site, so only the owner decides to merge.
- One change per pull request: before, after, how it was tested, the risk, how to undo it.
- Every price, date and figure on a page needs a primary source, read on the day. If it can't be checked, leave it out.
- No made-up ratings, review counts, testers or dates. AI-drafted pages say so, and "human reviewed" needs a recorded sign-off: `docs/ai-content-review-policy.md`.
- A page's "Updated" date moves only when its content changes. Never take a date from the clock.
- Paid links go through `src/lib/affiliate/programs.ts` and show their disclosure.
- Visitor tests: one per surface, big changes only, behind a PostHog flag with the current page as fallback, logged in `docs/experiments/PLAN.md`. Check after launch that both versions record.
- No automated job rewrites live pages.

## Where things are

- `src/pages/compare/[slug].tsx`: the compare page. Its content is `src/lib/data/editorial-compares/` first, then the database
- `src/lib/data/hubs.ts`, `best-entries.ts`: hubs and buying guides
- `src/lib/data/entity-pictures.ts`, `shared-name-pictures.ts`: pictures
- `src/lib/seo/`: metadata, structured data, dates and which pages Google may index
- `src/lib/redirects/`: old addresses. `src/middleware.ts`: rate limits, 410s, headers
- `src/app/api/cron/` with `vercel.json`: scheduled jobs
- `src/lib/mcp/`: the connector for AI assistants. It must state what the page states

## Targets

- Phones: main content in under 2.5 s, a tap answered in under 200 ms.
- No server errors on any page, and every scheduled job finishes in time.

## Read when it matters

- Writing or changing page content: `docs/editorial-guidelines.md`, `docs/ai-content-review-policy.md`
- Tests and numbers: `docs/experiments/PLAN.md`, `docs/experiments/KPIS.md`
- Deploys and checks: `docs/CI.md`

## Learned the hard way

- The root layout reads the A/B test cookie, so no app page is static, whatever `revalidate` says. A dynamic route whose `generateStaticParams` can return an empty list is filed as static and then fails on every visit. Use `dynamic = "force-dynamic"` there.
- A page that answers 200 on one deployment can fail on the next when a list in the database becomes empty. Test the empty case.
- Before you refresh a page, check that its live address answers 200 and that Google may index it: `src/lib/seo/thin-compare-noindex.ts` hides some pages.
- A name isn't a picture. The automatic lookup gave Steam a geyser and Obsidian a rock. Add new names to the picture files and look at the result.
- The same fact lives in the text, FAQ, metadata, structured data and connector. Change all of them together.
- External calls fail quietly. Give each one a time limit, and make a job stop and report when a provider refuses its key.
- A scheduled job that sends its report last tells nobody when it runs out of time. Keep time for the report.
- Vercel previews can share the live database: votes, forms and new comparisons there may be real.
- Fixed bars and floating buttons cover content on phones. Look at the bottom of the page at 390 px wide, with the cookie notice open and closed.
