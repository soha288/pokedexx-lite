import { useState, useEffect, useCallback } from 'react'
import type { FavoritePokemon, PokemonListItem } from '../types/pokemon'

const FAVORITES_KEY = 'pokemon-favorites'

interface UseFavoritesReturn {
  favorites: FavoritePokemon[]
  isFavorite: (pokemonId: number) => boolean
  addFavorite: (pokemon: PokemonListItem) => void
  removeFavorite: (pokemonId: number) => void
  toggleFavorite: (pokemon: PokemonListItem) => void
  clearFavorites: () => void
  favoriteCount: number
}

export function useFavorites(): UseFavoritesReturn {
  const [favorites, setFavorites] = useState<FavoritePokemon[]>([])

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        // Validate that it's an array of favorites
        if (Array.isArray(parsed)) {
          setFavorites(parsed)
        }
      }
    } catch (error) {
      console.error('Failed to load favorites from localStorage:', error)
      // Clear corrupted data
      localStorage.removeItem(FAVORITES_KEY)
    }
  }, [])

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
    } catch (error) {
      console.error('Failed to save favorites to localStorage:', error)
    }
  }, [favorites])

  // Check if a Pokemon is in favorites
  const isFavorite = useCallback((pokemonId: number): boolean => {
    return favorites.some(fav => fav.id === pokemonId)
  }, [favorites])

  // Add a Pokemon to favorites
  const addFavorite = useCallback((pokemon: PokemonListItem) => {
    setFavorites(prev => {
      // Don't add if already in favorites
      if (prev.some(fav => fav.id === pokemon.id)) {
        return prev
      }

      const newFavorite: FavoritePokemon = {
        id: pokemon.id,
        name: pokemon.name,
        imageUrl: pokemon.imageUrl,
        addedAt: new Date().toISOString()
      }

      return [...prev, newFavorite]
    })
  }, [])

  // Remove a Pokemon from favorites
  const removeFavorite = useCallback((pokemonId: number) => {
    setFavorites(prev => prev.filter(fav => fav.id !== pokemonId))
  }, [])

  // Toggle favorite status
  const toggleFavorite = useCallback((pokemon: PokemonListItem) => {
    if (isFavorite(pokemon.id)) {
      removeFavorite(pokemon.id)
    } else {
      addFavorite(pokemon)
    }
  }, [isFavorite, addFavorite, removeFavorite])

  // Clear all favorites
  const clearFavorites = useCallback(() => {
    setFavorites([])
    try {
      localStorage.removeItem(FAVORITES_KEY)
    } catch (error) {
      console.error('Failed to clear favorites from localStorage:', error)
    }
  }, [])

  return {
    favorites,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
    favoriteCount: favorites.length
  }
}
