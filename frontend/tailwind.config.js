/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#050505',
          paper: '#0A0A0A',
          subtle: '#121212',
        },
        primary: {
          DEFAULT: '#7c3aed',
          hover: '#6d28d9',
          foreground: '#ffffff',
        },
        accent: {
          cyan: '#06b6d4',
          pink: '#ec4899',
          amber: '#f59e0b',
        },
        border: {
          DEFAULT: '#27272a',
          active: '#3f3f46',
        },
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        lg: '1rem',
        xl: '1.5rem',
        '2xl': '2rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}