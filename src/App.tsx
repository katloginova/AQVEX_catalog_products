import {type JSX, useEffect, useState} from "react";
import {productsAPI} from "./api/productsAPI.ts";
import {CatalogPage, type Product} from "./pages/CatalogPage";
import {Footer} from "./components/Footer";

const URL_LOGO = '/logo.png'

export const App = (): JSX.Element => {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        productsAPI
            .get()
            .then((products) => setProducts(products))
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <div className="text-center mt-20">Loading...</div>

    return (
        <div className='app'>
            <img alt='logo' src={URL_LOGO} className='logo'/>
            <CatalogPage products={products}/>
            <Footer/>
        </div>
    )
}