import {type JSX, useState} from "react";
import {StatusBar} from "../StatusBar";
import {Rating} from "../Rating";
import {CtaBar} from "../CtaBar";
import {Price} from "../Price";

import type {Product} from "../../pages/CatalogPage";

type CardProps = { product: Product; }

const CARD_CLASS = {
    container: 'rounded-xl shadow-sm overflow-hidden flex flex-col justify-between scale-100 transition-transform duration-300 hover:scale-105',
    product: 'flex items-center justify-center',
    title: 'min-h-[3rem] transition-colors duration-300 hover:text-[#0CBA7A] font-medium text-[1.05rem] flex-1 align-middle text-[#182A42] line-clamp-3',
    img: 'w-full h-full object-cover ',
    content: 'p-1 space-y-3 flex flex-col flex-1 justify-between'
}

const URL_PRODUCT = '/card.png'

export const Card = ({product}: CardProps): JSX.Element => {
    const {
        id,
        category,
        discount_percent,
        currency,
        in_stock,
        old_price,
        price,
        rating,
        name,
        reviews_count,
        volumes
    } = product;
    const [inStock, setInStock] = useState(in_stock);

    return (
        <div className={CARD_CLASS.container}>
            <div className={CARD_CLASS.product}>
                <img src={URL_PRODUCT} alt={id} className={CARD_CLASS.img}/>
            </div>

            <div className={CARD_CLASS.content}>
                <Price
                    oldPrice={old_price}
                    price={price}
                    currency={currency}
                    discount={discount_percent}
                />
                <p className={CARD_CLASS.title}>{name}</p>
                <Rating rating={rating} reviews={reviews_count}/>
                <StatusBar isStock={in_stock && inStock} category={category}/>
                <CtaBar volumes={volumes} selectVolume={setInStock}/>
            </div>
        </div>
    )
}