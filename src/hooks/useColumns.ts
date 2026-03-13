import {useEffect, useState} from "react"

export const useColumns = (): number => {
    const [columns, setColumns] = useState(4)

    useEffect(() => {

        const updateColumns = () => {
            const width = window.innerWidth

            if (width < 640) {
                setColumns(2)
            } else if (width < 1024) {
                setColumns(3)
            } else {
                setColumns(4)
            }
        }

        updateColumns()

        window.addEventListener("resize", updateColumns)

        return () => window.removeEventListener("resize", updateColumns)

    }, [])

    return columns
}