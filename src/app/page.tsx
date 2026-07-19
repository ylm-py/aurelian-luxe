import { CategoryEssentialsSection } from "@/components/home/category-essentials-section";
import { EditorialSplitSection } from "@/components/common/editorial-split-section";
import { CuratedCollectionsSection } from "@/components/home/curated-collections-section";
import { HeroSection } from "@/components/home/hero-section";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { TestimonialCarousel } from "@/components/home/testimonial-carousel";
import { RelatedProducts } from "@/components/product/related-products";
import { CATEGORIES, CRAFTSMANSHIP_IMAGE, FEATURED_COLLECTIONS, INSTAGRAM_FEED } from "@/data";
import { TESTIMONIALS } from "@/data/testimonials";
import { getFeaturedProducts } from "@/services/product-service";

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts(3);

  return (
    <>
      <HeroSection />
      <CuratedCollectionsSection collections={FEATURED_COLLECTIONS} />
      <CategoryEssentialsSection categories={CATEGORIES} />
      <EditorialSplitSection
        imageUrl={CRAFTSMANSHIP_IMAGE}
        imageAlt="A jeweler carefully setting a stone by hand under a workbench lamp"
        eyebrow="Aurelian Heritage"
        title="The Art of Incomparable Craftsmanship"
        paragraphs={[
          "For three generations, Aurelian has been synonymous with the world's most exquisite jewelry. Every piece is a testament to a commitment to ethical sourcing and unparalleled artistry, crafted by our master ateliers.",
          "We believe that jewelry is more than an accessory; it is a vessel for memory, a legacy of self-expression passed down through generations. Our master artisans combine centuries-old techniques with modern innovation to craft pieces that transcend trend and time.",
        ]}
        cta={{ label: "Read Our Story", href: "/shop" }}
      />
      <RelatedProducts title="The Aurelian Icons" products={featuredProducts} />
      <TestimonialCarousel testimonials={TESTIMONIALS} />
      <InstagramGallery images={INSTAGRAM_FEED} />
      <NewsletterSection />
    </>
  );
}
