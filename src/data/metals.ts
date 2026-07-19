import type { MetalOption } from "@/types";

/** Canonical metal swatches, reused by every product so the selector always
 * looks and behaves consistently across the catalog. */
export const METAL_OPTIONS: Record<string, MetalOption> = {
  yellowGold: {
    id: "18k-yellow-gold",
    label: "18K Yellow Gold",
    swatchHex: "#D9B872",
  },
  roseGold: {
    id: "18k-rose-gold",
    label: "18K Rose Gold",
    swatchHex: "#E3B7A6",
  },
  whiteGold: {
    id: "white-gold",
    label: "White Gold",
    swatchHex: "#E7E5E2",
  },
  platinum: {
    id: "platinum",
    label: "Platinum",
    swatchHex: "#CFCFCE",
  },
};

export const ALL_METAL_OPTIONS: MetalOption[] = Object.values(METAL_OPTIONS);
