export type { Product } from "./types/product";
export { PRODUCTS } from "./data/products";
export {
  filterProducts,
  useProductFilterStore,
} from "./state/useProductFilterStore";
export { useFilteredProducts } from "./hooks/useFilteredProducts";
export { ProductSearch } from "./components/ProductSearch";
export { ProductCard, type ProductCardProps } from "./components/ProductCard";
export { ProductList, type ProductListProps } from "./components/ProductList";
