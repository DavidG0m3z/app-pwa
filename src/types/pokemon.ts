// Interfaz para el objeto type del pokemon
export interface PokemonType {
    slot: number;
    type: {
      name: string;
      url: string;
    };
}

// Interfaz para el objeto ability del pokemon
export interface PokemonAbility {
  ability: {
    name: string; // Nombre de la habilidad
    url: string; // URL para más detalles de la habilidad
  };
  is_hidden: boolean; // Si la habilidad está oculta
  slot: number; // Slot de la habilidad
}

// Interfaz para el objeto Stat de Pokémon
export interface PokemonStat {
  base_stat: number; // Valor base del stat
  effort: number; // Esfuerzo del stat
  stat: {
    name: string; // Nombre del stat
    url: string; // URL para más detalles del stat
  };
}

// Interfaz para el objeto Sprite de Pokémon
export interface PokemonSprites {
  front_default: string; // Sprite frontal por defecto
  front_shiny?: string; // Sprite frontal shiny
  back_default?: string; // Sprite trasero por defecto
  back_shiny?: string; // Sprite trasero shiny
}

// Interfaz principal para un Pokémon
export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience?: number; // ← Agregar esta línea
  order: number; // ← Agregar esta línea
  types: PokemonType[];
  abilities: PokemonAbility[];
  stats: PokemonStat[];
  sprites: PokemonSprites;
}

// Interfaz para la respuesta de lista de Pokémon
export interface PokemonListResponse {
  count: number; // Total de Pokémon
  next: string | null; // URL de la siguiente página
  previous: string | null; // URL de la página anterior
  results: Array<{ // Array de resultados
    name: string; // Nombre del Pokémon
    url: string; // URL para detalles del Pokémon
  }>;
}

// Interfaz para el hook usePokemonAPI
export interface UsePokemonAPI {
  data: Pokemon | PokemonListResponse | null; // Datos de la API
  loading: boolean; // Estado de carga
  error: string | null; // Mensaje de error
  isOnline: boolean; // Estado de conexión
  getPokemon: (idOrName: string | number) => void; // Función para obtener un Pokémon
  getPokemonList: (limit: number, offset: number) => void; // Función para obtener lista
  clearData: () => void; // Función para limpiar datos
}