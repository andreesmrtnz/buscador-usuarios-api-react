import { useReducer } from "react"  
import { FiltersContext } from "./filters"  
import { filterReducer, initialState, OPERACIONES } from "../reducers/FilterReducer"

function useFiltersReducer() {
    const [state, dispatch] = useReducer(filterReducer, initialState)

    const setBusqueda = (busqueda) => dispatch({ type: OPERACIONES.SET_BUSQUEDA, payload: busqueda })

    const toogleOrdenar = () => dispatch({ type: OPERACIONES.TOOGLE_ORDENAR })

    return {
        state,
        setBusqueda,
        toogleOrdenar
    }
}

export const FiltersProvider = ({ children }) => {
    const { state, setBusqueda, toogleOrdenar } = useFiltersReducer()


    return <FiltersContext.Provider value={{
        filters: state,
        setBusqueda,
        toogleOrdenar
    }}>
        {children}
    </FiltersContext.Provider>
}





