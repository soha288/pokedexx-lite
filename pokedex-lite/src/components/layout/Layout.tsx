import { useState } from 'react'
import Header from './Header'

interface LayoutProps {
  children: React.ReactNode
  onSearch: (query: string) => void
  onToggleFavorites: () => void
  showFavoritesOnly: boolean
}

export default function Layout({ 
  children, 
  onSearch, 
  onToggleFavorites, 
  showFavoritesOnly 
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleToggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onSearch={onSearch}
        onToggleFavorites={onToggleFavorites}
        showFavoritesOnly={showFavoritesOnly}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={handleToggleMobileMenu}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>Pokédex Lite • Built with React & TypeScript</p>
            <p className="mt-1">Data from PokéAPI</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
