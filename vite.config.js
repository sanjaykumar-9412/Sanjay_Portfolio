import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'



export default defineConfig({
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Graphik', 'sans-serif'],
        'serif': ['Merriweather', 'serif'],
        'lato': ['Lato', 'sans-serif']
      },
    },
  },

  plugins: [
    tailwindcss(),
  ],
})