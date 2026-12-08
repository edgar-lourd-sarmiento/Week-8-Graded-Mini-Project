import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories, products } from "@/data/products";
import type { CategoryFilter, Product, SortOption } from "@/types";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "rating", label: "Top rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

function sortProducts(list: Product[], sort: SortOption): Product[] {
  const copy = [...list];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating);
    default:
      return copy;
  }
}

function isSortOption(value: string): value is SortOption {
  return sortOptions.some((option) => option.value === value);
}

export function ProductListPage() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState<string>("");
  const [sort, setSort] = useState<SortOption>("featured");

  const visible = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const matchesQuery =
        normalized === "" ||
        product.name.toLowerCase().includes(normalized) ||
        product.englishName.toLowerCase().includes(normalized) ||
        product.ingredients.some((ingredient) => ingredient.toLowerCase().includes(normalized));
      return matchesCategory && matchesQuery;
    });
    return sortProducts(filtered, sort);
  }, [category, query, sort]);

  return (
    <div className="product-list">
      <section className="product-list__hero">
        <h1 className="product-list__hero-title">
          Masustansya at Masarap!
          <br />
          Comfort and Healthy Filipino food, straight delivered to your home.
        </h1>
        <p className="product-list__hero-text">
          Mga paboritong pagkaing pinoy na masarap at pinasustansya gamit ang brown rice, malilinis at piling karne, at sari-saring sariwang gulay.
        </p>
      </section>

      <section className="product-list__filters" aria-label="Filter products">
        <div className="product-list__toolbar">
          <div className="product-list__search">
            <Search className="product-list__search-icon" aria-hidden="true" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search dishes"
              className="product-list__search-input"
              aria-label="Search dishes"
            />
          </div>
          <div className="product-list__sort">
            <Select
              value={sort}
              onValueChange={(value) => {
                if (isSortOption(value)) setSort(value);
              }}
            >
              <SelectTrigger aria-label="Sort products">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="product-list__categories">
          {categories.map((option) => (
            <Button
              key={option.value}
              size="sm"
              variant={category === option.value ? "default" : "outline"}
              onClick={() => setCategory(option.value)}
              aria-pressed={category === option.value}
              className="product-list__category-button"
            >
              {option.label}
            </Button>
          ))}
        </div>
      </section>

      {visible.length === 0 ? (
        <p className="product-list__empty">
          No meals match your search. Try a different keyword or category.
        </p>
      ) : (
        <div className="product-list__grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
