import {useState} from "react";
import type {Product} from "../pages/CatalogPage";

type UsePaginationReturn = {
    currentPage: number;
    totalPages: number;
    setPage: (page: number) => void;
    getProductsOfPage: (products: Product[]) => Product[];
};

export function usePagination(totalProducts: number, productsPerPage: number): UsePaginationReturn {
    const [currentPage, setCurrentPage] = useState(1);

    const fromIndex = (currentPage - 1) * productsPerPage
    const toIndex = Math.min(fromIndex + productsPerPage, totalProducts)
    const totalPages = Math.ceil(totalProducts / productsPerPage)

    const setPage = (page: number) => {
        if (page < 1) {
            setCurrentPage(1);
        } else if (page > totalPages) {
            setCurrentPage(totalPages);
        } else {
            setCurrentPage(page);
        }
    };

    const getProductsOfPage = (products: Product[]) => products.slice(fromIndex, toIndex);

    return {currentPage, totalPages, setPage, getProductsOfPage};
}