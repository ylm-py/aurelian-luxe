"use client";

import { cn } from "@/lib/utils";
import type { MetalOption } from "@/types";

interface MetalSelectorProps {
  options: MetalOption[];
  value: MetalOption;
  onChange: (option: MetalOption) => void;
}

/** Circular swatch selector for choosing a product's metal finish. Shown
 * on the product detail page above the size/carat selects. */
export function MetalSelector({ options, value, onChange }: MetalSelectorProps) {
  return (
    <fieldset>
      <legend className="label-tracking text-on-surface-variant mb-2 text-xs">
        Select Metal — <span className="text-on-surface">{value.label}</span>
      </legend>
      <div className="flex items-center gap-3" role="radiogroup">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={option.id === value.id}
            aria-label={option.label}
            onClick={() => onChange(option)}
            className={cn(
              "h-8 w-8 rounded-full border-2 transition-shadow",
              option.id === value.id
                ? "border-primary shadow-[0_0_0_2px_var(--color-surface)]"
                : "border-transparent"
            )}
            style={{ backgroundColor: option.swatchHex }}
          />
        ))}
      </div>
    </fieldset>
  );
}
