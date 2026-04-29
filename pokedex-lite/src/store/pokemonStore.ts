import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { FavoritePokemon, SearchFilters } from '../types/pokemon'

interface PokemonStore {
  // Favorites state
  favorites: FavoritePokemon[]
  favoriteCount: number
  
  // Search and filter state - SINGLE SOURCE OF TRUTH
  searchQuery: string
  selectedType: string | null
  showFavoritesOnly: boolean
  currentPage: number
  
  // UI state
  selectedPokemonId: number | null
  sidebarOpen: boolean
  
  // Actions
  addFavorite: (pokemon: FavoritePokemon) => void
  removeFavorite: (pokemonId: number) => void
  toggleFavorite: (pokemon: FavoritePokemon) => void
  clearFavorites: () => void
  
  // Filter and pagination actions
  setSearchQuery: (query: string) => void
  setSelectedType: (type: string | null) => void
  toggleShowFavoritesOnly: () => void
  setCurrentPage: (page: number) => void
  nextPage: () => void
  previousPage: () => void
  resetAll: () => void
  
  // UI actions
  setSelectedPokemonId: (id: number | null) => void
  toggleSidebar: () => void
  
  // Getters
  isFavorite: (pokemonId: number) => boolean
  getFilters: () => SearchFilters
}

export const usePokemonStore = create<PokemonStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        favorites: [],
        favoriteCount: 0,
        searchQuery: '',
        selectedType: null,
        showFavoritesOnly: false,
        currentPage: 1,
        selectedPokemonId: null,
        sidebarOpen: false,

        // Favorites actions
        addFavorite: (pokemon) => {
          set((state) => {
            // Don't add if already exists
            if (state.favorites.some(fav => fav.id === pokemon.id)) {
              return state
            }

            const newFavorites = [...state.favorites, pokemon]
            return {
              favorites: newFavorites,
              favoriteCount: newFavorites.length
            }
          })
        },

        removeFavorite: (pokemonId) => {
          set((state) => {
            const newFavorites = state.favorites.filter(fav => fav.id !== pokemonId)
            return {
              favorites: newFavorites,
              favoriteCount: newFavorites.length
            }
          })
        },

        toggleFavorite: (pokemon) => {
          const { isFavorite } = get()
          if (isFavorite(pokemon.id)) {
            get().removeFavorite(pokemon.id)
          } else {
            get().addFavorite(pokemon)
          }
        },

        clearFavorites: () => {
          set({ favorites: [], favoriteCount: 0 })
        },

        // Search and filter actions
        setSearchQuery: (query) => {
          set({ searchQuery: query, currentPage: 1 })
        },

        setSelectedType: (type) => {
          set({ selectedType: type, currentPage: 1 })
        },

        toggleShowFavoritesOnly: () => {
          set((state) => ({ showFavoritesOnly: !state.showFavoritesOnly, currentPage: 1 }))
        },

        // Pagination actions
        setCurrentPage: (page) => {
          set({ currentPage: page })
        },

        nextPage: () => {
          set((state) => ({ 
            currentPage: Math.min(state.currentPage + 1, 100) // Cap at reasonable max
          }))
        },

        previousPage: () => {
          set((state) => ({ currentPage: Math.max(1, state.currentPage - 1) }))
        },

        resetAll: () => {
          set({
            searchQuery: '',
            selectedType: null,
            showFavoritesOnly: false,
            currentPage: 1
          })
        },

        // UI actions
        setSelectedPokemonId: (id) => {
          set({ selectedPokemonId: id })
        },

        toggleSidebar: () => {
          set((state) => ({ sidebarOpen: !state.sidebarOpen }))
        },

        // Getters
        isFavorite: (pokemonId) => {
          return get().favorites.some(fav => fav.id === pokemonId)
        },

        getFilters: () => {
          const state = get()
          return {
            query: state.searchQuery,
            type: state.selectedType,
            favoritesOnly: state.showFavoritesOnly
          }
        }
      }),
      {
        name: 'pokemon-store-storage',
        // Only persist favorites and filters
        partialize: (state) => ({
          favorites: state.favorites,
          favoriteCount: state.favoriteCount,
          searchQuery: state.searchQuery,
          selectedType: state.selectedType,
          showFavoritesOnly: state.showFavoritesOnly
        })
      }
    ),
    {
      name: 'pokemon-store'
    }
  )
)
