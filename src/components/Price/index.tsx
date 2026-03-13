import type {JSX} from "react";

type PriceProps = {
    oldPrice: number
    price: number
    currency: string
    discount: number
}

const PRICE_CLASS = {
    container: 'gap-1 flex items-center',
    old: 'font-medium text-[1.2rem] line-through decoration-[#FF2741] align-middle text-[#8090A4]',
    new: 'font-medium text-[1.2rem] align-middle bg-gradient-to-r from-[#003181] to-[#2288ED] bg-clip-text text-transparent',
    discount: 'relative bg-[#FF2741] text-white text-xs pl-3 pr-1 rounded  [clip-path:polygon(10px_0,100%_0,100%_100%,10px_100%,0_50%)] relative before:content-[""] before:w-[3px] before:h-[3px] before:top-1/2 before:left-[8px] before:-translate-y-1/2  before:absolute before:bg-[aliceblue] before:rounded-full',
}

export const Price = (props: PriceProps):JSX.Element => {
    const {oldPrice, price, currency , discount} = props

    return (
        <div className={PRICE_CLASS.container}>
            {oldPrice && <span className={PRICE_CLASS.old}>{oldPrice}</span>}
            <span className={PRICE_CLASS.new}>{price} {currency}</span>
            {discount && <span className={PRICE_CLASS.discount}>{discount}%</span>}
        </div>
    )
}