import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F2EA',
        bone: '#EDE6DA',
        sand: '#D8CBB8',
        clay: '#B99E7E',
        gold: '#C9A227',
        charcoal: '#1C1B19',
        graphite: '#2E2D2A',
        smoke: '#6E6A62',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.32em',
      },
    },
  },
  plugins: [],
};

export default config;
