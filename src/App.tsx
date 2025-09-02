import { PokemonSearch } from './components/PokemonSearch' // Importar componente
import './App.css' // Importar estilos

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Pokédex PWA</h1>
        <p>Consulta información de Pokémon online y offline</p>
      </header>

      <main>
        <PokemonSearch /> {/* Componente principal de búsqueda */}
      </main>
    </div>
  )
}

export default App