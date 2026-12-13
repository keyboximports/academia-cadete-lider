import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // Paleta estricta: se reemplaza la de Tailwind para que no exista ningún otro color.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#ffffff',
      verde: '#1b4d4a',
      arena: '#c9bba0',
      grafito: '#2b2f33',
    },
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
