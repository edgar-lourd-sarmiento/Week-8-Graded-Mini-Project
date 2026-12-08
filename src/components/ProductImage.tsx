import { cn } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";

// Modifier classes live in App.css (section 7); keeping this a Record means
// TypeScript flags any ProductCategory that is missing a tint.
const tileModifiers: Record<ProductCategory, string> = {
  "rice-meals": "product-image--rice-meals",
  sabaw: "product-image--sabaw",
  gulay: "product-image--gulay",
  ensalada: "product-image--ensalada",
  inumin: "product-image--inumin",
  merienda: "product-image--merienda",
};

interface ProductImageProps {
  product: Product;
  className?: string;
}

/** Shows the product photo if one is set, otherwise a tinted emoji tile. */
export function ProductImage({ product, className }: ProductImageProps) {
  if (product.image) {
    return (
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className={cn("product-image product-image--photo", className)}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={product.englishName}
      className={cn(
        "product-image product-image--tile",
        tileModifiers[product.category],
        className,
      )}
    >
    </div>
  );
}