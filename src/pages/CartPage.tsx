import { ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductImage } from "@/components/ProductImage";
import { QuantityStepper } from "@/components/QuantityStepper";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";
import { selectSubtotal, useCartStore } from "@/store/cart";

const DELIVERY_FEE = 49;
const FREE_DELIVERY_THRESHOLD = 500;
// Philippine VAT is 12% and is already included in menu prices.
const VAT_RATE = 0.12;

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore(selectSubtotal);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
        <div className="mb-4 rounded-full bg-secondary p-5">
          <ShoppingBag className="h-8 w-8 text-primary" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">
          Add a few fresh meals from the menu to get started.
        </p>
        <Button asChild className="mt-6">
          <Link to="/">Browse the menu</Link>
        </Button>
      </div>
    );
  }

  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const vatIncluded = (subtotal * VAT_RATE) / (1 + VAT_RATE);
  const total = subtotal + delivery;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold sm:text-3xl">Your cart</h1>
        <Button variant="ghost" size="sm" onClick={clearCart}>
          Clear cart
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ul className="space-y-4 lg:col-span-2">
          {items.map(({ product, quantity }) => (
            <li key={product.id}>
              <Card>
                <CardContent className="flex gap-4 p-4">
                  <Link
                    to={`/products/${product.id}`}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-muted sm:h-28 sm:w-28"
                  >
                    <ProductImage product={product} emojiClassName="text-4xl sm:text-5xl" />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          to={`/products/${product.id}`}
                          className="block truncate font-semibold hover:text-primary"
                        >
                          {product.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          {formatPrice(product.price)} each
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <QuantityStepper
                        value={quantity}
                        min={1}
                        onChange={(next) => updateQuantity(product.id, next)}
                        label={`Quantity for ${product.name}`}
                      />
                      <span className="font-bold">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>

        <aside className="lg:col-span-1">
          <Card className="lg:sticky lg:top-24">
            <CardHeader>
              <CardTitle>Order summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery</span>
                <span>{delivery === 0 ? "Free" : formatPrice(delivery)}</span>
              </div>
              {remainingForFree > 0 && (
                <p className="rounded-md bg-accent px-3 py-2 text-xs text-accent-foreground">
                  Add {formatPrice(remainingForFree)} more for free delivery.
                </p>
              )}
              <Separator />
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Includes 12% VAT of {formatPrice(vatIncluded)}.
              </p>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <Button size="lg" className="w-full">
                Checkout
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link to="/">Continue shopping</Link>
              </Button>
            </CardFooter>
          </Card>
        </aside>
      </div>
    </div>
  );
}
