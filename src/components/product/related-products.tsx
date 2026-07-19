import { ProductCard } from "@/components/product/product-card";
import { SectionTitle } from "@/components/common/section-title";
import type { Product } from "@/types";

interface RelatedProductsProps {
  title: string;
  products: Product[];
}

/** Horizontal-feeling grid used for "Complete the Look" and "Recommended
 * For You" rails on the product and cart pages. */
export function RelatedProducts({ title, products }: RelatedProductsProps) {
  if (products.length === 0) return null;

  return (
    <section className="section-stack">
      <div className="container-luxe">
        <SectionTitle title={title} className="mb-12" />
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
