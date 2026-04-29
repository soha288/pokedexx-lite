import { useState } from 'react'
import { Heart, Info } from 'lucide-react'
import { Card, Button, Spinner } from '../ui'
import { usePokemonStore } from '../../store/pokemonStore'
import type { PokemonListItem } from '../../types/pokemon'
import { getTypeColor, formatTypeName, getDominantTypeColor } from '../../utils/pokemonTypes'
import { cn } from '../../utils/cn'

interface PokemonCardProps {
  pokemon: PokemonListItem
  onClick?: (pokemon: PokemonListItem) => void
  showFavoriteButton?: boolean
  loading?: boolean
  className?: string
}

export default function PokemonCard({ 
  pokemon, 
  onClick, 
  showFavoriteButton = true,
  loading = false,
  className 
}: PokemonCardProps) {
  const { isFavorite, toggleFavorite } = usePokemonStore()
  const [imageError, setImageError] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation() // Prevent card click
    const favoritePokemon = {
      ...pokemon,
      addedAt: new Date().toISOString()
    }
    toggleFavorite(favoritePokemon)
  }

  const handleCardClick = () => {
    if (onClick && !loading) {
      onClick(pokemon)
    }
  }

  const dominantColor = getDominantTypeColor(pokemon.types)

  if (loading) {
    return (
      <Card className={cn("aspect-square", className)}>
        <div className="flex flex-col items-center justify-center h-full space-y-4">
          <div className="w-20 h-20 bg-gray-200 rounded-lg animate-pulse" />
          <div className="w-3/4 h-4 bg-gray-200 rounded animate-pulse" />
          <div className="flex gap-2">
            <div className="w-12 h-6 bg-gray-200 rounded-full animate-pulse" />
            <div className="w-12 h-6 bg-gray-200 rounded-full animate-pulse" />
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card
      hover
      interactive={!!onClick}
      onClick={handleCardClick}
      className={cn(
        "group relative overflow-hidden transition-all duration-300",
        "aspect-square flex flex-col",
        className
      )}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleCardClick()
        }
      } : undefined}
      aria-label={`${pokemon.name} ${pokemon.types.join(' and ')} type Pokémon`}
    >
      {/* Background gradient based on primary type */}
      <div 
        className={cn(
          "absolute inset-0 opacity-5 transition-opacity duration-300",
          "group-hover:opacity-10"
        )}
        style={{
          background: `linear-gradient(135deg, ${dominantColor.bg.replace('bg-', '#').replace('-500', '400')} 0%, ${dominantColor.bg.replace('bg-', '#').replace('-500', '600')} 100%)`
        }}
      />

      {/* Card Content */}
      <div className="relative flex flex-col h-full p-3">
        
        {/* Header with ID and Favorite */}
        <div className="flex items-start justify-between mb-2">
          <span className="text-xs font-medium text-gray-500">
            #{String(pokemon.id).padStart(3, '0')}
          </span>
          
          {showFavoriteButton && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleFavoriteClick}
              className={cn(
                "p-1 transition-all duration-200",
                "opacity-0 group-hover:opacity-100",
                isFavorite(pokemon.id) && "opacity-100"
              )}
            >
              <Heart 
                className={cn(
                  "h-3 w-3 transition-all duration-200",
                  isFavorite(pokemon.id) 
                    ? "fill-red-500 text-red-500 scale-110" 
                    : "text-gray-400 hover:text-red-500"
                )}
              />
            </Button>
          )}
        </div>

        {/* Pokemon Image */}
        <div className="flex items-center justify-center mb-2">
          <div className="relative">
            {imageLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Spinner size="sm" />
              </div>
            )}
            
            {!imageError ? (
              <img
                src={pokemon.imageUrl}
                alt={pokemon.name}
                onLoad={() => setImageLoading(false)}
                onError={() => {
                  setImageError(true)
                  setImageLoading(false)
                }}
                className={cn(
                  "w-16 h-16 object-contain transition-transform duration-300",
                  "group-hover:scale-110",
                  imageLoading && "opacity-0"
                )}
              />
            ) : (
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-400 text-xl">?</span>
              </div>
            )}
          </div>
        </div>

        {/* Pokemon Info */}
        <div className="flex-1 flex flex-col justify-end space-y-1">
          {/* Name */}
          <h3 className="font-bold text-gray-900 text-center capitalize text-xs leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
            {pokemon.name}
          </h3>

          {/* Type Badges */}
          <div className="flex flex-wrap gap-1 justify-center">
            {pokemon.types.length > 0 ? (
              pokemon.types.map((type) => {
                const colors = getTypeColor(type)
                return (
                  <span
                    key={type}
                    className={cn(
                      "px-1.5 py-0.5 rounded-full text-xs font-medium",
                      colors.bg,
                      "text-white"
                    )}
                  >
                    {formatTypeName(type)}
                  </span>
                )
              })
            ) : (
              <div className="w-8 h-4 bg-gray-200 rounded-full animate-pulse" />
            )}
          </div>
        </div>

        {/* Hover overlay for details */}
        {onClick && (
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="bg-white rounded-lg p-2 shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
              <Info className="h-4 w-4 text-gray-700" />
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
