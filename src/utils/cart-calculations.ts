import type { CartItem, CartSummary } from "@/types";

/** Free shipping threshold, matches the "Complimentary" shipping shown in
 * the cart/checkout designs. */
const FREE_SHIPPING_THRESHOLD = 0; // Aurelian ships every order free of charge.
const TAX_RATE = 0.08;

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function calculateCartSummary(items: CartItem[]): CartSummary {
  const subtotal = calculateSubtotal(items);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 35;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shipping + tax;

  return { subtotal, shipping, tax, total };
}

export function calculateItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
