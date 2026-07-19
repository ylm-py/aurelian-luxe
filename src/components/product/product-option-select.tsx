"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ProductVariantOption } from "@/types";

interface ProductOptionSelectProps {
  id: string;
  label: string;
  options: ProductVariantOption[];
  value: string;
  onChange: (value: string) => void;
  helperLink?: { label: string; href: string };
}

/** Generic labeled select used for every product-configuration dropdown
 * (carat weight, diamond quality, ring size). Avoids re-implementing the
 * same label + select + helper-link markup three times. */
export function ProductOptionSelect({
  id,
  label,
  options,
  value,
  onChange,
  helperLink,
}: ProductOptionSelectProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={id}>{label}</Label>
        {helperLink && (
          <a
            href={helperLink.href}
            className="text-on-surface-variant hover:text-primary text-xs underline-offset-2 hover:underline"
          >
            {helperLink.label}
          </a>
        )}
      </div>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} aria-label={label}>
          <SelectValue placeholder={`Select ${label.toLowerCase()}`} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
