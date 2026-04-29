import PokemonCard from './PokemonCard'
import type { PokemonListItem } from '../../types/pokemon'
import { cn } from '../../utils/cn'
import { usePokemonStore } from '../../store/pokemonStore'

interface PokemonGridProps {
  pokemon: PokemonListItem[]
  loading?: boolean
  onPokemonClick?: (pokemon: PokemonListItem) => void
  className?: string
}

export default function PokemonGrid({ 
  pokemon, 
  loading = false, 
  onPokemonClick,
  className 
}: PokemonGridProps) {
  const { searchQuery, selectedType, showFavoritesOnly } = usePokemonStore()

  // Mock Pokemon for loading skeleton
  const mockPokemon: PokemonListItem = {
    id: 0,
    name: 'Loading',
    url: '',
    types: [],
    imageUrl: ''
  }

  if (loading) {

    return (
      <div className={cn("grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4", className)}>
        {Array.from({ length: 20 }).map((_, index) => (
          <PokemonCard 
            key={`skeleton-${index}`} 
            pokemon={mockPokemon}
            loading={true}
          />
        ))}
      </div>
    )
  }

  if (pokemon.length === 0) {
    // Context-aware empty state
    let emptyMessage = "No Pokémon found"
    let emptyDescription = "Try adjusting your search or filters to find the Pokémon you're looking for."
    let emptyIcon = "🔍"

    if (showFavoritesOnly) {
      emptyMessage = "No favorite Pokémon yet"
      emptyDescription = "Start adding Pokémon to your favorites to see them here!"
      emptyIcon = "❤️"
    } else if (searchQuery) {
      emptyMessage = `No Pokémon found for "${searchQuery}"`
      emptyDescription = "Try a different search term or browse all Pokémon."
      emptyIcon = "🔍"
    } else if (selectedType) {
      emptyMessage = `No ${selectedType} type Pokémon found`
      emptyDescription = "Try selecting a different type or browse all Pokémon."
      emptyIcon = "⚡"
    }

    return (
      <div className={cn("text-center py-12", className)}>
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <span className="text-2xl">{emptyIcon}</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">{emptyMessage}</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          {emptyDescription}
        </p>
      </div>
    )
  }

  return (
    <div className={cn("grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4", className)}>
      {pokemon.map((p) => (
        <PokemonCard
          key={p.id}
          pokemon={p}
          onClick={onPokemonClick}
        />
      ))}
    </div>
  )
}
