import type {JSX} from "react";

type SearchProps = { value: string, setQuerySearch: (value: string) => void }

const SEARCH_FIELD_CLASS = {
    container: 'relative w-[35%] ml-[65%] mb-8 max-w-md text-[#182A42]',
    icon: 'absolute left-3 top-1/2 -translate-y-1/2',
    field: 'w-full bg-[#F6F7F9] rounded-lg pl-10 pr-4 py-2 placeholder-[#182A42] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
}
const URL_SEARCH = './search.svg'

export const SearchFiled = (props: SearchProps): JSX.Element => {
    return (
        <div className={SEARCH_FIELD_CLASS.container}>
            <img className={SEARCH_FIELD_CLASS.icon} alt='icon' src={URL_SEARCH}/>

            <input
                type="text"
                value={props.value}
                placeholder="Поиск"
                onChange={(e) => props.setQuerySearch(e.target.value)}
                className={SEARCH_FIELD_CLASS.field}
            />
        </div>


    )
}