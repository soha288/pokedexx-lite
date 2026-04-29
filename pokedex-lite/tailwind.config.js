/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pokemon type colors for dynamic theming
        fire: { 50: '#fff5f5', 500: '#ef4444', 600: '#dc2626' },
        water: { 50: '#f0f9ff', 500: '#3b82f6', 600: '#2563eb' },
        grass: { 50: '#f0fdf4', 500: '#22c55e', 600: '#16a34a' },
        electric: { 50: '#fefce8', 500: '#eab308', 600: '#ca8a04' },
        psychic: { 50: '#faf5ff', 500: '#a855f7', 600: '#9333ea' },
        ice: { 50: '#f0fafa', 500: '#06b6d4', 600: '#0891b2' },
        dragon: { 50: '#f3f4f6', 500: '#6b7280', 600: '#4b5563' },
        dark: { 50: '#f9fafb', 500: '#374151', 600: '#1f2937' },
        fairy: { 50: '#fdf2f8', 500: '#ec4899', 600: '#db2777' },
        normal: { 50: '#f9fafb', 500: '#6b7280', 600: '#4b5563' },
        fighting: { 50: '#fef2f2', 500: '#f87171', 600: '#ef4444' },
        flying: { 50: '#f0f9ff', 500: '#60a5fa', 600: '#3b82f6' },
        poison: { 50: '#faf5ff', 500: '#c084fc', 600: '#a855f7' },
        ground: { 50: '#fef7ed', 500: '#fb923c', 600: '#f97316' },
        rock: { 50: '#f5f5f4', 500: '#a8a29e', 600: '#78716c' },
        bug: { 50: '#f0fdf4', 500: '#84cc16', 600: '#65a30d' },
        ghost: { 50: '#faf5ff', 500: '#8b5cf6', 600: '#7c3aed' },
        steel: { 50: '#f9fafb', 500: '#9ca3af', 600: '#6b7280' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pokeball-spin': 'spin 1s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/line-clamp'),
  ],
}