"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { formatPrice } from "@/lib/format";
import { SHIPPING_METHODS } from "@/data/shipping";
import type { ShippingMethodId } from "@/types";

interface ShippingMethodOptionsProps {
  value: ShippingMethodId;
  onChange: (value: ShippingMethodId) => void;
}

export function ShippingMethodOptions({ value, onChange }: ShippingMethodOptionsProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-display text-on-surface text-2xl">Shipping Method</h2>
      <RadioGroup value={value} onValueChange={(next) => onChange(next as ShippingMethodId)}>
        {SHIPPING_METHODS.map((method) => (
          <label
            key={method.id}
            className="border-outline-variant has-[[data-state=checked]]:border-primary flex cursor-pointer items-center justify-between rounded border p-4"
          >
            <div className="flex items-center gap-3">
              <RadioGroupItem value={method.id} id={`shipping-${method.id}`} />
              <div>
                <p className="text-on-surface text-sm">{method.name}</p>
                <p className="text-on-surface-variant text-xs">{method.description}</p>
              </div>
            </div>
            <span className="text-on-surface text-sm font-semibold">
              {method.price === 0 ? "FREE" : formatPrice(method.price)}
            </span>
          </label>
        ))}
      </RadioGroup>
    </div>
  );
}
