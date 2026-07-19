import Image from "next/image";
import Link from "next/link";

import { SectionTitle } from "@/components/common/section-title";
import type { Collection } from "@/types";

interface CuratedCollectionsSectionProps {
  collections: Collection[];
}

export function CuratedCollectionsSection({ collections }: CuratedCollectionsSectionProps) {
  const [primary, ...rest] = collections;

  return (
    <section className="section-stack">
      <div className="container-luxe flex flex-col gap-10">
        <SectionTitle title="Curated Collections" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {primary && (
            <CollectionTile
              collection={primary}
              className="aspect-[4/5] md:row-span-2 md:aspect-auto"
            />
          )}
          <div className="grid grid-cols-2 gap-4">
            {rest.map((collection) => (
              <CollectionTile
                key={collection.id}
                collection={collection}
                className="aspect-square"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CollectionTile({ collection, className }: { collection: Collection; className?: string }) {
  return (
    <Link
      href={`/shop?collection=${collection.slug}`}
      className={`group relative block overflow-hidden rounded ${className}`}
    >
      <Image
        src={collection.imageUrl}
        alt={collection.title}
        fill
        sizes="(min-width: 768px) 45vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        className="from-inverse-surface/60 absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
        aria-hidden="true"
      />
      <div className="text-inverse-on-surface absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6">
        <h3 className="font-display text-xl">{collection.title}</h3>
        <p className="text-sm opacity-90">{collection.description}</p>
        <span className="border-inverse-on-surface/70 mt-2 w-fit border-b text-xs tracking-wide uppercase">
          {collection.ctaLabel}
        </span>
      </div>
    </Link>
  );
}
