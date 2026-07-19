"use client";

import * as React from "react";

import type { Product } from "@/types";

interface WishlistContextValue {
  productIds: string[];
  toggle: (productId: string) => void;
  isSaved: (productId: string) => boolean;
  remove: (productId: string) => void;
}

const WishlistContext = React.createContext<WishlistContextValue | undefined>(undefined);

const STORAGE_KEY = "aurelian:wishlist";

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [productIds, setProductIds] = React.useState<string[]>([]);
  const [isHydrated, setIsHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from an external system (localStorage) on mount, not derivable during render.
      if (raw) setProductIds(JSON.parse(raw));
    } catch {
      // Ignore corrupt or unavailable storage.
    } finally {
      setIsHydrated(true);
    }
  }, []);

  React.useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(productIds));
  }, [productIds, isHydrated]);

  const toggle = React.useCallback((productId: string) => {
    setProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const remove = React.useCallback((productId: string) => {
    setProductIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const isSaved = React.useCallback(
    (productId: string) => productIds.includes(productId),
    [productIds]
  );

  const value = React.useMemo(
    () => ({ productIds, toggle, isSaved, remove }),
    [productIds, toggle, isSaved, remove]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlistContext() {
  const context = React.useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlistContext must be used within a WishlistProvider");
  }
  return context;
}

export type { Product };
