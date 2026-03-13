import type {JSX} from "react";

type RatingProps = { rating: number, reviews: number }

const RATING_CLASS = {
    container: 'flex items-center gap-2 text-xs text-[#43A0FD]',
    reviews: 'font-normal text-sm align-middle decoration-solid underline text-[#CFD8DC]',
}

export const Rating = (props: RatingProps): JSX.Element => {
    return (
        <div className={RATING_CLASS.container}>
            <div>
                <span>{props.rating >= 1 ? "★" : "☆"}</span>
                <span>{props.rating >= 2 ? "★" : "☆"}</span>
                <span>{props.rating >= 3 ? "★" : "☆"}</span>
                <span>{props.rating >= 4 ? "★" : "☆"}</span>
                <span>{props.rating >= 5 ? "★" : "☆"}</span>
            </div>
            <span className={RATING_CLASS.reviews}>{props.reviews}</span>
        </div>
    )
}