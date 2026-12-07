import { Leaf, ShoppingBag } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { selectItemCount, useCartStore } from "@/store/cart";

export function Layout() {
  const itemCount = useCartStore(selectItemCount);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-primary">
            <Leaf className="h-6 w-6" aria-hidden="true" />
            Healthy Eats
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`
              }
            >
              Menu
            </NavLink>
            <Button asChild variant="outline" size="sm" className="relative">
              <Link to="/cart" aria-label={`Cart, ${itemCount} items`}>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Cart</span>
                {itemCount > 0 && (
                  <Badge className="ml-1 h-5 min-w-5 justify-center px-1.5">
                    {itemCount}
                  </Badge>
                )}
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="container flex-1 py-6 sm:py-10">
        <Outlet />
      </main>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        Healthy Filipino meals made to order. Prices in Philippine pesos (₱), VAT included. &copy; 2026 Healthy Eats
      </footer>
    </div>
  );
}
