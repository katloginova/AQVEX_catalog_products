import type {JSX} from "react";

type StatusBarProps = { isStock: boolean, category: string }

const STATUS_BAR_CLASS = {
    container: 'flex items-center gap-2 text-[0.8rem]',
    svg: 'w-[0.6rem] h-[0.6rem]',
    icon: 'w-[0.9rem] h-[0.9rem] rounded-full aspect-square bg-[#0CBA7A] flex items-center justify-center',
    stock: 'font-normal align-middle',
    category: 'flex items-center justify-center gap-2  text-[#8090A4]',
}

const URL_DROP = '/drop.png'

export const StatusBar = (props: StatusBarProps): JSX.Element => {
    const {isStock, category} = props

    return (
        <div className={STATUS_BAR_CLASS.container}>
            {isStock && (
                <div className={STATUS_BAR_CLASS.icon}>
                    <svg viewBox="0 0 24 24" className={`${STATUS_BAR_CLASS.svg}`}>
                        <path d="M5 13l4 4L19 7"
                              stroke="white"
                              strokeWidth="3"
                              fill="none"
                              strokeLinecap="round"
                              strokeLinejoin="round"/>
                    </svg>
                </div>)}
            <span className={STATUS_BAR_CLASS.stock}>
                {`${isStock ? 'В наличии' : 'Нет в наличии'}`}
            </span>
            <div className={STATUS_BAR_CLASS.category}>
                <img alt='drop-img' src={URL_DROP}/>
                <span>{category}</span>
            </div>
        </div>
    )
}