import { useState } from 'react'
import type { FormEvent } from 'react'
import { usePokemonAPI } from '../hooks/usePokemonAPI'
import type { Pokemon } from '../types/pokemon'
import './PokemonSearch.css'

// Función para obtener el color según el tipo de Pokémon
const getTypeColor = (type: string): string => {
  const typeColors: { [key: string]: string } = {
    normal: 'type-normal',
    fire: 'type-fire',
    water: 'type-water',
    electric: 'type-electric',
    grass: 'type-grass',
    ice: 'type-ice',
    fighting: 'type-fighting',
    poison: 'type-poison',
    ground: 'type-ground',
    flying: 'type-flying',
    psychic: 'type-psychic',
    bug: 'type-bug',
    rock: 'type-rock',
    ghost: 'type-ghost',
    dragon: 'type-dragon',
    dark: 'type-dark',
    steel: 'type-steel',
    fairy: 'type-fairy'
  }
  return typeColors[type] || 'type-normal'
}

export function PokemonSearch() {
  const [searchTerm, setSearchTerm] = useState<string>('')
  const { data, loading, error, isOnline, getPokemon } = usePokemonAPI()
  const pokemonData = data as Pokemon

  const handleSearch = (e: FormEvent): void => {
    e.preventDefault()
    if (searchTerm.trim()) {
      getPokemon(searchTerm.toLowerCase().trim())
    }
  }

  const handleRandom = (): void => {
    const randomId = Math.floor(Math.random() * 898) + 1
    getPokemon(randomId)
    setSearchTerm(randomId.toString())
  }

  return (
    <div className="pokemon-search">
      <div className="status-indicator">
        <span className={`status ${isOnline ? 'online' : 'offline'}`}>
          {isOnline ? '🟢 Online' : '🔴 Offline'}
        </span>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Nombre o ID de Pokémon (1-898)..."
          className="search-input"
          disabled={loading}
        />
        <button 
          type="submit" 
          disabled={loading}
          className="search-button"
        >
          {loading ? '🔍 Buscando...' : '🔍 Buscar'}
        </button>
        <button 
          type="button" 
          onClick={handleRandom}
          className="random-button"
          disabled={loading}
        >
          🎲 Pokémon Random
        </button>
      </form>

      {error && (
        <div className="error-message">
          ❌ Error: {error}
        </div>
      )}

      {loading && (
        <div className="loading">
          ⏳ Cargando información del Pokémon...
        </div>
      )}

      {pokemonData && !loading && (
        <div className="pokemon-result">
          {/* Header con nombre y ID */}
          <div className="pokemon-header">
            <h2>{pokemonData.name}</h2>
            <div className="pokemon-id">#{pokemonData.id.toString().padStart(3, '0')}</div>
          </div>

          <div className="pokemon-container">
            {/* Sección de imagen */}
            <div className="pokemon-image-section">
              <img 
                src={pokemonData.sprites.front_default || '/placeholder-pokemon.png'} 
                alt={pokemonData.name}
                className="pokemon-image"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = '/placeholder-pokemon.png'
                }}
              />
            </div>

            {/* Sección de detalles */}
            <div className="pokemon-details">
              {/* Tipos */}
              <div className="info-card">
                <h3>📊 Tipos</h3>
                <div className="types-grid">
                  {pokemonData.types.map((type, index) => (
                    <span 
                      key={index}
                      className={`type-badge ${getTypeColor(type.type.name)}`}
                    >
                      {type.type.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats principales */}
              <div className="info-card">
                <h3>💪 Estadísticas</h3>
                <div className="stats-grid">
                  {pokemonData.stats.map((stat, index) => (
                    <div key={index} className="stat-item">
                      <div className="stat-value">{stat.base_stat}</div>
                      <div className="stat-name">
                        {stat.stat.name
                          .replace('special-', 'Sp. ')
                          .toUpperCase()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Habilidades */}
              <div className="info-card">
                <h3>✨ Habilidades</h3>
                <div className="abilities-list">
                  {pokemonData.abilities.map((ability, index) => (
                    <span key={index} className="ability-badge">
                      {ability.ability.name}
                      {ability.is_hidden && ' (Hidden)'}
                    </span>
                  ))}
                </div>
              </div>

              {/* Medidas */}
              <div className="info-card">
                <h3>📏 Medidas</h3>
                <div className="measures">
                  <div className="measure-card">
                    <div className="measure-value">{pokemonData.height / 10}m</div>
                    <div className="measure-label">Altura</div>
                  </div>
                  <div className="measure-card">
                    <div className="measure-value">{pokemonData.weight / 10}kg</div>
                    <div className="measure-label">Peso</div>
                  </div>
                </div>
              </div>

              {/* Información adicional */}
              <div className="info-card">
                <h3>📋 Información Adicional</h3>
                <div style={{ display: 'grid', gap: '8px' }}>
                  <div>
                    <strong>Experiencia base:</strong> {pokemonData.base_experience || 'N/A'}
                  </div>
                  <div>
                    <strong>Orden:</strong> {pokemonData.order}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {!isOnline && (
            <div className="cache-notice">
              📦 Mostrando datos desde cache (modo offline)
            </div>
          )}
        </div>
      )}
    </div>
  )
}