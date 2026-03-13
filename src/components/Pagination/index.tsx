import type {JSX} from "react";

type PaginationProps = {
    currentPage: number
    totalPages: number
    setPage: (page: number) => void
}

const PAGINATION_CLASS = {
    container: 'flex justify-center items-center space-x-2 mt-5',
    arrow: 'px-3 py-1 disabled:opacity-50',
    pageBtn: 'w-[45px] h-[45px] opacity-100 rounded-xl border p-3',
}

const URL_PREV = '/prev.png'
const URL_NEXT = '/next.png'

export const Pagination = (props: PaginationProps): JSX.Element => {
    const {currentPage, totalPages, setPage} = props
    const pageButtons = Array.from({length: totalPages}, (_, i) => i + 1)

    return (
        <div className={PAGINATION_CLASS.container}>
            <button
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={PAGINATION_CLASS.arrow}
            >
                <img alt='arrow' src={URL_PREV}/>
            </button>

            {pageButtons.map((page) => (
                <button
                    key={page}
                    onClick={() => setPage(page)}
                    className={`${PAGINATION_CLASS.pageBtn} ${currentPage === page ? 'border-[#43A0FD]' : 'border-transparent'}`}
                >
                    {page}
                </button>
            ))}

            <button
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={PAGINATION_CLASS.arrow}
            >
                <img alt='arrow' src={URL_NEXT}/>
            </button>
        </div>
    )
}