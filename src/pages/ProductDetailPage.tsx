import { ArrowLeft, Check, Clock, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductImage } from "@/components/ProductImage";
import { QuantityStepper } from "@/components/QuantityStepper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getProductById } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import type { NutritionInfo } from "@/types";

interface NutritionRow {
  label: string;
  value: string;
}

function toNutritionRows(nutrition: NutritionInfo): NutritionRow[] {
  return [
    { label: "Calories", value: `${nutrition.calories} kcal` },
    { label: "Protein", value: `${nutrition.proteinGrams} g` },
    { label: "Carbs", value: `${nutrition.carbsGrams} g` },
    { label: "Fat", value: `${nutrition.fatGrams} g` },
    { label: "Fiber", value: `${nutrition.fiberGrams} g` },
  ];
}

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState<boolean>(false);

  const product = productId ? getProductById(productId) : undefined;

  if (!product) {
    return (
      <div className="product-missing">
        <h1 className="product-missing__title">Meal not found</h1>
        <p className="product-missing__text">
          We couldn&apos;t find the meal you were looking for.
        </p>
        <Button asChild className="product-missing__action">
          <Link to="/">Back to menu</Link>
        </Button>
      </div>
    );
  }

  const handleAdd = (): void => {
    addItem(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="product-detail">
      <Button asChild variant="ghost" size="sm" className="product-detail__back">
        <Link to="/">
          <ArrowLeft className="product-detail__icon" aria-hidden="true" />
          Back to menu
        </Link>
      </Button>

      <div className="product-detail__layout">
        <div className="product-detail__media">
          <ProductImage product={product} />
        </div>

        <div className="product-detail__info">
          <div className="product-detail__tags">
            {product.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="product-detail__tag">
                {tag.replace("-", " ")}
              </Badge>
            ))}
          </div>

          <div>
            <h1 className="product-detail__title">{product.name}</h1>
            <p className="product-detail__subtitle">{product.englishName}</p>
          </div>

          <div className="product-detail__meta">
            <span className="product-detail__meta-item">
              <Star className="product-detail__icon product-detail__icon--star" aria-hidden="true" />
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
            <span className="product-detail__meta-item">
              <Clock className="product-detail__icon" aria-hidden="true" />
              {product.prepTimeMinutes} min prep
            </span>
          </div>

          <p className="product-detail__description">{product.description}</p>

          <p className="product-detail__price">{formatPrice(product.price)}</p>

          <div className="product-detail__actions">
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <Button size="lg" onClick={handleAdd} className="product-detail__add-button">
              {added ? (
                <>
                  <Check className="product-detail__icon" aria-hidden="true" />
                  Added to cart
                </>
              ) : (
                <>
                  <ShoppingBag className="product-detail__icon" aria-hidden="true" />
                  Add to cart &middot; {formatPrice(product.price * quantity)}
                </>
              )}
            </Button>
          </div>

          <Separator />

          <div>
            <h2 className="product-detail__section-title">Ingredients</h2>
            <div className="product-detail__ingredients">
              {product.ingredients.map((ingredient) => (
                <Badge key={ingredient} variant="outline">
                  {ingredient}
                </Badge>
              ))}
            </div>
          </div>

          <Card>
            <CardHeader className="product-detail__nutrition-header">
              <CardTitle className="product-detail__nutrition-title">
                Nutrition per serving
              </CardTitle>
              <p className="product-detail__nutrition-disclaimer">
                Estimated nutritional values only. Actual nutritional
                content may vary depending on ingredients and preparation.
              </p>
            </CardHeader>
            <CardContent>
              <dl className="product-detail__nutrition-list">
                {toNutritionRows(product.nutrition).map((row) => (
                  <div key={row.label}>
                    <dt className="product-detail__nutrition-label">{row.label}</dt>
                    <dd className="product-detail__nutrition-value">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
