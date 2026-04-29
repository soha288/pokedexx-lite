import { useState } from 'react'
import { Search, Heart, Menu, X } from 'lucide-react'
import { Button } from '../ui'
import { usePokemonStore } from '../../store/pokemonStore'
import { cn } from '../../utils/cn'

interface HeaderProps {
  onSearch: (query: string) => void
  onToggleFavorites: () => void
  showFavoritesOnly: boolean
  mobileMenuOpen: boolean
  onToggleMobileMenu: () => void
}

export default function Header({ 
  onSearch, 
  onToggleFavorites, 
  showFavoritesOnly,
  mobileMenuOpen,
  onToggleMobileMenu 
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const { favoriteCount } = usePokemonStore()

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    onSearch(query)
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">PK</span>
                </div>
                <h1 className="text-xl font-bold text-gray-900">Pokédex Lite</h1>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search Bar */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search Pokémon..."
                className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Favorites Toggle */}
            <Button
              variant={showFavoritesOnly ? "primary" : "ghost"}
              onClick={onToggleFavorites}
              className="flex items-center space-x-2"
            >
              <Heart className={cn("h-4 w-4", showFavoritesOnly && "fill-current")} />
              <span className="hidden lg:inline">Favorites</span>
              {favoriteCount > 0 && (
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">
                  {favoriteCount}
                </span>
              )}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleMobileMenu}
              className="p-2"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="space-y-4">
              {/* Mobile Search */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search Pokémon..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Mobile Favorites Toggle */}
              <Button
                variant={showFavoritesOnly ? "primary" : "ghost"}
                onClick={onToggleFavorites}
                className="w-full flex items-center justify-center space-x-2"
              >
                <Heart className={cn("h-4 w-4", showFavoritesOnly && "fill-current")} />
                <span>Favorites</span>
                {favoriteCount > 0 && (
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">
                    {favoriteCount}
                  </span>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
