---
name: verify
description: Check a change to aversusb.net by running the site and trying to break it. Use before shipping any change to what visitors see or do, or to a scheduled job or public API. Not needed for docs alone.
---

Finish every step that fits the change, then report. "Should work" is not a result.

## 1. Checks and build

1. `npx tsc --noEmit`, `npm run lint`, `npm run test`.
2. `npm run build`, then `npm run start`. If a step fails, stop and give the error.
3. In the route table the build prints, find each changed route. `●` on an app route with no example paths under it means it was filed as static with an empty list, and it will answer 500.

If you can't install or run the project here, push the branch, let CI run these, and use the Vercel preview for the rest. Say that you did.

Leave `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` unset locally, because `localhost` counts as a real visitor.

## 2. Open the pages

At 390 px and 1440 px wide, open every changed page and one neighbour that uses the same component:

- Compare: `/compare/ps5-vs-ps5-pro` (content in the code) and one that comes from the database
- Guides and hubs: `/best/email-marketing-tools-2026`, `/hub/budgeting-apps`
- Lists: `/`, `/category/software`, `/blog`, `/reviews`, `/search?q=ps5`
- Pricing: `/pricing`

Look at the top, the middle and the very bottom, with the cookie notice open and then closed. Check the pictures, and that nothing covers text or buttons.

## 3. Do what a visitor does

Search for a comparison, open it, read the verdict, follow a related comparison, then press the shop button or the email sign-up. For paid features, go from `/pricing` to the checkout and stop before you pay.

On a preview, treat every form, vote and new comparison as real, and don't submit test data unless the change needs it.

Opening a `/compare/` address that has no page can start building one with AI, on the live database. Check those with `curl -I`, never in a browser on a preview.

## 4. Try to break it

- An address that doesn't exist under each changed route: it must answer 404, never 500
- The page with an empty list, no database (`DATABASE_URL` unset) and a missing picture
- Empty and very long search text, accents, another alphabet and an emoji
- A double press, Back halfway, a slow connection, cookies blocked

## 5. Look underneath

- No new errors in the browser console or the server log
- Each analytics event is sent once, with the right name
- Title, description, canonical address, robots tag and structured data match the visible page
- For a change to facts: the page, `/api/v1/comparisons/<slug>` and the connector say the same thing
- For a scheduled job: it finishes inside `maxDuration` in the slowest case, and it reports when a provider refuses or times out

## 6. Speed

Compare the changed page before and after on the phone size: main content, layout shift, and the JavaScript size in the route table. Explain anything that got worse.

## 7. Report

- What you ran and what it showed, with phone and computer pictures for a visible change
- What you couldn't check
- The risk, and how to undo it
- After it goes live: open the live page, then check for new errors an hour later and a week later
