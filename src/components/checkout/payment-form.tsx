"use client";

import { CreditCard } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FormField } from "@/components/forms/form-field";

/** Card + wallet payment UI. Deliberately presentational only (no real
 * tokenization), swap in Stripe Elements or similar when a payment
 * provider is connected. */
export function PaymentForm() {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="font-display text-on-surface text-2xl">Payment</h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Button variant="secondary" size="lg" type="button" className="tracking-normal normal-case">
          Apple Pay
        </Button>
        <Button variant="secondary" size="lg" type="button" className="tracking-normal normal-case">
          Affirm
        </Button>
      </div>

      <div className="text-on-surface-variant flex items-center gap-3 text-xs" role="separator">
        <span className="bg-outline-variant h-px flex-1" />
        OR CREDIT CARD
        <span className="bg-outline-variant h-px flex-1" />
      </div>

      <div className="relative">
        <FormField
          id="card-number"
          label="Card Number"
          placeholder="0000 0000 0000 0000"
          autoComplete="cc-number"
        />
        <CreditCard className="text-on-surface-variant pointer-events-none absolute top-[38px] right-4 h-4 w-4" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField id="expiry" label="Expiry Date" placeholder="MM / YY" autoComplete="cc-exp" />
        <FormField id="cvv" label="CVV" placeholder="123" autoComplete="cc-csc" />
      </div>
    </div>
  );
}
