"use client";

import * as React from "react";

import type { CartItem, MetalType } from "@/types";

interface CartContextValue {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "id" | "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = React.createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = "aurelian:cart";

function buildLineItemId(productId: string, metal: MetalType, size?: string) {
  return [productId, metal, size ?? "default"].join(":");
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = React.useState(false);

  // Hydrate from localStorage on mount only. This must stay an effect (not
  // computed during render) so the server-rendered and first client render
  // both start from an empty cart, avoiding a hydration mismatch; the
  // "real" cart is applied a tick later once we know we're on the client.
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from an external system (localStorage) on mount, not derivable during render.
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // Corrupt or unavailable storage should never break the app.
    } finally {
      setIsHydrated(true);
    }
  }, []);

  React.useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, isHydrated]);

  const addItem = React.useCallback<CartContextValue["addItem"]>((newItem) => {
    setItems((prev) => {
      const id = buildLineItemId(newItem.productId, newItem.metal, newItem.size);
      const existing = prev.find((item) => item.id === id);
      const quantityToAdd = newItem.quantity ?? 1;

      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + quantityToAdd } : item
        );
      }

      return [...prev, { ...newItem, id, quantity: quantityToAdd }];
    });
  }, []);

  const removeItem = React.useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = React.useCallback((id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item))
    );
  }, []);

  const clearCart = React.useCallback(() => setItems([]), []);

  const value = React.useMemo(
    () => ({ items, addItem, removeItem, updateQuantity, clearCart }),
    [items, addItem, removeItem, updateQuantity, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error("useCartContext must be used within a CartProvider");
  }
  return context;
}
