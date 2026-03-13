import type {ChangeEvent, JSX} from "react";
import {useState} from "react";
import {IconArrows} from "./IconArrows.tsx";
import {IconChevron} from "./IconChevron.tsx";

type SortProps = { setQuerySort: (value: string) => void, totalProducts: number };
type SortOption = { value: string, name: string };

const SORT_FIELD_CLASS = {
    container: 'relative flex justify-between items-center w-full my-5',
    totalProducts: 'font-medium text-base opacity-50 text-[#182A42]',
    field: 'flex items-center',
    select: 'appearance-none font-medium text-base py-1 pl-1 pr-9',
}
const SORT_OPTIONS: SortOption[] = [
    {value: 'rating-asc', name: 'По популярности'},
    {value: 'price-asc', name: 'По возврастанию'},
    {value: 'price-desc', name: 'По убыванию'}
]
const CLASS_DESCENDING = 'price-desc';


export const SortField = (props: SortProps): JSX.Element => {
    const [isDescending, setIsDescending] = useState(false);

    const handleSelectOption = (e: ChangeEvent<HTMLSelectElement>) => {
        const querySort = e.target.value;
        setIsDescending(querySort === CLASS_DESCENDING)
        props.setQuerySort(querySort);
    }
    return (
        <div className={SORT_FIELD_CLASS.container}>
            <span className={SORT_FIELD_CLASS.totalProducts}>{props.totalProducts} товаров</span>

            <div className={SORT_FIELD_CLASS.field}>
                <IconArrows isDescending={isDescending}/>

                <select
                    onChange={handleSelectOption}
                    className={SORT_FIELD_CLASS.select}
                >
                    {SORT_OPTIONS.map((option) =>
                        <option key={option.value} value={option.value}>{option.name}</option>
                    )}
                </select>

                <IconChevron/>
            </div>
        </div>
    )
}