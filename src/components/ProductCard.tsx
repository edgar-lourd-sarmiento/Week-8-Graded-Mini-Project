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
    <Card className="product-card">
      <Link
        to={`/products/${product.id}`}
        className="product-card__media-link"
        aria-label={product.name}
      >
        <div className="product-card__media">
          <ProductImage product={product} className="product-card__image" />
        </div>
      </Link>

      <CardHeader className="product-card__header">
        <div className="product-card__tags">
          {product.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="secondary" className="product-card__tag">
              {tag.replace("-", " ")}
            </Badge>
          ))}
        </div>
        <CardTitle>
          <Link to={`/products/${product.id}`} className="product-card__title-link">
            {product.name}
          </Link>
        </CardTitle>
        <p className="product-card__english-name">{product.englishName}</p>
      </CardHeader>

      <CardContent className="product-card__content">
        <p className="product-card__description">{product.description}</p>
        <div className="product-card__meta">
          <span className="product-card__meta-item">
            <Star className="product-card__icon product-card__icon--star" aria-hidden="true" />
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
          <span className="product-card__meta-item">
            <Clock className="product-card__icon" aria-hidden="true" />
            {product.prepTimeMinutes} min
          </span>
        </div>
      </CardContent>

      <CardFooter className="product-card__footer">
        <span className="product-card__price">{formatPrice(product.price)}</span>
        <Button size="sm" onClick={() => addItem(product)}>
          <Plus className="product-card__add-icon" aria-hidden="true" />
          Add
        </Button>
      </CardFooter>
    </Card>
  );
}