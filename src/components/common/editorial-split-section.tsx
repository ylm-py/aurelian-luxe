import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

interface EditorialSplitSectionProps {
  imageUrl: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  cta?: { label: string; href: string };
  imagePosition?: "left" | "right";
  showPlayIcon?: boolean;
}

/** Reusable "image + editorial copy" split layout. Powers the homepage
 * craftsmanship story and the product-page "Art of Creation" section so
 * that visual rhythm never has to be re-invented per page. */
export function EditorialSplitSection({
  imageUrl,
  imageAlt,
  eyebrow,
  title,
  paragraphs,
  cta,
  imagePosition = "left",
  showPlayIcon = false,
}: EditorialSplitSectionProps) {
  return (
    <section className="section-stack">
      <div className="container-luxe grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded ${imagePosition === "right" ? "md:order-2" : ""}`}
        >
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover grayscale"
          />
          {showPlayIcon && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-surface-container-lowest/90 flex h-14 w-14 items-center justify-center rounded-full">
                <Play className="text-on-surface h-5 w-5 translate-x-0.5" fill="currentColor" />
              </span>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-4">
          <p className="label-tracking text-primary text-xs">{eyebrow}</p>
          <h2 className="font-display text-on-surface text-3xl">{title}</h2>
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-on-surface-variant text-sm leading-relaxed">
              {paragraph}
            </p>
          ))}
          {cta && (
            <Link
              href={cta.href}
              className="text-on-surface hover:text-primary mt-2 flex w-fit items-center gap-2 text-xs font-semibold tracking-wide uppercase underline-offset-4 hover:underline"
            >
              {cta.label} <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
