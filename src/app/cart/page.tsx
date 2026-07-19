import type { Metadata } from "next";

import { CartPageClient } from "./cart-page-client";
import { getRecommendedProducts } from "@/services/product-service";

export const metadata: Metadata = {
  title: "Shopping Bag",
};

export default async function CartPage() {
  const recommendedProducts = await getRecommendedProducts([], 4);

  return <CartPageClient recommendedProducts={recommendedProducts} />;
}
