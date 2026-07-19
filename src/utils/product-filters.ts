import type { MetalType, Product, StoneType } from "@/types";

export interface CatalogFilterState {
  metals: MetalType[];
  stones: StoneType[];
  priceMin: number;
  priceMax: number;
}

export const DEFAULT_FILTER_STATE: CatalogFilterState = {
  metals: [],
  stones: [],
  priceMin: 0,
  priceMax: 50000,
};

/** Pure filtering function kept outside of components so it can be unit
 * tested in isolation and reused by both client-side and (future)
 * server-side filtering. */
export function filterProducts(products: Product[], filters: CatalogFilterState): Product[] {
  return products.filter((product) => {
    const matchesMetal =
      filters.metals.length === 0 ||
      product.metalOptions.some((option) => filters.metals.includes(option.id));

    const matchesStone = filters.stones.length === 0 || filters.stones.includes(product.stone);

    const matchesPrice = product.price >= filters.priceMin && product.price <= filters.priceMax;

    return matchesMetal && matchesStone && matchesPrice;
  });
}
