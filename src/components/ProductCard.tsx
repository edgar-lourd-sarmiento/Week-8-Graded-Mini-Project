import { Clock, Plus, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductImage } from "@/components/ProductImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      <Link to={`/products/${product.id}`} className="block" aria-label={product.name}>
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          <ProductImage product={product} className="transition-transform duration-300 hover:scale-105" />
        </div>
      </Link>

      <CardHeader className="pb-2">
        <div className="flex flex-wrap gap-1.5">
          {product.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="secondary" className="capitalize">
              {tag.replace("-", " ")}
            </Badge>
          ))}
        </div>
        <CardTitle>
          <Link to={`/products/${product.id}`} className="hover:text-primary">
            {product.name}
          </Link>
        </CardTitle>
        <p className="text-xs text-muted-foreground">{product.englishName}</p>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {product.prepTimeMinutes} min
          </span>
        </div>
      </CardContent>

      <CardFooter className="justify-between">
        <span className="text-lg font-bold">{formatPrice(product.price)}</span>
        <Button size="sm" onClick={() => addItem(product)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add
        </Button>
      </CardFooter>
    </Card>
  );
}
