import type { NavLink, SocialLink } from "@/types";

export const SITE_NAME = "Aurelian";

export const SITE_DESCRIPTION =
  "Fine jewelry handcrafted for those who value heritage and timeless elegance.";

export const PRIMARY_NAV: NavLink[] = [
  { label: "Collections", href: "/shop" },
  { label: "Rings", href: "/shop?category=rings" },
  { label: "Necklaces", href: "/shop?category=necklaces" },
  { label: "Earrings", href: "/shop?category=earrings" },
  { label: "Bespoke", href: "/shop" },
];

export const FOOTER_COLLECTION_LINKS: NavLink[] = [
  { label: "High Jewelry", href: "/shop" },
  { label: "Engagement & Bridal", href: "/shop?category=rings" },
  { label: "Gifts for Her", href: "/shop" },
  { label: "The Heritage Series", href: "/shop" },
];

export const FOOTER_CARE_LINKS: NavLink[] = [
  { label: "Shipping & Returns", href: "/" },
  { label: "Care Guide", href: "/" },
  { label: "Bespoke Appointments", href: "/" },
  { label: "Sustainability", href: "/" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "Pinterest", href: "https://pinterest.com", icon: "pinterest" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
];
