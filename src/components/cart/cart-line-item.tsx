"use client";

import Image from "next/image";

import { QuantityStepper } from "@/components/common/quantity-stepper";
import { formatPrice } from "@/lib/format";
import type { CartItem } from "@/types";

interface CartLineItemProps {
  item: CartItem;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export function CartLineItem({ item, onQuantityChange, onRemove }: CartLineItemProps) {
  return (
    <div className="border-outline-variant/50 flex gap-5 border-b py-6 last:border-none">
      <div className="bg-surface-container relative h-24 w-20 shrink-0 overflow-hidden rounded sm:h-28 sm:w-24">
        <Image src={item.imageUrl} alt={item.name} fill sizes="96px" className="object-cover" />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-on-surface text-lg">{item.name}</p>
            <p className="text-on-surface-variant mt-1 text-xs tracking-wide uppercase">
              {item.metalLabel}
              {item.size ? ` / Size ${item.size}` : ""}
            </p>
          </div>
          <span className="text-on-surface text-sm whitespace-nowrap">
            {formatPrice(item.price)}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <QuantityStepper
            quantity={item.quantity}
            onChange={(quantity) => onQuantityChange(item.id, quantity)}
          />
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="text-on-surface-variant hover:text-primary text-xs underline-offset-2 hover:underline"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
