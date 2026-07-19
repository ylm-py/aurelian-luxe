import { ShieldCheck } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/format";
import type { CartSummary } from "@/types";

interface OrderSummaryCardProps {
  summary: CartSummary;
  /** Rendered above the price breakdown, used by checkout to list line items. */
  children?: React.ReactNode;
  /** Rendered below the total, typically a call-to-action button. */
  footer?: React.ReactNode;
  showGuarantee?: boolean;
}

/** Shared price-breakdown card used on both the /cart and /checkout pages
 * (checkout also renders the mini order line items above it via
 * `children`). */
export function OrderSummaryCard({
  summary,
  children,
  footer,
  showGuarantee = true,
}: OrderSummaryCardProps) {
  return (
    <div className="bg-surface-container-high flex flex-col gap-6 rounded p-6">
      <h2 className="font-display text-on-surface text-xl">Summary</h2>

      {children}

      <div className="flex flex-col gap-3 text-sm">
        <div className="flex justify-between">
          <span className="text-on-surface-variant">Subtotal</span>
          <span className="text-on-surface">{formatPrice(summary.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">Shipping Estimate</span>
          <span className="text-primary">
            {summary.shipping === 0 ? "Complimentary" : formatPrice(summary.shipping)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-on-surface-variant">Estimated Tax</span>
          <span className="text-on-surface">{formatPrice(summary.tax)}</span>
        </div>
      </div>

      <Separator />

      <div className="flex items-baseline justify-between">
        <span className="font-display text-on-surface text-lg">Total</span>
        <span className="font-display text-on-surface text-2xl">{formatPrice(summary.total)}</span>
      </div>

      {footer}

      {showGuarantee && (
        <div className="bg-surface-container-lowest flex gap-3 rounded p-4">
          <ShieldCheck className="text-primary h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="text-on-surface-variant text-xs">
            <span className="text-on-surface font-semibold">Aurelian Guarantee.</span> Every piece
            is certified and handcrafted with ethical materials and a lifetime warranty.
          </p>
        </div>
      )}
    </div>
  );
}
