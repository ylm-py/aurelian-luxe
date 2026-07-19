# Aurelian

Storefront for a fine jewelry brand, built from a set of UI mockups: home, shop with filters, product page, cart, checkout and wishlist. Frontend only for now, with mock data, but organised so a real backend can be plugged in later.

Live: https://aurelian-luxe.vercel.app

## Stack

Next.js 16 (App Router), TypeScript (strict), Tailwind CSS v4, Radix UI primitives with shadcn-style components, lucide-react, ESLint and Prettier. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`, `npm run format`.

## How it's organised

```
src/
  app/          routes (home, shop, product/[slug], cart, checkout, wishlist, account)
  components/   ui primitives, layout, and components grouped by page (product, cart, checkout, home)
  features/     sign-in form, search dialog
  services/     data access, the only place that reads from data/
  data/         mock products and reviews
  context/      cart and wishlist (React Context + localStorage)
  hooks/        useCart, useWishlist, useMediaQuery
  utils/        pure functions (cart totals, catalog filtering)
  types/        shared types
```

A few decisions:

- **Pages never import mock data directly.** They go through `services/product-service.ts` and `services/review-service.ts`, which are already async. Moving to a real API (Supabase, Directus, Shopify...) means changing those files only.
- **No state library.** Cart and wishlist are the only global state, so a context each is enough.
- **Design tokens.** Colors, radius and fonts are CSS variables in `globals.css`, mapped into Tailwind's `@theme`. Components use `bg-primary`, `font-display` etc., never raw hex values.
- **Business logic outside React.** Cart math and filtering live in `utils/` as plain functions, easy to test.

## Accessibility

Semantic landmarks, skip link, labels on every input and icon button, visible focus rings, and Radix components for keyboard navigation in selects, dialogs and accordions.

## Next steps

- Stripe checkout
- Real auth (the sign-in form is UI only)
- Products from a CMS instead of `data/`
- Tests for `utils/`
