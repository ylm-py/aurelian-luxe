"use client";

import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
  label?: string;
}

/** Shared +/- quantity control used in the cart and (in the future) any
 * other place a line-item quantity needs adjusting. */
export function QuantityStepper({
  quantity,
  onChange,
  min = 1,
  max = 99,
  label = "Quantity",
}: QuantityStepperProps) {
  return (
    <div
      className="border-outline-variant inline-flex items-center rounded border"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        className="text-on-surface-variant hover:text-primary flex h-9 w-9 items-center justify-center transition-colors disabled:opacity-40"
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="text-on-surface w-8 text-center text-sm" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        className="text-on-surface-variant hover:text-primary flex h-9 w-9 items-center justify-center transition-colors disabled:opacity-40"
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
