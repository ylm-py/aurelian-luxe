"use client";

import Image from "next/image";
import { useState } from "react";
import { HeadsetIcon, Lock, ShieldCheck, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CheckoutSteps } from "@/components/checkout/checkout-steps";
import { OrderSummaryCard } from "@/components/cart/order-summary-card";
import { PaymentForm } from "@/components/checkout/payment-form";
import { ShippingForm } from "@/components/checkout/shipping-form";
import { ShippingMethodOptions } from "@/components/checkout/shipping-method-options";
import { PromoCodeForm } from "@/components/cart/promo-code-form";
import { EmptyState } from "@/components/common/empty-state";
import { ROUTES } from "@/constants/routes";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/format";
import { SHIPPING_METHODS } from "@/data/shipping";
import type { ShippingAddress, ShippingMethodId } from "@/types";

const INITIAL_ADDRESS: ShippingAddress = {
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
  billingSameAsShipping: true,
};

export function CheckoutPageClient() {
  const { items, summary, clearCart } = useCart();
  const [address, setAddress] = useState<ShippingAddress>(INITIAL_ADDRESS);
  const [shippingMethodId, setShippingMethodId] = useState<ShippingMethodId>("standard");
  const [orderComplete, setOrderComplete] = useState(false);

  const shippingMethod = SHIPPING_METHODS.find((method) => method.id === shippingMethodId)!;
  const summaryWithShipping = {
    ...summary,
    shipping: shippingMethod.price,
    total: summary.total + shippingMethod.price,
  };

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOrderComplete(true);
    clearCart();
  }

  if (orderComplete) {
    return (
      <div className="container-luxe section-stack">
        <EmptyState
          icon={ShieldCheck}
          title="Thank you for your order"
          description="A confirmation has been sent to your email. Your Aurelian piece will be prepared with the utmost care."
          actionLabel="Continue Shopping"
          actionHref={ROUTES.shop}
        />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-luxe section-stack">
        <EmptyState
          icon={Truck}
          title="Your bag is empty"
          description="Add a piece to your bag before checking out."
          actionLabel="Shop the Collection"
          actionHref={ROUTES.shop}
        />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="container-luxe section-stack">
      <div className="mb-10 flex justify-center">
        <CheckoutSteps currentStep="shipping" />
      </div>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_400px]">
        <div className="flex flex-col gap-12">
          <ShippingForm value={address} onChange={setAddress} />
          <ShippingMethodOptions value={shippingMethodId} onChange={setShippingMethodId} />
          <PaymentForm />

          <Button
            type="submit"
            size="lg"
            variant="secondary"
            className="border-inverse-surface bg-inverse-surface text-inverse-on-surface hover:bg-primary hover:border-primary w-full"
          >
            Complete Purchase →
          </Button>
          <p className="text-on-surface-variant -mt-8 text-center text-xs">
            By clicking &ldquo;Complete Purchase&rdquo;, you agree to our Terms of Sale and Privacy
            Policy.
          </p>

          <div className="border-outline-variant/50 text-on-surface-variant flex flex-wrap items-center justify-center gap-8 border-t pt-8 text-xs">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" /> Secure Checkout
            </span>
            <span className="flex items-center gap-2">
              <Truck className="h-4 w-4" /> Insured Delivery
            </span>
            <span className="flex items-center gap-2">
              <Lock className="h-4 w-4" /> SSL Encrypted
            </span>
          </div>
        </div>

        <div>
          <OrderSummaryCard
            summary={summaryWithShipping}
            showGuarantee={false}
            footer={
              <div className="bg-surface-container-lowest flex gap-3 rounded p-4">
                <HeadsetIcon className="text-primary h-5 w-5 shrink-0" aria-hidden="true" />
                <p className="text-on-surface-variant text-xs">
                  <span className="text-on-surface font-semibold">Personal Concierge.</span> Our
                  experts are available to assist with your acquisition.
                </p>
              </div>
            }
          >
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="bg-surface-container relative h-14 w-12 shrink-0 overflow-hidden rounded">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <p className="text-on-surface text-sm">{item.name}</p>
                    <p className="text-on-surface-variant text-xs">
                      {item.metalLabel}
                      {item.size ? ` / ${item.size}` : ""}
                    </p>
                    <p className="text-on-surface-variant text-xs">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-on-surface text-sm">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
              <PromoCodeForm />
            </div>
          </OrderSummaryCard>
        </div>
      </div>
    </form>
  );
}
