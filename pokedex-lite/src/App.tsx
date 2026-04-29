import { Layout } from './components/layout'
import { FilterToolbar, PokemonGrid, FavoritesSection, PokemonDetailModal } from './components/pokemon'
import { Pagination } from './components/ui'
import { usePokemon } from './hooks/usePokemon'
import { usePokemonStore } from './store/pokemonStore'

function App() {
  // Data fetching only
  const { 
    availableTypes, 
    totalCount, 
    pokemon,
    loading,
    error,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    selectedPokemon,
    selectedPokemonLoading,
    selectPokemon,
    clearSelectedPokemon
  } = usePokemon()
  
  // All state and actions from store
  const { 
    setSearchQuery, 
    showFavoritesOnly, 
    toggleShowFavoritesOnly,
    currentPage,
    setCurrentPage,
    resetAll
  } = usePokemonStore()

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleToggleFavorites = () => {
    toggleShowFavoritesOnly()
  }

  
  const handleClearFilters = () => {
    resetAll()
  }

  return (
    <Layout
      onSearch={handleSearch}
      onToggleFavorites={handleToggleFavorites}
      showFavoritesOnly={showFavoritesOnly}
    >
      <div className="space-y-6">
        {/* Filter Toolbar */}
        <FilterToolbar
          availableTypes={availableTypes}
          onClearFilters={handleClearFilters}
          totalCount={totalCount}
          filteredCount={pokemon.length}
        />

        {/* Error State */}
        {error && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
              <span className="text-2xl">⚠️</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Something went wrong</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-4">
              {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Reload Page
            </button>
          </div>
        )}

        {/* Main Content */}
        {!error && (showFavoritesOnly ? (
          <FavoritesSection
            allPokemon={pokemon}
            onPokemonClick={(p) => selectPokemon(p.id)}
          />
        ) : (
          <>
            <PokemonGrid
              pokemon={pokemon}
              loading={loading}
              onPokemonClick={(p) => selectPokemon(p.id)}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  hasNextPage={hasNextPage}
                  hasPreviousPage={hasPreviousPage}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </>
        ))}

        {/* Pokemon Detail Modal */}
        <PokemonDetailModal
          pokemon={selectedPokemon}
          isOpen={!!selectedPokemon}
          onClose={clearSelectedPokemon}
          loading={selectedPokemonLoading}
        />
      </div>
    </Layout>
  )
}

export default App
