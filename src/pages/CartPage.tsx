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
      <div className="cart-empty">
        <div className="cart-empty__icon-wrap">
          <ShoppingBag className="cart-empty__icon" aria-hidden="true" />
        </div>
        <h1 className="cart-empty__title">Your cart is empty</h1>
        <p className="cart-empty__text">
          Add a few fresh meals from the menu to get started.
        </p>
        <Button asChild className="cart-empty__action">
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
    <div className="cart-page">
      <div className="cart-page__header">
        <h1 className="cart-page__title">Your cart</h1>
        <Button variant="ghost" size="sm" onClick={clearCart}>
          Clear cart
        </Button>
      </div>

      <div className="cart-page__layout">
        <ul className="cart-page__items">
          {items.map(({ product, quantity }) => (
            <li key={product.id}>
              <Card>
                <CardContent className="cart-item__content">
                  <Link to={`/products/${product.id}`} className="cart-item__thumb">
                    <ProductImage product={product} />
                  </Link>

                  <div className="cart-item__body">
                    <div className="cart-item__top">
                      <div className="cart-item__info">
                        <Link to={`/products/${product.id}`} className="cart-item__name">
                          {product.name}
                        </Link>
                        <p className="cart-item__unit-price">
                          {formatPrice(product.price)} each
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="cart-item__remove"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="cart-item__remove-icon" aria-hidden="true" />
                      </Button>
                    </div>

                    <div className="cart-item__bottom">
                      <QuantityStepper
                        value={quantity}
                        min={1}
                        onChange={(next) => updateQuantity(product.id, next)}
                        label={`Quantity for ${product.name}`}
                      />
                      <span className="cart-item__total">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>

        <aside className="cart-summary">
          <Card className="cart-summary__card">
            <CardHeader>
              <CardTitle>Order summary</CardTitle>
            </CardHeader>
            <CardContent className="cart-summary__body">
              <div className="cart-summary__row">
                <span className="cart-summary__label">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="cart-summary__row">
                <span className="cart-summary__label">Delivery</span>
                <span>{delivery === 0 ? "Free" : formatPrice(delivery)}</span>
              </div>
              {remainingForFree > 0 && (
                <p className="cart-summary__notice">
                  Add {formatPrice(remainingForFree)} more for free delivery.
                </p>
              )}
              <Separator />
              <div className="cart-summary__row cart-summary__row--total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <p className="cart-summary__vat">
                Includes 12% VAT of {formatPrice(vatIncluded)}.
              </p>
            </CardContent>
            <CardFooter className="cart-summary__footer">
              <Button size="lg" className="cart-summary__button">
                Checkout
              </Button>
              <Button asChild variant="outline" className="cart-summary__button">
                <Link to="/">Continue shopping</Link>
              </Button>
            </CardFooter>
          </Card>
        </aside>
      </div>
    </div>
  );
}
