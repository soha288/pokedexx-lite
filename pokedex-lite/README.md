# Pokédex Lite

A modern, responsive Pokédex application built with React, TypeScript, and Tailwind CSS. Browse, search, and filter through 1000+ Pokémon with detailed information and favorites functionality.

## ✨ Features

- 🎯 **Browse 1000+ Pokémon** - Complete Pokédex with pagination
- 🔍 **Smart Search** - Real-time search by Pokémon name
- 🎨 **Type Filtering** - Filter by any of the 18 Pokémon types
- ❤️ **Favorites System** - Save and manage your favorite Pokémon
- 📱 **Mobile Responsive** - Works perfectly on all screen sizes
- ⚡ **Lightning Fast** - Optimized performance and loading states
- 🎭 **Beautiful UI** - Modern design with smooth animations
- ♿ **Accessible** - Full keyboard navigation and screen reader support

## 🚀 Live Demo

[**View Live Demo**](https://pokedex-lite.vercel.app)

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + Line Clamp Plugin
- **State Management**: Zustand with Persistence
- **Icons**: Lucide React
- **Build Tool**: Vite
- **API**: PokéAPI (pokeapi.co)

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/pokedex-lite.git

# Navigate to the project
cd pokedex-lite

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🎮 Usage

### Basic Navigation
- **Browse**: Scroll through Pokémon cards
- **Search**: Use the search bar to find Pokémon by name
- **Filter**: Click type badges to filter by type
- **Favorites**: Click the heart icon to save favorites
- **Details**: Click any Pokémon card to view detailed information

### Keyboard Shortcuts
- **Tab**: Navigate through interactive elements
- **Enter/Space**: Activate buttons and cards
- **Escape**: Close modals

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/            # Base UI components (Button, Modal, etc.)
│   ├── pokemon/        # Pokémon-specific components
│   └── layout/         # Layout components
├── hooks/              # Custom React hooks
├── store/              # Zustand state management
├── services/           # API service functions
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── styles/             # Global styles
```

## 🎯 Key Features Explained

### Smart Filtering
- **Search**: Instant search across all Pokémon names
- **Type Filters**: Click any type badge to filter
- **Combined Filters**: Search + type filtering work together
- **Reset**: One-click reset of all filters

### Pagination System
- **50 Pokémon per page** for optimal performance
- **Smart pagination**: Only shows when needed
- **Arrow navigation**: Previous/Next buttons with bounds checking
- **Page numbers**: Direct page navigation with ellipsis

### Favorites System
- **Persistent Storage**: Favorites saved to localStorage
- **Quick Toggle**: Click heart icon to add/remove
- **Favorites View**: Dedicated section to view favorites
- **Count Badge**: Visual indicator of favorites count

### Responsive Design
- **Mobile**: 2 columns grid with hamburger menu
- **Tablet**: 3-4 columns with touch-friendly UI
- **Desktop**: 5-6 columns with hover effects
- **Adaptive**: Smooth transitions between breakpoints

## 🧪 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint      # Run ESLint
npm run type-check # Run TypeScript compiler
```

### Environment Variables

No environment variables required - uses the public PokéAPI.

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [PokéAPI](https://pokeapi.co/) for providing the Pokémon data
- [Lucide](https://lucide.dev/) for beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS

---

Made with ❤️ by Pokédex Lite Team
