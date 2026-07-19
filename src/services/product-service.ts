import { PRODUCTS } from "@/data/products";
import type { Product, ProductCategory, SortOption } from "@/types";

/**
 * Product data access layer.
 *
 * Every function here is `async` even though it currently reads from an
 * in-memory array. This is intentional: it lets the rest of the app treat
 * the catalog as if it were already backed by a real API (Directus,
 * Supabase, a custom REST/GraphQL service, etc). When that integration
 * happens, only the function bodies in this file need to change.
 */

export interface ProductQueryOptions {
  category?: ProductCategory | "all";
  sort?: SortOption;
}

export async function getAllProducts(options: ProductQueryOptions = {}): Promise<Product[]> {
  const { category = "all", sort = "recommended" } = options;

  let results = [...PRODUCTS];

  if (category !== "all") {
    results = results.filter((product) => product.category === category);
  }

  results = sortProducts(results, sort);

  return results;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return PRODUCTS.find((product) => product.slug === slug);
}

export async function getFeaturedProducts(limit = 3): Promise<Product[]> {
  return PRODUCTS.filter((product) => product.isFeatured).slice(0, limit);
}

export async function getRelatedProducts(productId: string, limit = 4): Promise<Product[]> {
  const current = PRODUCTS.find((product) => product.id === productId);
  if (!current) return PRODUCTS.slice(0, limit);

  return PRODUCTS.filter(
    (product) => product.id !== productId && product.category === current.category
  ).slice(0, limit);
}

export async function getRecommendedProducts(
  excludeIds: string[] = [],
  limit = 4
): Promise<Product[]> {
  return PRODUCTS.filter((product) => !excludeIds.includes(product.id)).slice(0, limit);
}

function sortProducts(products: Product[], sort: SortOption): Product[] {
  switch (sort) {
    case "price-asc":
      return [...products].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...products].sort((a, b) => b.price - a.price);
    case "newest":
      return [...products].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    case "recommended":
    default:
      return [...products].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  }
}
