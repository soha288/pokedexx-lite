// Pokemon type definitions based on PokéAPI response

export type PokemonType = {
  slot: number
  type: {
    name: string
    url: string
  }
}

export type PokemonAbility = {
  ability: {
    name: string
    url: string
  }
  is_hidden: boolean
  slot: number
}

export type PokemonStat = {
  base_stat: number
  effort: number
  stat: {
    name: string
    url: string
  }
}

export type PokemonSprite = {
  front_default: string
  front_shiny: string
  back_default: string
  back_shiny: string
  other?: {
    'official-artwork': {
      front_default: string
      front_shiny: string
    }
  }
}

export type Pokemon = {
  id: number
  name: string
  height: number
  weight: number
  base_experience: number
  order: number
  is_default: boolean
  location_area_encounters: string
  sprites: PokemonSprite
  types: PokemonType[]
  abilities: PokemonAbility[]
  stats: PokemonStat[]
  species: {
    name: string
    url: string
  }
  forms: Array<{
    name: string
    url: string
  }>
  game_indices: Array<{
    game_index: number
    version: {
      name: string
      url: string
    }
  }>
  held_items: any[]
  moves: any[]
  past_types: any[]
}

// Simplified Pokemon for list view
export type PokemonListItem = {
  id: number
  name: string
  url: string
  types: string[]
  imageUrl: string
}

// API response types
export type PokemonListResponse = {
  count: number
  next: string | null
  previous: string | null
  results: Array<{
    name: string
    url: string
  }>
}

export type PokemonResponse = Pokemon

// Type for favorites (stored in localStorage)
export type FavoritePokemon = {
  id: number
  name: string
  imageUrl: string
  addedAt: string
}

// Search and filter types
export type SearchFilters = {
  query: string
  type: string | null
  favoritesOnly: boolean
}

// Pagination types
export type PaginationInfo = {
  currentPage: number
  totalPages: number
  hasNext: boolean
  hasPrevious: boolean
  totalCount: number
}
