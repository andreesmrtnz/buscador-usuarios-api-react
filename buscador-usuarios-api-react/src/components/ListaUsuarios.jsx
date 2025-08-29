import { useUsuarios } from "../hooks/useUsuarios"
import { useFilter } from "../hooks/useFilter"

export default function ListaUsuarios() {

    const [usuarios] = useUsuarios()

    const { filters } = useFilter()

    const usuariosFiltrados = usuarios.filter((usuario) => {
        return usuario.name.first.toLowerCase().includes(filters.busqueda.toLowerCase()) || usuario.name.last.toLowerCase().includes(filters.busqueda.toLowerCase())
    })


    const usuariosOrdenados = filters.ordenar 
    ? [...usuariosFiltrados].sort((a, b) => a.name.first.localeCompare(b.name.first)) 
    : usuariosFiltrados


    return (
        <div>
            <h2>Lista de usuarios {filters.ordenar ? 'ordenados' : 'no ordenados'}</h2>

            <ul>
                {usuariosOrdenados.map((usuario) => (
                    <li key={usuario.login.uuid}>
                        <h3>{usuario.name.first} {usuario.name.last}</h3>
                        <p>{usuario.email}</p>
                        <img src={usuario.picture.thumbnail} alt={usuario.name.first} />
                    </li>
                ))}
            </ul>
        </div>
    )
}
