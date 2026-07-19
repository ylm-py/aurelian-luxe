import type { Metadata } from "next";

import { WishlistPageClient } from "./wishlist-page-client";
import { getAllProducts } from "@/services/product-service";

export const metadata: Metadata = {
  title: "My Wishlist",
};

export default async function WishlistPage() {
  const allProducts = await getAllProducts();

  return <WishlistPageClient allProducts={allProducts} />;
}
