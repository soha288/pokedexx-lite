import { useState, useEffect, useCallback } from 'react'
import type { PokemonListItem, PokemonResponse } from '../types/pokemon'
import {
  getPokemonList,
  getPokemonDetails,
  searchPokemon,
  getPokemonByType,
  getPokemonTypes
} from '../services/api'
import { usePokemonStore } from '../store/pokemonStore'

interface UsePokemonReturn {
  pokemon: PokemonListItem[]
  loading: boolean
  error: string | null
  totalPages: number
  totalCount: number
  hasNextPage: boolean
  hasPreviousPage: boolean
  availableTypes: string[]
  selectedPokemon: PokemonResponse | null
  selectedPokemonLoading: boolean
  selectedPokemonError: string | null
  
  // Actions
  selectPokemon: (nameOrId: string | number) => void
  clearSelectedPokemon: () => void
  refresh: () => void
}

const ITEMS_PER_PAGE = 50

export function usePokemon(): UsePokemonReturn {
  const [pokemon, setPokemon] = useState<PokemonListItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalCount, setTotalCount] = useState(0)
  const [availableTypes, setAvailableTypes] = useState<string[]>([])
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonResponse | null>(null)
  const [selectedPokemonLoading, setSelectedPokemonLoading] = useState(false)
  const [selectedPokemonError, setSelectedPokemonError] = useState<string | null>(null)

  // Get filters and pagination from store - READ ONLY
  const { searchQuery, selectedType, showFavoritesOnly, currentPage } = usePokemonStore()

  // Calculate pagination values
  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE)
  const hasNextPage = currentPage < totalPages
  const hasPreviousPage = currentPage > 1

  // Load available types on mount
  useEffect(() => {
    const loadTypes = async () => {
      try {
        const types = await getPokemonTypes()
        setAvailableTypes(types)
      } catch (err) {
        console.error('Failed to load types:', err)
      }
    }
    loadTypes()
  }, [])

  // Load Pokemon data - PURE DATA FETCHING
  const loadPokemon = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      let result: PokemonListItem[] = []
      
      if (searchQuery) {
        // Search by name
        result = await searchPokemon(searchQuery)
        setTotalCount(result.length)
      } else if (selectedType) {
        // Filter by type
        result = await getPokemonByType(selectedType)
        setTotalCount(result.length)
      } else {
        // Load paginated list
        const offset = (currentPage - 1) * ITEMS_PER_PAGE
        const response = await getPokemonList(offset, ITEMS_PER_PAGE)
        result = response.pokemon
        setTotalCount(response.totalCount)
      }
      
      // Apply favorites filter if needed
      if (showFavoritesOnly) {
        const { favorites } = usePokemonStore.getState()
        result = result.filter(p => favorites.some(f => f.id === p.id))
      }
      
      setPokemon(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load Pokemon')
      setPokemon([])
    } finally {
      setLoading(false)
    }
  }, [currentPage, searchQuery, selectedType, showFavoritesOnly])

  // Load Pokemon when dependencies change
  useEffect(() => {
    loadPokemon()
  }, [loadPokemon])

  // Load selected Pokemon details
  const selectPokemon = useCallback(async (nameOrId: string | number) => {
    setSelectedPokemonLoading(true)
    setSelectedPokemonError(null)
    
    try {
      const pokemon = await getPokemonDetails(nameOrId)
      setSelectedPokemon(pokemon)
    } catch (err) {
      setSelectedPokemonError(err instanceof Error ? err.message : 'Failed to load Pokemon details')
      setSelectedPokemon(null)
    } finally {
      setSelectedPokemonLoading(false)
    }
  }, [])

  
  // Utility actions
  const clearSelectedPokemon = useCallback(() => {
    setSelectedPokemon(null)
    setSelectedPokemonError(null)
  }, [])

  const refresh = useCallback(() => {
    loadPokemon()
  }, [loadPokemon])

  return {
    pokemon,
    loading,
    error,
    totalPages,
    totalCount,
    hasNextPage,
    hasPreviousPage,
    availableTypes,
    selectedPokemon,
    selectedPokemonLoading,
    selectedPokemonError,
    selectPokemon,
    clearSelectedPokemon,
    refresh
  }
}
