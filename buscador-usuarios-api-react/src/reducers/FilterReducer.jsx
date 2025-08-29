export const initialState = {
    busqueda: '',
    ordenar: false
}

export const OPERACIONES = {
    SET_BUSQUEDA: 'SET_BUSQUEDA',
    TOOGLE_ORDENAR: 'TOOGLE_ORDENAR'
}


export const filterReducer = (state, action) => {
    switch (action.type) {
        case OPERACIONES.SET_BUSQUEDA:
            return { ...state, busqueda: action.payload }
        case OPERACIONES.TOOGLE_ORDENAR:
            return { ...state, ordenar: !state.ordenar }
        default:
            return state
    }
}

