import {type JSX, useEffect, useState} from "react";

import {SearchFiled} from "../../components/SearchFiled";
import {SortField} from "../../components/SortField";
import {Pagination} from "../../components/Pagination";
import {Card} from "../../components/Card";

import {usePagination} from "../../hooks/usePagination.ts";
import {useSortProducts} from "../../hooks/useSortProducts.ts";
import {useSearchProducts} from "../../hooks/useSearchProducts.ts";
import {useColumns} from "../../hooks/useColumns.ts";

export type Product = {
    id: string
    category: string
    currency: string
    image: string
    discount_percent: number
    in_stock: boolean
    name: string
    old_price: number
    price: number
    rating: number
    reviews_count: number
    selected_volume_id: string
    slug: string
    volumes: { id: string, label: string, in_stock: boolean }[]

}

type CatalogPageProps = { products: Product[] }

const CATALOG_CLASS = {
    container: 'flex flex-col items-center justify-center',
    products: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6'
}
const ROWS = 4


export const CatalogPage = ({products}: CatalogPageProps): JSX.Element => {
    const [querySearch, setQuerySearch] = useState('')
    const [querySort, setQuerySort] = useState("rating-asc")
    const columns = useColumns()

    const itemsPerPage = columns * ROWS

    const searchedProducts = useSearchProducts(products, querySearch)
    const {currentPage, totalPages, setPage, getProductsOfPage} = usePagination(searchedProducts.length, itemsPerPage,);
    const sortedProducts = useSortProducts(searchedProducts, querySort)
    const currentProducts = getProductsOfPage(sortedProducts);

    useEffect(() => setPage(1), [querySearch, querySort]);

    return (
        <div className={CATALOG_CLASS.container}>
            <SearchFiled value={querySearch} setQuerySearch={setQuerySearch}/>
            <SortField totalProducts={searchedProducts.length} setQuerySort={setQuerySort}/>

            <div className={CATALOG_CLASS.products}>
                {currentProducts.map(product => (
                    <Card key={product.id} product={product}/>
                ))}
            </div>

            {currentProducts.length > 0 && <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                setPage={setPage}
            />}
        </div>
    )
}