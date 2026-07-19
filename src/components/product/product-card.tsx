import Image from "next/image";
import Link from "next/link";

import { WishlistButton } from "@/components/product/wishlist-button";
import { ROUTES } from "@/constants/routes";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  /** Optional call to action rendered in place of the default hover
   * behavior, e.g. "Move to Cart" on the wishlist page. */
  footerAction?: React.ReactNode;
}

/** The single canonical product tile, reused across the homepage,
 * category grid, wishlist, and "related products" rails so the visual
 * language never drifts between pages. */
export function ProductCard({ product, footerAction }: ProductCardProps) {
  const coverImage = product.images[0];

  return (
    <div className="group flex flex-col gap-4">
      <div className="bg-surface-container relative aspect-[3/4] overflow-hidden rounded">
        <Link href={ROUTES.product(product.slug)} className="block h-full w-full">
          <Image
            src={coverImage.url}
            alt={coverImage.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <WishlistButton productId={product.id} className="absolute top-3 right-3" />
      </div>

      <div className="flex flex-col items-center gap-1 text-center">
        <p className="label-tracking text-on-surface-variant text-xs">{product.collection}</p>
        <Link
          href={ROUTES.product(product.slug)}
          className="font-display text-on-surface hover:text-primary text-lg transition-colors"
        >
          {product.name}
        </Link>
        <p className="text-on-surface-variant text-sm">{formatPrice(product.price)}</p>
        {footerAction}
      </div>
    </div>
  );
}
