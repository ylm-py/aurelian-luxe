import type { MetalType } from "./product";

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  imageUrl: string;
  price: number;
  quantity: number;
  metal: MetalType;
  metalLabel: string;
  size?: string;
}

export interface CartSummary {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}
