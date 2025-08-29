
import './App.css'
import { FiltersProvider } from './context/FiltersProvider'
import BuscadorUsuarios from './components/BuscadorUsuarios'
import ListaUsuarios from './components/ListaUsuarios'

function App() {

  return (
    <>
      <FiltersProvider>
        <BuscadorUsuarios />
        <ListaUsuarios />
      </FiltersProvider>
    </>
  )
}

export default App
