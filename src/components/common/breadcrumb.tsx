import Link from "next/link";
import { ChevronRight } from "lucide-react";

import type { NavLink } from "@/types";

interface BreadcrumbProps {
  items: NavLink[];
}

/** Simple breadcrumb trail. The last item renders as plain text (current
 * page) while earlier items are links, matching standard a11y practice. */
export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-on-surface-variant text-xs">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className="text-on-surface">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-primary transition-colors">
                  {item.label}
                </Link>
              )}
              {!isLast && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
