import { useState } from 'react'
import { Heart, Weight, Ruler, Zap } from 'lucide-react'
import { Modal, Button, Spinner } from '../ui'
import { usePokemonStore } from '../../store/pokemonStore'
import type { PokemonResponse } from '../../types/pokemon'
import { getTypeColor, formatTypeName, getDominantTypeColor } from '../../utils/pokemonTypes'
import { cn } from '../../utils/cn'

interface PokemonDetailModalProps {
  pokemon: PokemonResponse | null
  isOpen: boolean
  onClose: () => void
  loading?: boolean
}

export default function PokemonDetailModal({ 
  pokemon, 
  isOpen, 
  onClose, 
  loading = false 
}: PokemonDetailModalProps) {
  const { isFavorite, toggleFavorite } = usePokemonStore()
  const [imageError, setImageError] = useState(false)

  if (!isOpen) return null

  const handleFavoriteClick = () => {
    if (pokemon) {
      const pokemonListItem = {
        id: pokemon.id,
        name: pokemon.name,
        url: `https://pokeapi.co/api/v2/pokemon/${pokemon.id}/`,
        types: pokemon.types.map(t => t.type.name),
        imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`,
        addedAt: new Date().toISOString()
      }
      toggleFavorite(pokemonListItem)
    }
  }

  const formatHeight = (height: number) => {
    const meters = height / 10
    const feet = Math.floor(meters * 3.28084)
    const inches = Math.round((meters * 3.28084 - feet) * 12)
    return `${meters}m (${feet}'${inches}")`
  }

  const formatWeight = (weight: number) => {
    const kg = weight / 10
    const lbs = Math.round(kg * 2.20462)
    return `${kg}kg (${lbs}lbs)`
  }

  const getStatColor = (statName: string) => {
    const colors: Record<string, string> = {
      hp: 'bg-red-500',
      attack: 'bg-orange-500',
      defense: 'bg-blue-500',
      'special-attack': 'bg-purple-500',
      'special-defense': 'bg-green-500',
      speed: 'bg-yellow-500'
    }
    return colors[statName] || 'bg-gray-500'
  }

  const getStatLabel = (statName: string) => {
    const labels: Record<string, string> = {
      hp: 'HP',
      attack: 'Attack',
      defense: 'Defense',
      'special-attack': 'Sp. Atk',
      'special-defense': 'Sp. Def',
      speed: 'Speed'
    }
    return labels[statName] || statName
  }

  if (loading) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <div className="flex items-center justify-center py-12">
          <Spinner size="lg" />
        </div>
      </Modal>
    )
  }

  if (!pokemon) return null

  const dominantColor = getDominantTypeColor(pokemon.types.map(t => t.type.name))
  const favorite = isFavorite(pokemon.id)

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      size="lg"
      title={pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
    >
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold text-gray-900 capitalize">
              {pokemon.name}
            </div>
            <div className="text-lg text-gray-500">
              #{String(pokemon.id).padStart(3, '0')}
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleFavoriteClick}
            className={cn(
              "p-2 transition-all duration-200",
              favorite && "text-red-500"
            )}
          >
            <Heart 
              className={cn(
                "h-5 w-5",
                favorite && "fill-current"
              )}
            />
          </Button>
        </div>

        {/* Main Content */}
        <div className="space-y-6 lg:space-y-8">
          {/* Image Section */}
          <div className="flex flex-col items-center space-y-4">
            <div 
              className={cn(
                "w-full max-w-sm aspect-square rounded-2xl flex items-center justify-center p-8",
                "bg-gradient-to-br from-gray-50 to-gray-100"
              )}
              style={{
                background: `linear-gradient(135deg, ${dominantColor.light.replace('bg-', '#').replace('-100', '50')} 0%, ${dominantColor.light.replace('bg-', '#').replace('-100', '100')} 100%)`
              }}
            >
              {!imageError ? (
                <img
                  src={pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default}
                  alt={pokemon.name}
                  onError={() => setImageError(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-center">
                  <div className="w-24 h-24 bg-gray-200 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <span className="text-4xl">?</span>
                  </div>
                  <p className="text-gray-500">Image not available</p>
                </div>
              )}
            </div>

            {/* Type Badges */}
            <div className="flex flex-wrap justify-center gap-2">
              {pokemon.types.map((type) => {
                const colors = getTypeColor(type.type.name)
                return (
                  <span
                    key={type.type.name}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium",
                      colors.bg,
                      "text-white"
                    )}
                  >
                    {formatTypeName(type.type.name)}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Ruler className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Height</div>
                  <div className="font-medium">{formatHeight(pokemon.height)}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Weight className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Weight</div>
                  <div className="font-medium">{formatWeight(pokemon.weight)}</div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">Base Stats</h3>
              <div className="space-y-2">
                {pokemon.stats.map((stat) => (
                  <div key={stat.stat.name} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{getStatLabel(stat.stat.name)}</span>
                      <span className="text-gray-600">{stat.base_stat}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={cn(
                          "h-2 rounded-full transition-all duration-500",
                          getStatColor(stat.stat.name)
                        )}
                        style={{ width: `${Math.min((stat.base_stat / 255) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Abilities */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">Abilities</h3>
              <div className="space-y-2">
                {pokemon.abilities.map((ability) => (
                  <div key={ability.ability.name} className="flex items-center space-x-2">
                    <Zap className="h-4 w-4 text-yellow-500" />
                    <span className="capitalize text-sm">
                      {ability.ability.name.replace('-', ' ')}
                      {ability.is_hidden && (
                        <span className="text-gray-500 ml-1">(Hidden)</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Base Experience */}
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-sm text-blue-800">
                <span className="font-medium">Base Experience:</span> {pokemon.base_experience}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}
