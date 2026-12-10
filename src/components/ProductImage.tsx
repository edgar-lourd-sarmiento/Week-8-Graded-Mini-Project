import { cn } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";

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