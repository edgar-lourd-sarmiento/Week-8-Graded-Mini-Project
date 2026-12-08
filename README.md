# Healthy Eats

A multi-page healthy food ordering storefront featuring 20 Filipino dishes. Built with React, TypeScript, Zustand, React Router, Tailwind CSS and shadcn/ui.

## Screenshots

### Product Listing (`/`)

![Product listing page](docs/screenshot/product-list.png)

### Product Detail (`/products/:productId`)

![Product detail page](docs/screenshot/product-detail.png)

### Cart (`/cart`)

![Cart page](docs/screenshot/cart.png)

### Mobile view

![Mobile view](docs/screenshot/mobile.png)

## Features

- **Product listing** with a responsive grid (1 → 2 → 3 → 4 columns).
- **Product detail** page with nutrition estimates and a quantity stepper.
- **Cart** with add, remove, update quantity and clear, plus live item count and subtotal.
- **Persistent cart**: cart state is saved to `localStorage`, so it survives a refresh.
- **Pricing breakdown** in Philippine pesos (₱): 12% VAT included, ₱49 delivery fee, waived at ₱500 or more.
- **Responsive** and mobile-first: the cart summary stacks under the items on small screens.
- **Not-found page** for unknown routes.

## Tech Stack

- React + TypeScript (`strict` and `noImplicitAny` enabled, no use of `any`)
- Zustand (cart state management)
- React Router
- Tailwind CSS
- shadcn/ui (button, card, badge, input, select, sheet, separator)
- Vite

## Setup

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/edgar-lourd-sarmiento/Week-8-Graded-Mini-Project.git

# 2. Go into the project folder
cd Week-8-Graded-Mini-Project

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open the local URL printed in the terminal (usually http://localhost:5173).

### Production build

```bash
npm run build
```

## Routes

| Path                   | Page           |
| ---------------------- | -------------- |
| `/`                    | Product list   |
| `/products/:productId` | Product detail |
| `/cart`                | Cart           |

## Project Structure

```
public/
  menu/         Images for the products

src/
  types/        Domain interfaces (Product, CartItem, CartStore, ...)
  data/         Typed product catalogue
  store/        Zustand cart store (persisted to localStorage)
  components/   Layout, ProductCard, QuantityStepper
    ui/         shadcn/ui components
  pages/        ProductListPage, ProductDetailPage, CartPage, NotFoundPage
```

## Notes

- The cart store (`src/store/cart.ts`) exposes add, remove, update quantity and clear actions, plus item-count and subtotal selectors.
- The menu lives in `src/data/products.ts`: rice meals, sabaw, gulay, ensalada, inumin and merienda.
- Cart totals and the delivery fee logic are in `src/pages/CartPage.tsx`.
- Dishes show an emoji tile by default. To use a photo, set the optional `image` field on a product to a URL or a file in `public/`.
- Nutrition figures are rough estimates, not lab values.

## Disclaimer

The images displayed in this project are AI-generated
and/or sourced from various online references. They are
used exclusively for educational and demonstration
purposes as part of an academic project.

This website is not intended for commercial use.
All images remain the property of their respective
owners or creators, where applicable.
No copyright infringement is intended.