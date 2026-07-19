"use client";

import Link from "next/link";
import { Heart, Search, ShoppingBag, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SearchDialog } from "@/features/search/search-dialog";
import { PRIMARY_NAV } from "@/constants/site";
import { ROUTES } from "@/constants/routes";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";

/** Sticky, glass-blurred site header. Matches the "minimal luxury" nav
 * described in DESIGN.md: centered wordmark on desktop, thin-weight links,
 * single-stroke icon actions. */
export function Header() {
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();

  return (
    <header className="border-outline-variant/50 bg-surface/90 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="container-luxe flex h-20 items-center justify-between gap-4">
        <div className="flex items-center gap-4 md:w-1/3">
          <MobileNav />
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {PRIMARY_NAV.slice(0, 4).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-on-surface-variant hover:text-primary text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex justify-center md:w-1/3">
          <Logo />
        </div>

        <div className="flex items-center justify-end gap-1 md:w-1/3">
          <SearchDialog
            trigger={
              <Button variant="ghost" size="icon" aria-label="Search">
                <Search className="h-[18px] w-[18px]" />
              </Button>
            }
          />
          <Button
            variant="ghost"
            size="icon"
            asChild
            aria-label={`Wishlist (${wishlistCount} items)`}
          >
            <Link href={ROUTES.wishlist} className="relative">
              <Heart className="h-[18px] w-[18px]" />
              {wishlistCount > 0 && <IconBadge count={wishlistCount} />}
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild aria-label="Account">
            <Link href="/account">
              <User className="h-[18px] w-[18px]" />
            </Link>
          </Button>
          <CartDrawer
            trigger={
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Shopping bag (${itemCount} items)`}
                className="relative"
              >
                <ShoppingBag className="h-[18px] w-[18px]" />
                {itemCount > 0 && <IconBadge count={itemCount} />}
              </Button>
            }
          />
        </div>
      </div>
    </header>
  );
}

function IconBadge({ count }: { count: number }) {
  return (
    <span
      className="bg-primary text-on-primary absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold"
      aria-hidden="true"
    >
      {count}
    </span>
  );
}
