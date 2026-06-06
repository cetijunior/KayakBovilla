/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        lake: {
          deep: '#0F766E',    // Deep teal - water depth
          medium: '#14B8A6',  // Medium teal - water surface
          sky: '#38BDF8',     // Bright sky blue - reflection
          light: '#A5F3FC',   // Light cyan - highlights
        },
        nature: {
          green: '#059669',   // Rich forest green
          light: '#10B981',   // Fresh emerald green
        },
        accent: {
          warm: '#F59E0B',    // Warm amber/orange for CTAs
          coral: '#FF6B6B',   // Warm coral accent
        },
        neutral: {
          sand: '#F5F1E8',    // Warm beige - beach/shore
          slate: '#1F2937',   // Dark charcoal - text
          light: '#F9FAFB',   // Almost white
        },
      },
    },
  },
  plugins: [],
}