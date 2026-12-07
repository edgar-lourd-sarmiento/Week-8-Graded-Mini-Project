export type ProductCategory =
  | "rice-meals"
  | "sabaw"
  | "gulay"
  | "ensalada"
  | "inumin"
  | "merienda";

export type DietaryTag =
  | "vegan"
  | "vegetarian"
  | "gluten-free"
  | "high-protein"
  | "low-carb"
  | "low-fat"
  | "dairy-free";

export interface NutritionInfo {
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  fiberGrams: number;
}

export interface Product {
  id: string;
  /** Filipino dish name shown as the title. */
  name: string;
  /** Short English description of the dish name, shown as a subtitle. */
  englishName: string;
  description: string;
  /** Price in Philippine pesos (VAT inclusive). */
  price: number;
  category: ProductCategory;
  /** Emoji used as a placeholder tile when no photo is set. */
  emoji: string;
  /** Optional photo URL. When omitted, an emoji tile is shown. */
  image?: string;
  rating: number;
  reviewCount: number;
  tags: DietaryTag[];
  ingredients: string[];
  nutrition: NutritionInfo;
  prepTimeMinutes: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

export interface CartActions {
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

export type CartStore = CartState & CartActions;

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

export type CategoryFilter = ProductCategory | "all";

export interface CategoryOption {
  value: CategoryFilter;
  label: string;
}
