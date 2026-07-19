export type ShippingMethodId = "standard" | "express";

export interface ShippingMethod {
  id: ShippingMethodId;
  name: string;
  description: string;
  price: number;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  billingSameAsShipping: boolean;
}

export type CheckoutStep = "shipping" | "delivery" | "payment";
