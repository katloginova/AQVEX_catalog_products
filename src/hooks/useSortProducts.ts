import type {Product} from "../pages/CatalogPage";

const sorts = {
    "price-asc": (a: Product, b: Product) => a.price - b.price,
    "price-desc": (a: Product, b: Product) => b.price - a.price,
    "rating-asc": (a: Product, b: Product) => a.rating - b.rating,
    "default": () => 0
}

type Rule = keyof typeof sorts;

export const useSortProducts = (products: Product[], querySort: string): Product[] =>
    [...products].sort(sorts[querySort as Rule] ?? sorts.default)
