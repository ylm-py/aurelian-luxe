"use client";

import { useWishlistContext } from "@/context/wishlist-context";

export function useWishlist() {
  const { productIds, toggle, isSaved, remove } = useWishlistContext();

  return {
    productIds,
    toggle,
    isSaved,
    remove,
    count: productIds.length,
  };
}
