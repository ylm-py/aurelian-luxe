"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { Breadcrumb } from "@/components/common/breadcrumb";
import { Pagination } from "@/components/common/pagination";
import { ProductFiltersSidebar } from "@/components/product/product-filters-sidebar";
import { ProductGrid } from "@/components/product/product-grid";
import { SortDropdown } from "@/components/product/sort-dropdown";
import { DEFAULT_FILTER_STATE, filterProducts } from "@/utils/product-filters";
import type { Product, ProductCategory, SortOption } from "@/types";

const PAGE_SIZE = 6;

const CATEGORY_TITLES: Record<ProductCategory | "all", string> = {
  all: "High Jewelry",
  rings: "Rings",
  necklaces: "Necklaces",
  earrings: "Earrings",
  bracelets: "Bracelets",
};

export function ShopPageClient({ initialProducts }: { initialProducts: Product[] }) {
  const searchParams = useSearchParams();
  const categoryParam = (searchParams.get("category") as ProductCategory | null) ?? "all";
  const searchQuery = searchParams.get("q")?.toLowerCase().trim() ?? "";

  const [category, setCategory] = useState<ProductCategory | "all">(categoryParam);
  const [filters, setFilters] = useState(DEFAULT_FILTER_STATE);
  const [sort, setSort] = useState<SortOption>("recommended");
  const [page, setPage] = useState(1);

  const filteredProducts = useMemo(() => {
    let results = initialProducts;

    if (category !== "all") {
      results = results.filter((product) => product.category === category);
    }

    if (searchQuery) {
      results = results.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery) ||
          product.collection.toLowerCase().includes(searchQuery)
      );
    }

    results = filterProducts(results, filters);

    const sorted = [...results];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "newest") sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));

    return sorted;
  }, [initialProducts, category, searchQuery, filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const paginatedProducts = filteredProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleCategoryChange(next: ProductCategory | "all") {
    setCategory(next);
    setPage(1);
  }

  function handleFiltersChange(next: typeof filters) {
    setFilters(next);
    setPage(1);
  }

  return (
    <div className="container-luxe section-stack">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: CATEGORY_TITLES[category], href: "/shop" },
        ]}
      />

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-on-surface text-3xl">
            {searchQuery ? `Results for "${searchQuery}"` : CATEGORY_TITLES[category]}
          </h1>
          <p className="text-on-surface-variant mt-1 text-xs tracking-wide uppercase">
            Showing {paginatedProducts.length} of {filteredProducts.length} masterpieces
          </p>
        </div>
        <SortDropdown value={sort} onChange={setSort} />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <ProductFiltersSidebar
          filters={filters}
          onFiltersChange={handleFiltersChange}
          activeCategory={category}
          onCategoryChange={handleCategoryChange}
        />

        <div className="flex flex-col gap-14">
          <ProductGrid products={paginatedProducts} />
          {filteredProducts.length > 0 && (
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          )}
        </div>
      </div>
    </div>
  );
}
