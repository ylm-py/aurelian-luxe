import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { SITE_NAME } from "@/constants/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href={ROUTES.home}
      className={cn("font-display text-on-surface text-2xl tracking-wide", className)}
      aria-label={`${SITE_NAME} home`}
    >
      {SITE_NAME.toUpperCase()}
    </Link>
  );
}
