/**
 * Puts back the real "last modified" date on comparisons that a bulk job
 * re-dated without changing their content (see src/lib/seo/bulk-date-repair.ts).
 *
 * Dry run by default: prints the bulk windows it found and what each page's date
 * would become. Pass --apply to write. Writes use raw SQL so Prisma's
 * @updatedAt does not stamp the row again. Pages show the repaired date after
 * their next revalidation.
 *
 * Usage:
 *   npx tsx scripts/repair-bulk-sync-dates.ts              # dry run
 *   npx tsx scripts/repair-bulk-sync-dates.ts --apply      # write
 *   npx tsx scripts/repair-bulk-sync-dates.ts --min-rows 25 --out repair.csv
 */

import * as dotenv from "dotenv";
import * as path from "path";
import * as fs from "fs";
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

import { PrismaClient } from "@prisma/client";
import { bulkWindowKey, findBulkWindows, realLastModified } from "../src/lib/seo/bulk-date-repair";

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  const apply = process.argv.includes("--apply");
  const minRows = Number(arg("--min-rows") ?? 25);
  const out = arg("--out");
  const prisma = new PrismaClient();

  const rows = await prisma.comparison.findMany({
    select: {
      id: true,
      slug: true,
      status: true,
      updatedAt: true,
      createdAt: true,
      publishedAt: true,
      reviewedAt: true,
      lastRefreshedAt: true,
      changeLogs: {
        where: { action: { in: ["created", "updated", "published"] } },
        select: { createdAt: true },
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  const windows = findBulkWindows(rows.map((r) => r.updatedAt), minRows);
  console.log(`Bulk windows (>= ${minRows} rows in one minute): ${[...windows].join(", ") || "none"}`);

  const plan = rows
    .filter((r) => windows.has(bulkWindowKey(r.updatedAt)))
    .map((r) => ({
      id: r.id,
      slug: r.slug,
      status: r.status,
      from: r.updatedAt,
      to: realLastModified({ ...r, lastContentLogAt: r.changeLogs[0]?.createdAt ?? null }),
    }));

  const fixable = plan.filter((p) => p.to !== null);
  console.log(`Re-dated rows: ${plan.length}. Repairable: ${fixable.length}. No earlier real date: ${plan.length - fixable.length}.`);
  for (const p of plan.slice(0, 20)) {
    console.log(`  ${p.slug} (${p.status}): ${p.from.toISOString()} -> ${p.to?.toISOString() ?? "keep (no earlier date)"}`);
  }

  if (out) {
    const csv = ["slug,status,from,to", ...plan.map((p) => `${p.slug},${p.status},${p.from.toISOString()},${p.to?.toISOString() ?? ""}`)];
    fs.writeFileSync(out, csv.join("\n") + "\n");
    console.log(`Wrote ${out}`);
  }

  if (!apply) {
    console.log("Dry run. Pass --apply to write.");
  } else {
    let n = 0;
    for (const p of fixable) {
      // Raw SQL: prisma.comparison.update would re-stamp updated_at to now.
      n += await prisma.$executeRaw`UPDATE comparisons SET updated_at = ${p.to} WHERE id = ${p.id} AND updated_at = ${p.from}`;
    }
    console.log(`Updated ${n} rows.`);
  }

  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
