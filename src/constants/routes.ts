/** Centralized route paths. Import this instead of hardcoding hrefs so
 * renaming a route only requires a change in one place. */
export const ROUTES = {
  home: "/",
  shop: "/shop",
  product: (slug: string) => `/product/${slug}`,
  cart: "/cart",
  checkout: "/checkout",
  wishlist: "/wishlist",
} as const;
