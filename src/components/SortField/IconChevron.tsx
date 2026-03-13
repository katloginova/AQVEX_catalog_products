import type {JSX} from "react";

const ICON_CHEVRON_CLASS = {
    container: 'pointer-events-none absolute right-3 top-1/2 -translate-y-1/2',
    svg: 'w-4 h-4 text-gray-500'
}

export const IconChevron = (): JSX.Element => {
    return (
        <div className={ICON_CHEVRON_CLASS.container}>
            <svg className={ICON_CHEVRON_CLASS.svg}
                 fill="none"
                 stroke="currentColor"
                 viewBox="0 0 24 24"
                 strokeWidth="2"
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
            </svg>
        </div>
    )
}