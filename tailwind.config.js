/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#faf8f4',
          100: '#f5f0e8',
          200: '#ebe2d1',
          300: '#dfd0b8',
          400: '#d2bc9d',
          500: '#c5a882',
          600: '#b89467',
          700: '#9a7a54',
          800: '#7c6144',
          900: '#5e4833',
        },
        ink: {
          DEFAULT: '#1a1714',
          light: '#2d2823',
          lighter: '#403933',
        },
        gold: {
          DEFAULT: '#c9a961',
          light: '#d4b876',
          dark: '#b8954c',
          antique: '#a68645',
        },
        charcoal: {
          DEFAULT: '#1c1915',
          light: '#252119',
          dark: '#13110e',
        },
        sepia: {
          DEFAULT: '#2a2419',
          light: '#352d20',
          dark: '#1f1b13',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
