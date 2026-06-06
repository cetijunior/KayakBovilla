import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // This was the one complaining!
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})