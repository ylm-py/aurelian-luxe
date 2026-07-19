"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

/** Thumbnail rail + large image viewer for the product detail page. Keeps
 * its own "active image" state since it's purely presentational. */
export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      <div
        className="flex gap-3 overflow-x-auto md:flex-col md:overflow-visible"
        role="tablist"
        aria-label={`${productName} images`}
      >
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Show image ${index + 1} of ${images.length}`}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "relative h-20 w-16 shrink-0 overflow-hidden rounded border-2 transition-colors md:h-24 md:w-20",
              index === activeIndex ? "border-primary" : "border-transparent"
            )}
          >
            <Image src={image.url} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>

      <div className="bg-surface-container relative aspect-[4/5] w-full overflow-hidden rounded">
        <Image
          key={activeImage.id}
          src={activeImage.url}
          alt={activeImage.alt}
          fill
          priority
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
