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
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold">Meal not found</h1>
        <p className="mt-2 text-muted-foreground">
          We couldn&apos;t find the meal you were looking for.
        </p>
        <Button asChild className="mt-6">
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
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link to="/">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to menu
        </Link>
      </Button>

      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        <div className="aspect-square overflow-hidden rounded-2xl bg-muted">
          <ProductImage product={product} emojiClassName="text-8xl sm:text-9xl" />
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {product.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="capitalize">
                {tag.replace("-", " ")}
              </Badge>
            ))}
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
            <p className="mt-1 text-muted-foreground">{product.englishName}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {product.prepTimeMinutes} min prep
            </span>
          </div>

          <p className="text-muted-foreground">{product.description}</p>

          <p className="text-3xl font-bold">{formatPrice(product.price)}</p>

          <div className="flex flex-wrap items-center gap-4">
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <Button size="lg" onClick={handleAdd} className="flex-1 sm:flex-none">
              {added ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Added to cart
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  Add to cart &middot; {formatPrice(product.price * quantity)}
                </>
              )}
            </Button>
          </div>

          <Separator />

          <div>
            <h2 className="mb-2 font-semibold">Ingredients</h2>
            <div className="flex flex-wrap gap-1.5">
              {product.ingredients.map((ingredient) => (
                <Badge key={ingredient} variant="outline">
                  {ingredient}
                </Badge>
              ))}
            </div>
          </div>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Nutrition per serving</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
                {toNutritionRows(product.nutrition).map((row) => (
                  <div key={row.label}>
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="font-semibold">{row.value}</dd>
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
