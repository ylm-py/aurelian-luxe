import type { Product } from "@/types";
import { ProductCard } from "@/components/product/product-card";
import { EmptyState } from "@/components/common/empty-state";

interface ProductGridProps {
  products: Product[];
  emptyTitle?: string;
  emptyDescription?: string;
}

/** Responsive product grid: 1 column on mobile, up to 3 on desktop, with a
 * built-in empty state so every listing page handles "no results"
 * consistently. */
export function ProductGrid({
  products,
  emptyTitle = "No pieces match your filters",
  emptyDescription = "Try adjusting or clearing your filters to see more of the collection.",
}: ProductGridProps) {
  if (products.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
