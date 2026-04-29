import { Heart, Star } from 'lucide-react'
import { Card, Button } from '../ui'
import { usePokemonStore } from '../../store/pokemonStore'
import PokemonCard from './PokemonCard'
import type { PokemonListItem } from '../../types/pokemon'
import { cn } from '../../utils/cn'

interface FavoritesSectionProps {
  allPokemon: PokemonListItem[]
  onPokemonClick?: (pokemon: PokemonListItem) => void
  className?: string
}

export default function FavoritesSection({ 
  allPokemon, 
  onPokemonClick,
  className 
}: FavoritesSectionProps) {
  const { favorites, clearFavorites } = usePokemonStore()

  // Filter all Pokemon to get only favorites with full data
  const favoritePokemon = allPokemon.filter(p => 
    favorites.some(fav => fav.id === p.id)
  )

  const hasFavorites = favoritePokemon.length > 0

  return (
    <div className={cn("space-y-6", className)}>
      {/* Favorites Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <div className="p-3 bg-red-100 rounded-full">
            <Heart className="h-6 w-6 text-red-500 fill-current" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">My Favorites</h2>
            <p className="text-gray-600">
              {hasFavorites 
                ? `${favoritePokemon.length} Pokémon in your collection`
                : 'Start building your dream team'
              }
            </p>
          </div>
        </div>

        {/* Clear Favorites Button */}
        {hasFavorites && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFavorites}
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            Clear All Favorites
          </Button>
        )}
      </div>

      {/* Favorites Grid */}
      {hasFavorites ? (
        <div className="space-y-4">
          {/* Special favorites grid with enhanced styling */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {favoritePokemon.map((pokemon) => (
              <div key={pokemon.id} className="relative">
                {/* Favorite indicator */}
                <div className="absolute -top-2 -right-2 z-10">
                  <div className="bg-red-500 text-white rounded-full p-1.5 shadow-lg">
                    <Star className="h-3 w-3 fill-current" />
                  </div>
                </div>
                
                <PokemonCard
                  pokemon={pokemon}
                  onClick={onPokemonClick}
                  showFavoriteButton={false} // Hide since this is favorites view
                />
              </div>
            ))}
          </div>

          {/* Collection Stats */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">{favoritePokemon.length}</div>
              <div className="text-sm text-gray-600">Total Favorites</div>
            </Card>
            
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">
                {new Set(favoritePokemon.flatMap(p => p.types)).size}
              </div>
              <div className="text-sm text-gray-600">Unique Types</div>
            </Card>
            
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">
                {Math.round(favoritePokemon.reduce((sum, p) => sum + p.id, 0) / favoritePokemon.length)}
              </div>
              <div className="text-sm text-gray-600">Avg. Pokédex #</div>
            </Card>
          </div>
        </div>
      ) : (
        /* Empty State */
        <Card className="p-8 text-center">
          <div className="space-y-6">
            <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto flex items-center justify-center">
              <Heart className="h-10 w-10 text-gray-400" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">No favorites yet</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Start exploring and add Pokémon to your favorites! Click the heart icon on any Pokémon card to build your collection.
              </p>
            </div>

            {/* Quick tips */}
            <div className="bg-blue-50 rounded-lg p-4 text-left max-w-sm mx-auto">
              <h4 className="font-medium text-blue-900 mb-2">💡 Quick Tips:</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Click the heart icon on any Pokémon</li>
                <li>• Favorites are saved automatically</li>
                <li>• Access them anytime from the header</li>
                <li>• Build your dream team!</li>
              </ul>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
