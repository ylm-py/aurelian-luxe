"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CartLineItem } from "@/components/cart/cart-line-item";
import { GiftMessageField } from "@/components/cart/gift-message-field";
import { OrderSummaryCard } from "@/components/cart/order-summary-card";
import { PromoCodeForm } from "@/components/cart/promo-code-form";
import { EmptyState } from "@/components/common/empty-state";
import { RelatedProducts } from "@/components/product/related-products";
import { ROUTES } from "@/constants/routes";
import { useCart } from "@/hooks/use-cart";
import type { Product } from "@/types";

export function CartPageClient({ recommendedProducts }: { recommendedProducts: Product[] }) {
  const { items, removeItem, updateQuantity, summary } = useCart();

  return (
    <div className="container-luxe section-stack">
      <div className="mb-10">
        <h1 className="font-display text-on-surface text-3xl md:text-4xl">Shopping Bag</h1>
        <p className="text-on-surface-variant mt-2 text-sm">
          A curation of your selected masterworks.
        </p>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="Your bag is empty"
          description="Explore the collection to find your next piece."
          actionLabel="Shop the Collection"
          actionHref={ROUTES.shop}
        />
      ) : (
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="flex flex-col">
              {items.map((item) => (
                <CartLineItem
                  key={item.id}
                  item={item}
                  onQuantityChange={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </div>

            <div className="border-outline-variant/50 mt-8 flex flex-col gap-6 border-t pt-6">
              <GiftMessageField />
              <PromoCodeForm />
            </div>
          </div>

          <div>
            <OrderSummaryCard
              summary={summary}
              footer={
                <Button asChild size="lg" className="w-full">
                  <Link href={ROUTES.checkout}>Proceed to Checkout</Link>
                </Button>
              }
            />
            <p className="text-on-surface-variant mt-3 text-center text-xs">
              Insured shipping and discreet packaging
            </p>
          </div>
        </div>
      )}

      <RelatedProducts title="Recommended For You" products={recommendedProducts} />
    </div>
  );
}
