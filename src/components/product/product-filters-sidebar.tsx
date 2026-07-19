"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";
import type { CatalogFilterState } from "@/utils/product-filters";
import type { MetalType, ProductCategory, StoneType } from "@/types";

const CATEGORY_OPTIONS: { value: ProductCategory; label: string }[] = [
  { value: "rings", label: "Rings" },
  { value: "necklaces", label: "Necklaces" },
  { value: "earrings", label: "Earrings" },
  { value: "bracelets", label: "Bracelets" },
];

const METAL_FILTER_OPTIONS: { value: MetalType; label: string }[] = [
  { value: "18k-yellow-gold", label: "18K Yellow Gold" },
  { value: "18k-rose-gold", label: "18K Rose Gold" },
  { value: "white-gold", label: "White Gold" },
  { value: "platinum", label: "Platinum" },
];

const STONE_OPTIONS: { value: StoneType; label: string }[] = [
  { value: "diamond", label: "Diamond" },
  { value: "emerald", label: "Emerald" },
  { value: "sapphire", label: "Sapphire" },
  { value: "pearl", label: "Pearl" },
];

interface ProductFiltersSidebarProps {
  filters: CatalogFilterState;
  onFiltersChange: (filters: CatalogFilterState) => void;
  activeCategory: ProductCategory | "all";
  onCategoryChange: (category: ProductCategory | "all") => void;
}

/** Faceted filter sidebar for the shop listing page. Filter state is
 * lifted to the parent page so the URL/page can stay the single source of
 * truth and results can be recalculated in one place. */
export function ProductFiltersSidebar({
  filters,
  onFiltersChange,
  activeCategory,
  onCategoryChange,
}: ProductFiltersSidebarProps) {
  function toggleMetal(metal: MetalType) {
    const metals = filters.metals.includes(metal)
      ? filters.metals.filter((m) => m !== metal)
      : [...filters.metals, metal];
    onFiltersChange({ ...filters, metals });
  }

  function toggleStone(stone: StoneType) {
    const stones = filters.stones.includes(stone)
      ? filters.stones.filter((s) => s !== stone)
      : [...filters.stones, stone];
    onFiltersChange({ ...filters, stones });
  }

  return (
    <aside aria-label="Product filters" className="flex flex-col">
      <Accordion type="multiple" defaultValue={["category", "metal", "stone", "price"]}>
        <AccordionItem value="category">
          <AccordionTrigger>Category</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              {CATEGORY_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="text-on-surface-variant flex items-center gap-2 text-sm"
                >
                  <Checkbox
                    checked={activeCategory === option.value}
                    onCheckedChange={(checked) => onCategoryChange(checked ? option.value : "all")}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="metal">
          <AccordionTrigger>Metal</AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 gap-2">
              {METAL_FILTER_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => toggleMetal(option.value)}
                  aria-pressed={filters.metals.includes(option.value)}
                  className={cn(
                    "rounded border px-2 py-2 text-[11px] tracking-wide uppercase transition-colors",
                    filters.metals.includes(option.value)
                      ? "border-primary bg-primary-container text-on-primary-container"
                      : "border-outline-variant text-on-surface-variant hover:border-primary"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="stone">
          <AccordionTrigger>Stone</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              {STONE_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="text-on-surface-variant flex items-center gap-2 text-sm"
                >
                  <Checkbox
                    checked={filters.stones.includes(option.value)}
                    onCheckedChange={() => toggleStone(option.value)}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger>Price</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3">
              <Label htmlFor="price-max">Maximum price</Label>
              <input
                id="price-max"
                type="range"
                min={500}
                max={50000}
                step={500}
                value={filters.priceMax}
                onChange={(event) =>
                  onFiltersChange({ ...filters, priceMax: Number(event.target.value) })
                }
                className="accent-primary"
              />
              <div className="text-on-surface-variant flex justify-between text-xs">
                <span>{formatPrice(filters.priceMin)}</span>
                <span>{formatPrice(filters.priceMax)}+</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </aside>
  );
}
