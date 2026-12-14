import {
  FAYSO_PRODUCTS,
  type FaysoProduct,
  type ProductSuite,
} from "../data/products";

export type ProductFilter = "all" | ProductSuite;

export interface ProductFilterOption {
  readonly value: ProductFilter;
  readonly label: string;
}

export const PRODUCT_FILTERS: readonly ProductFilterOption[] = [
  { value: "all", label: `All (${FAYSO_PRODUCTS.length})` },
  { value: "business", label: "Business & Commerce" },
  { value: "ai", label: "AI & Productivity" },
  { value: "developer", label: "Platform & Security" },
];

export function filterProducts(filter: ProductFilter): readonly FaysoProduct[] {
  if (filter === "all") return FAYSO_PRODUCTS;
  return FAYSO_PRODUCTS.filter((product) => product.suite === filter);
}
