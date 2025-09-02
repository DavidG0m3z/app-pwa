import { useState, useEffect } from "react";
import axios from "axios";
import type { Pokemon, PokemonListResponse, UsePokemonAPI } from "../types/pokemon";

const API_BASE_URL = "https://pokeapi.co/api/v2";

const memoryCache = new Map<string, Pokemon | PokemonListResponse>();

export function usePokemonAPI(): UsePokemonAPI {
  // Estado para los datos de la API
  const [data, setData] = useState<Pokemon | PokemonListResponse | null>(null)
  // Estado para el loading
  const [loading, setLoading] = useState<boolean>(false)
  // Estado para errores
  const [error, setError] = useState<string | null>(null)
  // Estado para verificar conexión a internet
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine)

  // useEffect para detectar cambios en el estado de conexión
  useEffect(() => {
    // Handler para cuando la conexión se restablece
    const handleOnline = () => setIsOnline(true)
    // Handler para cuando se pierde la conexión
    const handleOffline = () => setIsOnline(false)

    // Agregar event listeners
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    // Cleanup: remover event listeners al desmontar el componente
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Función principal para fetch de datos
  const fetchData = async (endpoint: string): Promise<void> => {
    setLoading(true) // Iniciar loading
    setError(null) // Limpiar errores anteriores

    try {
      const cacheKey = endpoint // Key para el cache

      // Verificar si los datos están en cache de memoria
      if (memoryCache.has(cacheKey)) {
        setData(memoryCache.get(cacheKey)!) // Usar datos del cache
        setLoading(false)
        return
      }

      // Intentar obtener del cache del service worker
      const cache = await caches.open('pokeapi-cache')
      const cachedResponse = await cache.match(`${API_BASE_URL}${endpoint}`)

      // Si hay respuesta en cache y estamos offline, usarla
      if (cachedResponse && !isOnline) {
        const cachedData = await cachedResponse.json()
        setData(cachedData)
        memoryCache.set(cacheKey, cachedData) // Guardar en cache de memoria
        setLoading(false)
        return
      }

      // Si está online, hacer la petición a la API
      if (isOnline) {
        const response = await axios.get(`${API_BASE_URL}${endpoint}`)
        setData(response.data)
        memoryCache.set(cacheKey, response.data) // Guardar en cache de memoria
      } else {
        throw new Error('No hay conexión a internet y no hay datos en cache')
      }

    } catch (err: any) {
      // Manejar errores
      setError(err.message || 'Error desconocido')
    } finally {
      setLoading(false) // Finalizar loading
    }
  }

  // Función para obtener un Pokémon específico
  const getPokemon = (idOrName: string | number): void => {
    fetchData(`/pokemon/${idOrName}`)
  }

  // Función para obtener lista de Pokémon
  const getPokemonList = (limit: number = 20, offset: number = 0): void => {
    fetchData(`/pokemon?limit=${limit}&offset=${offset}`)
  }

  // Función para limpiar datos
  const clearData = (): void => {
    setData(null)
  }

  // Retornar el objeto con estados y funciones
  return {
    data,
    loading,
    error,
    isOnline,
    getPokemon,
    getPokemonList,
    clearData
  }
}
