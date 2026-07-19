import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumb } from "@/components/common/breadcrumb";
import { EditorialSplitSection } from "@/components/common/editorial-split-section";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductInfo } from "@/components/product/product-info";
import { RelatedProducts } from "@/components/product/related-products";
import { ReviewList } from "@/components/product/review-list";
import { PRODUCTS } from "@/data/products";
import { getProductBySlug, getRelatedProducts } from "@/services/product-service";
import { getAverageRating, getReviewsForProduct } from "@/services/review-service";

const ATELIER_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC1YQv0ixMN1qMARv-g6rrhVeMVyIxRFvzcVhslRwiWsD_rx1iZpKIELNgQnvtmqCdxqaYGHmQiUmRftHnNtegHWo7mOVn3lf7sKXYYUMUMQrcW3Z1giYbzsLoe_QAEuh3GYpIS9XGhdY-T13XyV0J5Snb57zDcnxuUExJgGTzTOJRJl-Wq4qMCfC8oSnd7vv3OARNOxfHdMdBSs69dWQPXqcQrvP2v9ljhc09dZWAn6H48MlIhwSh3DHc2P24Eqhw5A6tzOsefeFQ";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const [relatedProducts, reviews] = await Promise.all([
    getRelatedProducts(product.id, 3),
    getReviewsForProduct(product.id),
  ]);

  const averageRating = reviews.length > 0 ? getAverageRating(reviews) : product.rating;

  return (
    <>
      <div className="container-luxe pt-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: product.collection, href: "/shop" },
            { label: product.name, href: `/product/${product.slug}` },
          ]}
        />
      </div>

      <div className="container-luxe grid grid-cols-1 gap-12 py-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} productName={product.name} />
        <ProductInfo product={product} />
      </div>

      <EditorialSplitSection
        imageUrl={ATELIER_IMAGE_URL}
        imageAlt="A master jeweler hand-finishing a ring under a workbench lamp"
        eyebrow="The Aurelian Atelier"
        title="The Art of Creation"
        showPlayIcon
        paragraphs={[
          "Every ring we create is more than jewelry; it's a legacy of patience. We spend weeks perfecting the seat for a single stone, ensuring it's not just secure, but celebrated.",
          "Our master jewelers combine centuries-old techniques with modern precision. From the initial hand-sketch to the final high-polish finish, each piece passes through seven different artisans, each a specialist in their craft.",
        ]}
        cta={{ label: "Discover Our Heritage", href: "/shop" }}
      />

      <ReviewList reviews={reviews} rating={averageRating} reviewCount={product.reviewCount} />

      <RelatedProducts title="Complete the Look" products={relatedProducts} />
    </>
  );
}
