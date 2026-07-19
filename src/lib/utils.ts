import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind classes intelligently, resolving conflicting utility
 * classes (e.g. "p-2 p-4" -> "p-4"). Used by every component that accepts
 * a `className` prop for style overrides.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
