/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080A09',
        forest: '#101714',
        'forest-deep': '#0B100E',
        gold: '#C9A86A',
        'gold-light': '#D6B678',
        ivory: '#F5F2EB',
        stone: '#A9A499',
        line: 'rgba(201,168,106,0.16)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        luxe: '[0.22,1,0.36,1]',
      },
    },
  },
  plugins: [],
};
