import { useContext } from "react"
import { FiltersContext } from "../context/filters"

export const useFilter = () => {
    const context = useContext(FiltersContext)

    if (!context) {
        throw new Error('useFilter debe ser usado dentro de un FiltersProvider')
    }

    return context
}