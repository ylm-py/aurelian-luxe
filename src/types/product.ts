/** Core domain types for catalog products. Kept framework-agnostic so they
 * can be reused by future API clients (Directus, Supabase, etc.). */

export type MetalType = "18k-yellow-gold" | "18k-rose-gold" | "white-gold" | "platinum";

export type StoneType = "diamond" | "emerald" | "sapphire" | "pearl" | "none";

export type ProductCategory = "rings" | "necklaces" | "earrings" | "bracelets";

export interface MetalOption {
  id: MetalType;
  label: string;
  /** Swatch color rendered in the metal selector. */
  swatchHex: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

export interface ProductVariantOption {
  /** e.g. "2.0 Carat" or ring size "6" */
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Small uppercase eyebrow shown above the product name, e.g. "The Bridal Collection". */
  collection: string;
  category: ProductCategory;
  price: number;
  compareAtPrice?: number;
  description: string;
  images: ProductImage[];
  metalOptions: MetalOption[];
  stone: StoneType;
  caratOptions?: ProductVariantOption[];
  diamondQualityOptions?: ProductVariantOption[];
  sizeOptions?: ProductVariantOption[];
  details: string[];
  shippingInfo: string;
  certificationInfo: string;
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  isNew?: boolean;
}

export interface ProductFilters {
  categories: ProductCategory[];
  metals: MetalType[];
  stones: StoneType[];
  priceMin: number;
  priceMax: number;
}

export type SortOption = "recommended" | "price-asc" | "price-desc" | "newest";
