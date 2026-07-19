import Image from "next/image";

import { SectionTitle } from "@/components/common/section-title";

interface InstagramGalleryProps {
  images: string[];
}

export function InstagramGallery({ images }: InstagramGalleryProps) {
  return (
    <section className="section-stack">
      <div className="container-luxe flex flex-col gap-10">
        <SectionTitle eyebrow="Captured By You" title="Share your #AurelianMoment" />
        <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
          {images.map((image, index) => (
            <div key={image} className="relative aspect-square overflow-hidden rounded">
              <Image
                src={image}
                alt={`Customer photo ${index + 1} wearing Aurelian jewelry`}
                fill
                sizes="(min-width: 768px) 16vw, 33vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
