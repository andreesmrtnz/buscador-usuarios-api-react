import { useFilter } from "../hooks/useFilter"

export default function BuscadorUsuarios() {

    const { busqueda, setBusqueda, toogleOrdenar } = useFilter()



    return (
        <div>
            <h2>Buscador de usuarios</h2>
            <input type="text" placeholder="Buscar usuario" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
            <button onClick={() => toogleOrdenar()}>Ordenar por nombre</button>
        </div>
    )
}

