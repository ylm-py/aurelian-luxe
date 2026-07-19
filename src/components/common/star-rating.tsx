import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  className?: string;
}

/** Renders a row of 5 stars, filled proportionally to `rating`. Used on
 * product cards, product detail pages, and review lists. */
export function StarRating({ rating, reviewCount, className }: StarRatingProps) {
  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={cn(
              "h-3.5 w-3.5",
              index < Math.round(rating)
                ? "fill-primary text-primary"
                : "text-outline-variant fill-none"
            )}
            aria-hidden="true"
          />
        ))}
      </div>
      {typeof reviewCount === "number" && (
        <span className="text-on-surface-variant text-xs">
          {rating.toFixed(1)} ({reviewCount} reviews)
        </span>
      )}
    </div>
  );
}
