/**
 * Sets the publish date of comparisons that the promote-provisional job made
 * public to the day they went public (see src/lib/seo/promoted-publish-date.ts).
 * Before the Dec 26, 2026 fix they kept their generation date and showed the
 * promotion as an update.
 *
 * Dry run by default: prints how many pages it found and what each publish
 * date would become. Pass --apply to write. Writes use raw SQL and touch only
 * published_at, so Prisma's @updatedAt does not stamp the row and the update
 * date stays as it is. Pages show the new date after their next revalidation.
 *
 * Run it after the code fix is deployed (otherwise the job keeps adding pages
 * with the old behaviour) and before scripts/repair-bulk-sync-dates.ts, which
 * reads published_at when it picks a page's real date.
 *
 * Usage:
 *   npx tsx scripts/repair-promoted-publish-dates.ts              # dry run
 *   npx tsx scripts/repair-promoted-publish-dates.ts --apply      # write
 *   npx tsx scripts/repair-promoted-publish-dates.ts --out promoted-dates.csv
 */

import * as dotenv from "dotenv";
import * as path from "path";
import * as fs from "fs";
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

import { PrismaClient } from "@prisma/client";
import { promotedGoLiveDate } from "../src/lib/seo/promoted-publish-date";

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  const apply = process.argv.includes("--apply");
  const out = arg("--out");
  const prisma = new PrismaClient();

  const rows = await prisma.$queryRaw<
    { id: string; slug: string; status: string; published_at: Date | null; updated_at: Date; promotion: unknown }[]
  >`SELECT id, slug, status, published_at, updated_at, content->'promotion' AS promotion
    FROM comparisons
    WHERE status = 'published' AND content ? 'promotion'`;

  const plan = rows
    .map((r) => ({
      id: r.id,
      slug: r.slug,
      from: r.published_at,
      updated: r.updated_at,
      to: promotedGoLiveDate({ status: r.status, publishedAt: r.published_at, promotion: r.promotion }),
    }))
    .filter((p): p is typeof p & { to: Date } => p.to !== null)
    .sort((a, b) => b.to.getTime() - a.to.getTime());

  console.log(`Published pages with a promotion record: ${rows.length}. Publish date to move: ${plan.length}.`);
  const byMonth = new Map<string, number>();
  for (const p of plan) byMonth.set(p.to.toISOString().slice(0, 7), (byMonth.get(p.to.toISOString().slice(0, 7)) ?? 0) + 1);
  console.log(`Went public, by month: ${[...byMonth].map(([m, n]) => `${m} ${n}`).join(", ") || "none"}`);
  for (const p of plan.slice(0, 20)) {
    console.log(`  ${p.slug}: published ${p.from?.toISOString() ?? "null"} -> ${p.to.toISOString()} (updated ${p.updated.toISOString()})`);
  }

  if (out) {
    const csv = [
      "slug,published_from,published_to,updated_at",
      ...plan.map((p) => `${p.slug},${p.from?.toISOString() ?? ""},${p.to.toISOString()},${p.updated.toISOString()}`),
    ];
    fs.writeFileSync(out, csv.join("\n") + "\n");
    console.log(`Wrote ${out}`);
  }

  if (!apply) {
    console.log("Dry run. Pass --apply to write.");
  } else {
    let n = 0;
    for (const p of plan) {
      // Raw SQL: prisma.comparison.update would re-stamp updated_at to now.
      n += await prisma.$executeRaw`UPDATE comparisons SET published_at = ${p.to} WHERE id = ${p.id} AND status = 'published' AND published_at IS NOT DISTINCT FROM ${p.from}`;
    }
    console.log(`Updated ${n} rows.`);
  }

  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
