"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import type { Testimonial } from "@/data/testimonials";

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

/** Lightweight, dependency-free quote carousel, a simple index-based
 * fade between testimonials with dot navigation, matching the homepage
 * "quote block" design. */
export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex];

  return (
    <section className="section-stack bg-surface-container-high">
      <div className="container-luxe flex flex-col items-center gap-6 text-center">
        <span className="font-display text-primary text-5xl" aria-hidden="true">
          &rdquo;
        </span>
        <blockquote className="max-w-2xl">
          <p className="font-display text-on-surface text-xl italic md:text-2xl">
            &ldquo;{active.quote}&rdquo;
          </p>
          <footer className="text-on-surface-variant mt-4 text-sm">— {active.author}</footer>
        </blockquote>
        <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show testimonial ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors",
                index === activeIndex ? "bg-primary" : "bg-outline-variant"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
