"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackConnectorAction } from "@/lib/utils/analytics";

/** A link to /connectors from elsewhere on the site, counted by where it sits. */
export function PromoLink({
  href,
  surface,
  className,
  children,
}: {
  href: string;
  surface: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={className} onClick={() => trackConnectorAction("connector_promo_clicked", { surface })}>
      {children}
    </Link>
  );
}
