import {useDebounce} from "./useDebaunce.ts";
import type {Product} from "../pages/CatalogPage";

export const useSearchProducts = (products: Product[], querySearch: string, time: number = 500): Product[] => {
    const debounce = useDebounce(querySearch, time)

    return products.filter(product =>
        product.name.toLowerCase().includes(debounce.toLowerCase()))
}