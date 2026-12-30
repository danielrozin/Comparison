import Link from "next/link";
import type { CompareLinkTarget } from "@/lib/seo/compare-links";

/**
 * "Monday.com vs Asana" under a product's name in an alternatives table.
 * Renders nothing when we have no comparison Google may index.
 */
export function AlternativeCompareLink({
  link,
  size = "table",
}: {
  link: CompareLinkTarget | undefined;
  size?: "table" | "card";
}) {
  if (!link) return null;
  return (
    <Link
      href={link.href}
      className={
        size === "card"
          ? "mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-primary-600 underline"
          : "mt-1 block text-xs font-semibold text-primary-600 hover:underline"
      }
    >
      {link.label}
    </Link>
  );
}
