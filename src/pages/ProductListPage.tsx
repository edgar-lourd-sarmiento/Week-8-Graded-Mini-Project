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
    <div className="space-y-8">
      <section className="rounded-2xl bg-secondary px-6 py-8 sm:px-10 sm:py-12">
        <h1 className="max-w-xl text-3xl font-bold tracking-tight text-secondary-foreground sm:text-4xl">
          Masustansya at Masarap!
          <br />
          Comfort and Healthy Filipino food, straight delivered to your home.
        </h1>
        <p className="mt-3 max-w-lg text-muted-foreground">
          Mga paboritong pagkaing pinoy na masarap at pinasustansya gamit ang brown rice, malilinis at piling karne, at sari-saring sariwang gulay.
        </p>
      </section>

      <section className="space-y-4" aria-label="Filter products">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search dishes"
              className="pl-9"
              aria-label="Search dishes"
            />
          </div>
          <div className="w-full sm:w-52">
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

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {categories.map((option) => (
            <Button
              key={option.value}
              size="sm"
              variant={category === option.value ? "default" : "outline"}
              onClick={() => setCategory(option.value)}
              aria-pressed={category === option.value}
              className="shrink-0 rounded-full"
            >
              {option.label}
            </Button>
          ))}
        </div>
      </section>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          No meals match your search. Try a different keyword or category.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
