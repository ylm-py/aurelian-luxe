"use client";

import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { EmptyState } from "@/components/common/empty-state";
import { QuantityStepper } from "@/components/common/quantity-stepper";
import { ROUTES } from "@/constants/routes";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/format";
import { ShoppingBag } from "lucide-react";

interface CartDrawerProps {
  trigger: React.ReactNode;
}

/** Slide-out cart preview, opened from the header bag icon. Full cart
 * management (promo codes, gift messages) lives on the dedicated /cart
 * page; this is a fast preview + checkout shortcut. */
export function CartDrawer({ trigger }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, summary } = useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Shopping Bag</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Your bag is empty"
            description="Pieces you add to your bag will appear here."
          />
        ) : (
          <div className="flex flex-1 flex-col gap-6 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="bg-surface-container relative h-20 w-16 shrink-0 overflow-hidden rounded">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <p className="text-on-surface text-sm">{item.name}</p>
                  <p className="text-on-surface-variant text-xs">
                    {item.metalLabel}
                    {item.size ? ` / Size ${item.size}` : ""}
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <QuantityStepper
                      quantity={item.quantity}
                      onChange={(quantity) => updateQuantity(item.id, quantity)}
                    />
                    <span className="text-on-surface text-sm">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-on-surface-variant hover:text-primary mt-1 self-start text-xs underline-offset-2 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <div className="border-outline-variant/60 flex flex-col gap-4 border-t pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-on-surface-variant">Subtotal</span>
              <span className="font-display text-on-surface text-lg">
                {formatPrice(summary.subtotal)}
              </span>
            </div>
            <SheetClose asChild>
              <Button asChild size="lg" className="w-full">
                <Link href={ROUTES.cart}>View Bag</Link>
              </Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
