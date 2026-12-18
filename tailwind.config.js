/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FBFAF6',
        'paper-2': '#F2F0E8',
        ink: '#1A1917',
        'ink-soft': '#57534A',
        'ink-mute': '#7C776C',
        rule: '#DCD6C9',
        green: '#2B4436',
        'green-soft': '#E7EBE4',
        clay: '#8A5A3B',
      },
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'Helvetica Neue', 'Arial', 'sans-serif'],
        serif: ['Spectral', 'Georgia', 'serif'],
      },
      maxWidth: { wrap: '1240px', prose: '720px' },
    },
  },
  plugins: [],
}
