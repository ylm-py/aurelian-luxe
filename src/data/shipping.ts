import type { ShippingMethod } from "@/types";

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: "standard",
    name: "Standard Complimentary",
    description: "3-5 Business Days",
    price: 0,
  },
  {
    id: "express",
    name: "Express Courier",
    description: "Next Business Day",
    price: 35,
  },
];
