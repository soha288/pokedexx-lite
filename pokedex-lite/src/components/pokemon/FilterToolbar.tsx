import { useState } from 'react'
import { Filter, X } from 'lucide-react'
import { Button } from '../ui'
import { usePokemonStore } from '../../store/pokemonStore'
import { getTypeColor, formatTypeName } from '../../utils/pokemonTypes'
import { cn } from '../../utils/cn'

interface FilterToolbarProps {
  availableTypes: string[]
  onClearFilters: () => void
  totalCount: number
  filteredCount: number
}

export default function FilterToolbar({
  availableTypes,
  onClearFilters,
  totalCount,
  filteredCount
}: FilterToolbarProps) {
  const { searchQuery, selectedType, setSelectedType } = usePokemonStore()
  const [showAllTypes, setShowAllTypes] = useState(false)

  // Show first 8 types by default, expandable on mobile
  const displayTypes = showAllTypes ? availableTypes : availableTypes.slice(0, 8)
  const hasActiveFilters = searchQuery || selectedType

  const handleTypeClick = (type: string) => {
    if (selectedType === type) {
      setSelectedType(null)
    } else {
      setSelectedType(type)
    }
  }

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          
          {/* Left side - Type filters */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Type:</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {displayTypes.map((type) => {
                const colors = getTypeColor(type)
                const isActive = selectedType === type
                
                return (
                  <button
                    key={type}
                    onClick={() => handleTypeClick(type)}
                    className={cn(
                      'px-3 py-1 rounded-full text-xs font-medium transition-all duration-200',
                      isActive
                        ? `${colors.bg} text-white ring-2 ring-offset-2 ${colors.border.replace('border', 'ring')}`
                        : `${colors.light} ${colors.text} hover:opacity-80`
                    )}
                  >
                    {formatTypeName(type)}
                  </button>
                )
              })}
              
              {/* Show more/less button for mobile */}
              {availableTypes.length > 8 && (
                <button
                  onClick={() => setShowAllTypes(!showAllTypes)}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                >
                  {showAllTypes ? 'Less' : `+${availableTypes.length - 8}`}
                </button>
              )}
            </div>
          </div>

          {/* Right side - Results count and clear */}
          <div className="flex items-center space-x-4">
            {/* Results count */}
            <div className="text-sm text-gray-600">
              {hasActiveFilters ? (
                <span>
                  <span className="font-medium">{filteredCount}</span> of{' '}
                  <span className="font-medium">{totalCount}</span> results
                </span>
              ) : (
                <span>
                  <span className="font-medium">{totalCount}</span> Pokémon
                </span>
              )}
            </div>

            {/* Clear filters button */}
            <Button
              variant={hasActiveFilters ? "primary" : "ghost"}
              size="sm"
              onClick={onClearFilters}
              className="flex items-center space-x-1"
            >
              <X className="h-3 w-3" />
              <span>Reset</span>
            </Button>
          </div>
        </div>

        {/* Active filters display */}
        {hasActiveFilters && (
          <div className="mt-4 flex flex-wrap gap-2">
            {searchQuery && (
              <div className="inline-flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                <span>Search: "{searchQuery}"</span>
                <button
                  onClick={() => onClearFilters()}
                  className="ml-1 hover:text-blue-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
            
            {selectedType && (
              <div className="inline-flex items-center space-x-1 px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                <span>Type: {formatTypeName(selectedType)}</span>
                <button
                  onClick={() => setSelectedType(null)}
                  className="ml-1 hover:text-gray-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
