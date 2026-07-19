"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** Standalone promo code form so its (currently mocked) validation logic
 * doesn't leak into the cart/checkout page components. */
export function PromoCodeForm() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  function handleApply() {
    if (!code.trim()) return;
    setMessage("This code is not recognized. Please contact us for assistance.");
  }

  return (
    <div>
      <div className="flex gap-3">
        <Input
          aria-label="Promo code"
          placeholder="Promo Code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
        />
        <Button variant="secondary" onClick={handleApply} type="button">
          Apply
        </Button>
      </div>
      {message && <p className="text-on-surface-variant mt-2 text-xs">{message}</p>}
    </div>
  );
}
