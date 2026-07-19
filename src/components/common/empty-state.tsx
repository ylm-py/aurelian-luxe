import type { LucideIcon } from "lucide-react";
import { PackageOpen } from "lucide-react";

import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}

/** Reusable empty state for empty cart, empty wishlist, no search results,
 * etc. Keeps copy tone and layout consistent across the app. */
export function EmptyState({
  icon: Icon = PackageOpen,
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <Icon className="text-on-surface-variant h-10 w-10" aria-hidden="true" />
      <h2 className="font-display text-on-surface text-2xl">{title}</h2>
      {description && <p className="text-on-surface-variant max-w-sm text-sm">{description}</p>}
      {actionLabel && actionHref && (
        <Button asChild className="mt-2">
          <a href={actionHref}>{actionLabel}</a>
        </Button>
      )}
    </div>
  );
}
