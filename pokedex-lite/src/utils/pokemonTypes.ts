// Pokemon type color mapping for dynamic theming
export const POKEMON_TYPE_COLORS = {
  normal: {
    bg: 'bg-gray-500',
    text: 'text-gray-500',
    light: 'bg-gray-100',
    border: 'border-gray-500'
  },
  fire: {
    bg: 'bg-red-500',
    text: 'text-red-500',
    light: 'bg-red-100',
    border: 'border-red-500'
  },
  water: {
    bg: 'bg-blue-500',
    text: 'text-blue-500',
    light: 'bg-blue-100',
    border: 'border-blue-500'
  },
  electric: {
    bg: 'bg-yellow-500',
    text: 'text-yellow-500',
    light: 'bg-yellow-100',
    border: 'border-yellow-500'
  },
  grass: {
    bg: 'bg-green-500',
    text: 'text-green-500',
    light: 'bg-green-100',
    border: 'border-green-500'
  },
  ice: {
    bg: 'bg-cyan-500',
    text: 'text-cyan-500',
    light: 'bg-cyan-100',
    border: 'border-cyan-500'
  },
  fighting: {
    bg: 'bg-orange-600',
    text: 'text-orange-600',
    light: 'bg-orange-100',
    border: 'border-orange-600'
  },
  poison: {
    bg: 'bg-purple-500',
    text: 'text-purple-500',
    light: 'bg-purple-100',
    border: 'border-purple-500'
  },
  ground: {
    bg: 'bg-amber-600',
    text: 'text-amber-600',
    light: 'bg-amber-100',
    border: 'border-amber-600'
  },
  flying: {
    bg: 'bg-indigo-400',
    text: 'text-indigo-400',
    light: 'bg-indigo-100',
    border: 'border-indigo-400'
  },
  psychic: {
    bg: 'bg-pink-500',
    text: 'text-pink-500',
    light: 'bg-pink-100',
    border: 'border-pink-500'
  },
  bug: {
    bg: 'bg-lime-500',
    text: 'text-lime-500',
    light: 'bg-lime-100',
    border: 'border-lime-500'
  },
  rock: {
    bg: 'bg-stone-500',
    text: 'text-stone-500',
    light: 'bg-stone-100',
    border: 'border-stone-500'
  },
  ghost: {
    bg: 'bg-violet-600',
    text: 'text-violet-600',
    light: 'bg-violet-100',
    border: 'border-violet-600'
  },
  dragon: {
    bg: 'bg-emerald-600',
    text: 'text-emerald-600',
    light: 'bg-emerald-100',
    border: 'border-emerald-600'
  },
  dark: {
    bg: 'bg-gray-700',
    text: 'text-gray-700',
    light: 'bg-gray-200',
    border: 'border-gray-700'
  },
  steel: {
    bg: 'bg-gray-400',
    text: 'text-gray-400',
    light: 'bg-gray-100',
    border: 'border-gray-400'
  },
  fairy: {
    bg: 'bg-rose-400',
    text: 'text-rose-400',
    light: 'bg-rose-100',
    border: 'border-rose-400'
  }
} as const

export type PokemonType = keyof typeof POKEMON_TYPE_COLORS

// Helper function to get type colors
export function getTypeColor(type: string) {
  return POKEMON_TYPE_COLORS[type as PokemonType] || POKEMON_TYPE_COLORS.normal
}

// Helper function to format type names (capitalize first letter)
export function formatTypeName(type: string): string {
  return type.charAt(0).toUpperCase() + type.slice(1)
}

// Helper function to get gradient background for dual-type Pokemon
export function getTypeGradient(types: string[]): string {
  if (types.length === 0) return 'from-gray-400 to-gray-500'
  if (types.length === 1) {
    const color = getTypeColor(types[0])
    return `from-${color.bg.split('-')[1]}-400 to-${color.bg.split('-')[1]}-500`
  }
  
  const [type1, type2] = types
  const color1 = getTypeColor(type1)
  const color2 = getTypeColor(type2)
  
  return `from-${color1.bg.split('-')[1]}-400 to-${color2.bg.split('-')[1]}-500`
}

// Helper function to get dominant type color
export function getDominantTypeColor(types: string[]) {
  if (types.length === 0) return getTypeColor('normal')
  return getTypeColor(types[0])
}
