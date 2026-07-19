import Image from "next/image";
import Link from "next/link";

import type { Category } from "@/types";

interface CategoryEssentialsSectionProps {
  categories: Category[];
}

export function CategoryEssentialsSection({ categories }: CategoryEssentialsSectionProps) {
  return (
    <section className="section-stack bg-surface-container-low">
      <div className="container-luxe">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="label-tracking text-on-surface-variant text-xs">Shop by</p>
            <h2 className="font-display text-on-surface text-2xl">Category Essentials</h2>
          </div>
          <Link
            href="/shop"
            className="text-on-surface-variant hover:text-primary text-xs tracking-wide uppercase"
          >
            View All Categories
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/shop?category=${category.slug}`}
              className="group flex flex-col items-center gap-3 text-center"
            >
              <div className="bg-surface-container relative aspect-square w-full overflow-hidden rounded">
                <Image
                  src={category.imageUrl}
                  alt={category.name}
                  fill
                  sizes="(min-width: 768px) 22vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="text-on-surface text-sm">{category.name}</p>
                <p className="text-on-surface-variant text-xs">{category.itemCountLabel}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
