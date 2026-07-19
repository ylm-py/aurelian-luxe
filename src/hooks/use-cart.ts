"use client";

import { useCartContext } from "@/context/cart-context";
import { calculateCartSummary, calculateItemCount } from "@/utils/cart-calculations";

/** Public hook surface for cart state. Components should import this
 * instead of reaching into CartContext directly, keeping the context
 * implementation swappable. */
export function useCart() {
  const { items, addItem, removeItem, updateQuantity, clearCart } = useCartContext();

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    summary: calculateCartSummary(items),
    itemCount: calculateItemCount(items),
  };
}
