import { Leaf, ShoppingBag } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { selectItemCount, useCartStore } from "@/store/cart";

export function Layout() {
  const itemCount = useCartStore(selectItemCount);

  return (
    <div className="layout">
      <header className="layout__header">
        <div className="layout__header-inner container">
          <Link to="/" className="layout__brand">
            <Leaf className="layout__brand-icon" aria-hidden="true" />
            Healthy Eats
          </Link>

          <nav className="layout__nav" aria-label="Main">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn("layout__nav-link", isActive && "layout__nav-link--active")
              }
            >
              Menu
            </NavLink>
            <Button asChild variant="outline" size="sm" className="layout__cart-button">
              <Link to="/cart" aria-label={`Cart, ${itemCount} items`}>
                <ShoppingBag className="layout__cart-icon" aria-hidden="true" />
                <span className="layout__cart-label">Cart</span>
                {itemCount > 0 && <Badge className="layout__cart-badge">{itemCount}</Badge>}
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="layout__main container">
        <Outlet />
      </main>

      <footer className="layout__footer">
        Healthy Filipino meals made to order. 
        <br />
        &copy;2026 Healthy Eats
        <p className="layout-disclaimer__footer">
        Disclaimer: Images displayed on this website are AI-generated and/or sourced from various online references. They are presented solely for educational and demonstration purposes.
        </p>
      </footer>
    </div>
  );
}