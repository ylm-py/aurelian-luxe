"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { MetalSelector } from "@/components/product/metal-selector";
import { ProductDetailsAccordion } from "@/components/product/product-details-accordion";
import { ProductOptionSelect } from "@/components/product/product-option-select";
import { StarRating } from "@/components/common/star-rating";
import { WishlistButton } from "@/components/product/wishlist-button";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";

interface ProductInfoProps {
  product: Product;
}

/** The full "buy box": price, metal/carat/size selectors, add-to-bag, and
 * the details accordion. Isolated from ProductGallery so each half of the
 * product page can evolve independently. */
export function ProductInfo({ product }: ProductInfoProps) {
  const { addItem } = useCart();
  const [selectedMetal, setSelectedMetal] = useState(product.metalOptions[0]);
  const [selectedCarat, setSelectedCarat] = useState(product.caratOptions?.[0]?.value ?? "");
  const [selectedQuality, setSelectedQuality] = useState(
    product.diamondQualityOptions?.[0]?.value ?? ""
  );
  const [selectedSize, setSelectedSize] = useState(product.sizeOptions?.[0]?.value ?? "");
  const [justAdded, setJustAdded] = useState(false);

  const isSizeRequired = Boolean(product.sizeOptions?.length);
  const canAddToBag = !isSizeRequired || Boolean(selectedSize);

  const monthlyEstimate = useMemo(() => Math.round(product.price / 24), [product.price]);

  function handleAddToBag() {
    if (!canAddToBag) return;

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      imageUrl: product.images[0].url,
      price: product.price,
      metal: selectedMetal.id,
      metalLabel: selectedMetal.label,
      size: selectedSize || undefined,
    });

    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="label-tracking text-primary text-xs">{product.collection}</p>
        <h1 className="font-display text-on-surface mt-2 text-3xl md:text-4xl">{product.name}</h1>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="font-display text-on-surface text-2xl">{formatPrice(product.price)}</span>
        <span className="text-on-surface-variant text-sm">
          or {formatPrice(monthlyEstimate)}/mo with Affirm
        </span>
      </div>

      <p className="text-on-surface-variant text-sm leading-relaxed">{product.description}</p>

      <MetalSelector
        options={product.metalOptions}
        value={selectedMetal}
        onChange={setSelectedMetal}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {product.caratOptions && (
          <ProductOptionSelect
            id="carat-weight"
            label="Carat Weight"
            options={product.caratOptions}
            value={selectedCarat}
            onChange={setSelectedCarat}
          />
        )}
        {product.diamondQualityOptions && (
          <ProductOptionSelect
            id="diamond-quality"
            label="Diamond Quality"
            options={product.diamondQualityOptions}
            value={selectedQuality}
            onChange={setSelectedQuality}
          />
        )}
      </div>

      {product.sizeOptions && (
        <ProductOptionSelect
          id="size"
          label="Ring Size"
          options={product.sizeOptions}
          value={selectedSize}
          onChange={setSelectedSize}
          helperLink={{ label: "Find My Size", href: "#" }}
        />
      )}

      <div className="flex flex-col gap-3">
        <div className="flex gap-3">
          <Button size="lg" className="flex-1" onClick={handleAddToBag} disabled={!canAddToBag}>
            {justAdded ? "Added to Bag" : "Add to Bag"}
          </Button>
          <WishlistButton
            productId={product.id}
            className="border-outline-variant static h-14 w-14 border bg-transparent"
          />
        </div>
        <Button variant="secondary" size="lg" asChild>
          <Link href="#bespoke">Customize Your Ring</Link>
        </Button>
      </div>

      <StarRating rating={product.rating} reviewCount={product.reviewCount} />

      <ProductDetailsAccordion product={product} />
    </div>
  );
}
