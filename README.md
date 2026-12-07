# Healthy Eats

A small multi-page healthy food ordering storefront built with React, TypeScript, Zustand, React Router, Tailwind CSS and shadcn/ui components.

## Run it

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

## Structure

```
public/
  menu/         Images for the products

src/
  types/        Domain interfaces (Product, CartItem, CartStore, ...)
  data/         Typed product catalogue
  store/        Zustand cart store (persisted to localStorage)
  components/   Layout, ProductCard, QuantityStepper
    ui/         shadcn/ui components (button, card, badge, input, select, sheet, separator)
  pages/        ProductListPage, ProductDetailPage, CartPage, NotFoundPage
```

## Routes

| Path                  | Page           |
| --------------------- | -------------- |
| `/`                   | Product list   |
| `/products/:productId`| Product detail |
| `/cart`               | Cart           |

## Notes

- No `any` is used; `strict` and `noImplicitAny` are on in `tsconfig.json`.
- Cart state (add, remove, update quantity, clear, plus item-count and subtotal selectors) lives in `src/store/cart.ts`.
- Layout is mobile-first: the product grid goes 1 → 2 → 3 → 4 columns, and the cart summary stacks under the items on small screens.
- The menu is 20 healthy Filipino dishes (rice meals, sabaw, gulay, ensalada, inumin, merienda) in `src/data/products.ts`.
- Prices are in Philippine pesos (₱) and include 12% VAT. The cart shows the VAT portion, charges a ₱49 delivery fee, and waives it at ₱500 or more (`src/pages/CartPage.tsx`).
- Dishes show an emoji tile by default. To use a photo, set the optional `image` field on a product to a URL or a file in `public/`.
- Nutrition figures are rough estimates, not lab values.
