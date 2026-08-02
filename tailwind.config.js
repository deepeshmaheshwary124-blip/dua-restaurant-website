/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          50: '#f6f5f3',
          100: '#e8e6e1',
          200: '#d1cdc4',
          300: '#b0a99b',
          400: '#8a8270',
          500: '#6b6354',
          600: '#534c40',
          700: '#3d372d',
          800: '#2a251e',
          900: '#1a1612',
          950: '#0f0c09',
        },
        cream: {
          50: '#fdfbf6',
          100: '#faf5ea',
          200: '#f4ebd0',
          300: '#ecdab2',
          400: '#e0c288',
          500: '#d4a85f',
        },
        gold: {
          400: '#d4a85f',
          500: '#c6994a',
          600: '#a87a37',
          700: '#8a6128',
        },
        earth: {
          600: '#8b6f47',
          700: '#6b563a',
          800: '#4d3e2a',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        urdu: ['"Noto Nastaliq Urdu"', 'serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4.5s ease-in-out infinite',
        'float-fast': 'float 3.5s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-soft': 'pulse-soft 2.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}
