"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormField } from "@/components/forms/form-field";
import type { ShippingAddress } from "@/types";

const US_STATES = ["California", "New York", "Texas", "Florida", "Illinois"];

interface ShippingFormProps {
  value: ShippingAddress;
  onChange: (value: ShippingAddress) => void;
}

export function ShippingForm({ value, onChange }: ShippingFormProps) {
  function set<K extends keyof ShippingAddress>(key: K, fieldValue: ShippingAddress[K]) {
    onChange({ ...value, [key]: fieldValue });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-on-surface text-2xl">Shipping Information</h2>
        <a
          href="/account"
          className="text-on-surface-variant hover:text-primary text-xs underline-offset-2 hover:underline"
        >
          Log In
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id="first-name"
          label="First Name"
          placeholder="Enter first name"
          value={value.firstName}
          onChange={(event) => set("firstName", event.target.value)}
          autoComplete="given-name"
        />
        <FormField
          id="last-name"
          label="Last Name"
          placeholder="Enter last name"
          value={value.lastName}
          onChange={(event) => set("lastName", event.target.value)}
          autoComplete="family-name"
        />
      </div>

      <FormField
        id="address"
        label="Address"
        placeholder="Street address, P.O. box, company name"
        value={value.address}
        onChange={(event) => set("address", event.target.value)}
        autoComplete="street-address"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <FormField
          id="city"
          label="City"
          value={value.city}
          onChange={(event) => set("city", event.target.value)}
          autoComplete="address-level2"
        />
        <div className="flex flex-col gap-2">
          <Label htmlFor="state">State / Province</Label>
          <Select value={value.state} onValueChange={(next) => set("state", next)}>
            <SelectTrigger id="state" aria-label="State / Province">
              <SelectValue placeholder="Select State" />
            </SelectTrigger>
            <SelectContent>
              {US_STATES.map((state) => (
                <SelectItem key={state} value={state}>
                  {state}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <FormField
          id="zip-code"
          label="Zip Code"
          value={value.zipCode}
          onChange={(event) => set("zipCode", event.target.value)}
          autoComplete="postal-code"
        />
      </div>

      <label className="text-on-surface-variant flex items-center gap-2 text-sm">
        <Checkbox
          checked={value.billingSameAsShipping}
          onCheckedChange={(checked) => set("billingSameAsShipping", Boolean(checked))}
        />
        Billing address is same as shipping
      </label>
    </div>
  );
}
