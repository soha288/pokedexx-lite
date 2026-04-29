import type { PokemonListResponse, PokemonResponse, PokemonListItem } from '../types/pokemon'

// PokéAPI base URL
const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2'

// Simple in-memory cache for API responses
const cache = new Map<string, any>()

// Helper function to extract Pokemon ID from URL
const extractPokemonId = (url: string): number => {
  const parts = url.split('/')
  return parseInt(parts[parts.length - 2])
}

// Helper function to get Pokemon image URL
const getPokemonImageUrl = (id: number): string => {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

// Generic fetch with caching and error handling
async function fetchWithCache<T>(url: string): Promise<T> {
  // Check cache first
  if (cache.has(url)) {
    return cache.get(url)
  }

  try {
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    
    // Cache the response
    cache.set(url, data)
    
    return data
  } catch (error) {
    console.error('API fetch error:', error)
    throw new Error(`Failed to fetch data: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

// Get list of Pokemon with pagination
export async function getPokemonList(offset = 0, limit = 20): Promise<{
  pokemon: PokemonListItem[]
  totalCount: number
  hasNext: boolean
  hasPrevious: boolean
}> {
  const url = `${POKEAPI_BASE_URL}/pokemon?offset=${offset}&limit=${limit}`
  const data = await fetchWithCache<PokemonListResponse>(url)
  
  // Fetch detailed data for each Pokemon to get types
  const pokemonPromises = data.results.map(async (item) => {
    const id = extractPokemonId(item.url)
    try {
      const details = await getPokemonDetails(id)
      return {
        id,
        name: item.name,
        url: item.url,
        types: details.types.map(t => t.type.name),
        imageUrl: getPokemonImageUrl(id)
      }
    } catch (error) {
      // Fallback if individual fetch fails
      return {
        id,
        name: item.name,
        url: item.url,
        types: [],
        imageUrl: getPokemonImageUrl(id)
      }
    }
  })
  
  const pokemon = await Promise.all(pokemonPromises)
  
  return {
    pokemon,
    totalCount: data.count,
    hasNext: !!data.next,
    hasPrevious: !!data.previous
  }
}

// Get detailed information about a specific Pokemon
export async function getPokemonDetails(nameOrId: string | number): Promise<PokemonResponse> {
  const url = `${POKEAPI_BASE_URL}/pokemon/${nameOrId}`
  return fetchWithCache<PokemonResponse>(url)
}

// Get Pokemon with types populated (for list view)
export async function getPokemonWithTypes(nameOrId: string | number): Promise<PokemonListItem> {
  const pokemon = await getPokemonDetails(nameOrId)
  
  return {
    id: pokemon.id,
    name: pokemon.name,
    url: `${POKEAPI_BASE_URL}/pokemon/${pokemon.id}`,
    types: pokemon.types.map(t => t.type.name),
    imageUrl: getPokemonImageUrl(pokemon.id)
  }
}

// Search Pokemon by name
export async function searchPokemon(query: string): Promise<PokemonListItem[]> {
  if (!query.trim()) return []
  
  try {
    // Get a larger list to search through
    const { pokemon } = await getPokemonList(0, 1000)
    
    // Filter by name (case-insensitive)
    return pokemon.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase())
    )
  } catch (error) {
    console.error('Search error:', error)
    return []
  }
}

// Get Pokemon by type
export async function getPokemonByType(type: string, limit = 20): Promise<PokemonListItem[]> {
  try {
    const url = `${POKEAPI_BASE_URL}/type/${type}`
    const data = await fetchWithCache<any>(url)
    
    // Transform the response
    return data.pokemon.slice(0, limit).map((p: any) => {
      const id = extractPokemonId(p.pokemon.url)
      return {
        id,
        name: p.pokemon.name,
        url: p.pokemon.url,
        types: [type], // We know this Pokemon has this type
        imageUrl: getPokemonImageUrl(id)
      }
    })
  } catch (error) {
    console.error('Type filter error:', error)
    return []
  }
}

// Utility function to clear cache (useful for debugging)
export function clearApiCache(): void {
  cache.clear()
}

// Get Pokemon types for filtering
export async function getPokemonTypes(): Promise<string[]> {
  try {
    const url = `${POKEAPI_BASE_URL}/type`
    const data = await fetchWithCache<{ results: Array<{ name: string }> }>(url)
    return data.results.map(type => type.name)
  } catch (error) {
    console.error('Get types error:', error)
    return []
  }
}
