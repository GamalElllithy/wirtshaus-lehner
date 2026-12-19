/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F3EFE5',
        'ivory-dim': '#E7E1D3',
        forest: '#24392F',
        'forest-deep': '#1B2B22',
        oxblood: '#762F2D',
        'oxblood-light': '#8C3A37',
        brass: '#AD9163',
        charcoal: '#24231F',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      letterSpacing: { wide2: '0.22em', wide3: '0.3em' },
    },
  },
  plugins: [],
}
