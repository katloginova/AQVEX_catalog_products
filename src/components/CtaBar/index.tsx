import type {ChangeEvent, JSX} from "react";

type CtaCardProps = {
    volumes: { id: string, label: string, in_stock: boolean }[]
    selectVolume: (isStock: boolean) => void
}

const CTA_BAR_CLASS = {
    container: 'flex items-center gap-2 pt-2 flex',
    btn: 'flex flex-1 justify-center items-center gap-2 bg-[#E8F4FF] hover:bg-gray-200 px-3 py-2 rounded-lg text-sm',
    btnText: 'font-medium align-middle text-[#182A42]',
    select: 'font-medium align-middle border border-[#EBEBEB] opacity-80 rounded-lg border bg-white p-2 basis-[30%] outline-none transition hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200',
}

const URL_SHOPPING_CART = '/shopping_cart.png'

export const CtaBar = (props: CtaCardProps): JSX.Element => {
    const {volumes, selectVolume} = props

    const handleOptionSelect = (e: ChangeEvent<HTMLSelectElement>) => {
        const selectedVolume = volumes.find(volume => volume.label === e.target.value)
        if (selectedVolume) {
            selectVolume(selectedVolume.in_stock)
        }
    }
    return (
        <div className={CTA_BAR_CLASS.container}>
            {volumes.length && <select className={CTA_BAR_CLASS.select} onChange={handleOptionSelect}>
                {volumes.map(({id, label}) =>
                    <option key={id}>{label}</option>
                )}
            </select>}

            <button className={CTA_BAR_CLASS.btn}>
                <img alt='icon-shopping' src={URL_SHOPPING_CART}/>
                <span className={CTA_BAR_CLASS.btnText}>В корзину</span>
            </button>
        </div>
    )
}