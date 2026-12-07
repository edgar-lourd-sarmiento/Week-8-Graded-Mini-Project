import { useState } from "react";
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

function resolveImageSrc(image: string): string {
  // Leave full URLs alone; otherwise prefix Vite's base path.
  if (/^https?:\/\//.test(image)) return image;
  return `${import.meta.env.BASE_URL}${image.replace(/^\/+/, "")}`;
}

export function ProductImage({ product, className, emojiClassName }: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (product.image && !failed) {
    return (
      <img
        src={resolveImageSrc(product.image)}
        alt={product.name}
        loading="lazy"
        onError={() => setFailed(true)}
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