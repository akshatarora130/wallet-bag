/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,ts,jsx,tsx}', './src/**/*.html'],
  theme: {
    extend: {
      colors: {
        'wallet-bag': {
          teal: '#20B2AA',
          'teal-dark': '#1A9B95',
          'teal-light': '#26D1C7',
          'teal-50': '#E6FFFE',
          'teal-100': '#B2FFFF',
          'teal-200': '#7FFFFF',
          'teal-300': '#4DFFFF',
          'teal-400': '#1AFFFF',
          'teal-500': '#20B2AA',
          'teal-600': '#1A9B95',
          'teal-700': '#14807B',
          'teal-800': '#0E6662',
          'teal-900': '#084B48',
        },
        primary: {
          500: '#20B2AA',
          600: '#1A9B95',
          700: '#14807B',
        },
      },
    },
  },
  plugins: [],
};
