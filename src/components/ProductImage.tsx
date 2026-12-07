import { cn } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";

const tileColors: Record<ProductCategory, string> = {
  "rice-meals": "bg-amber-100",
  sabaw: "bg-orange-100",
  gulay: "bg-lime-100",
  ensalada: "bg-emerald-100",
  inumin: "bg-sky-100",
  merienda: "bg-rose-100",
};

interface ProductImageProps {
  product: Product;
  className?: string;
  emojiClassName?: string;
}

/** Resolves "menu/x.jpeg" or "/menu/x.jpeg" against the Vite base URL. */
function resolveImage(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

/** Shows the product photo if one is set, otherwise a tinted emoji tile. */
export function ProductImage({ product, className, emojiClassName }: ProductImageProps) {
  if (product.image) {
    return (
      <img
        src={resolveImage(product.image)}
        alt={product.name}
        loading="lazy"
        className={cn("h-full w-full object-cover", className)}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={product.englishName}
      className={cn(
        "flex h-full w-full items-center justify-center",
        tileColors[product.category],
        className,
      )}
    >
      <span className={cn("text-6xl", emojiClassName)} aria-hidden="true">
        {product.emoji}
      </span>
    </div>
  );
}