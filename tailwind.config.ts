import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B0C',
        panel: '#121211',
        panel2: '#15140F',
        cream: '#F2EBDD',
        paper: '#D9D0BF',
        muted: '#A79F8F',
        dim: '#8C8577',
        line: '#2A2824',
        line2: '#34312A',
        line3: '#3A372F',
        brass: '#C9A961',
        brassHi: '#E2C98A',
        hanko: '#B8432F',
        wrong: '#5A3A32',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        jp: ['var(--font-jp)', 'serif'],
      },
      letterSpacing: { label: '0.18em' },
    },
  },
  plugins: [],
} satisfies Config;
