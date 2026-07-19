"use client";

import { Heart } from "lucide-react";

import { cn } from "@/lib/utils";
import { useWishlist } from "@/hooks/use-wishlist";

interface WishlistButtonProps {
  productId: string;
  className?: string;
}

/** Circular heart toggle reused on product cards and the product detail
 * page. Keeps wishlist add/remove logic in one place. */
export function WishlistButton({ productId, className }: WishlistButtonProps) {
  const { isSaved, toggle } = useWishlist();
  const saved = isSaved(productId);

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        toggle(productId);
      }}
      aria-pressed={saved}
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      className={cn(
        "bg-surface-container-lowest/90 text-on-surface-variant hover:text-primary flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-colors",
        className
      )}
    >
      <Heart className={cn("h-4 w-4", saved && "fill-primary text-primary")} />
    </button>
  );
}
