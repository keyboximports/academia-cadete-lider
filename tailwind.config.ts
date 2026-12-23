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
      fontSize: {
        cartel: ['clamp(5rem, 12.5vw, 11.5rem)', '0.94'],
        titulo: ['clamp(3rem, 6.5vw, 5.75rem)', '1'],
        cifra: ['clamp(3rem, 5vw, 4.5rem)', '1'],
      },
    },
  },
  plugins: [],
} satisfies Config
