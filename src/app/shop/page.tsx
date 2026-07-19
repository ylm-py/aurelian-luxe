import { Suspense } from "react";
import type { Metadata } from "next";

import { ShopPageClient } from "./shop-page-client";
import { ProductGridSkeleton } from "@/components/product/product-card-skeleton";
import { getAllProducts } from "@/services/product-service";

export const metadata: Metadata = {
  title: "Shop High Jewelry",
  description: "Browse Aurelian's full collection of rings, necklaces, earrings, and bracelets.",
};

export default async function ShopPage() {
  const products = await getAllProducts();

  return (
    <Suspense
      fallback={
        <div className="container-luxe section-stack">
          <ProductGridSkeleton />
        </div>
      }
    >
      <ShopPageClient initialProducts={products} />
    </Suspense>
  );
}
