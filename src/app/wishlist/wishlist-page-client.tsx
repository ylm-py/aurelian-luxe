"use client";

import { Share2 } from "lucide-react";

import { Breadcrumb } from "@/components/common/breadcrumb";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";
import { ROUTES } from "@/constants/routes";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import { Heart } from "lucide-react";
import type { Product } from "@/types";

export function WishlistPageClient({ allProducts }: { allProducts: Product[] }) {
  const { productIds, remove } = useWishlist();
  const { addItem } = useCart();

  const savedProducts = allProducts.filter((product) => productIds.includes(product.id));

  function handleMoveToCart(product: Product) {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      imageUrl: product.images[0].url,
      price: product.price,
      metal: product.metalOptions[0].id,
      metalLabel: product.metalOptions[0].label,
    });
    remove(product.id);
  }

  return (
    <div className="container-luxe section-stack">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Wishlist", href: ROUTES.wishlist },
        ]}
      />

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-on-surface text-3xl md:text-4xl">My Saved Pieces</h1>
          <p className="text-on-surface-variant mt-2 max-w-xl text-sm">
            Keep track of your most-loved treasures. Ready to make them yours? Move them to your
            cart with a single click.
          </p>
        </div>
        {savedProducts.length > 0 && (
          <Button variant="secondary">
            <Share2 className="h-4 w-4" /> Share Wishlist
          </Button>
        )}
      </div>

      <div className="mt-12">
        {savedProducts.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="Your wishlist is empty"
            description="Save the pieces you love and they'll appear here."
            actionLabel="Discover the Collection"
            actionHref={ROUTES.shop}
          />
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                footerAction={
                  <Button
                    size="sm"
                    className="mt-3 w-full"
                    onClick={() => handleMoveToCart(product)}
                  >
                    Move to Cart
                  </Button>
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
