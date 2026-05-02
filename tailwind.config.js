/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#0033a0',
          700: '#1d4ed8',
        },
        secondary: {
          500: '#8b5cf6',
          600: '#e31837',
        },
        blue: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#bce0ff',
          300: '#8ec8ff',
          400: '#5aa7ff',
          500: '#0047b3',
          600: '#0033a0',
          700: '#00267c',
          800: '#001b59',
          900: '#00113b',
          950: '#000824',
        },
        purple: {
          50: '#ffeef0',
          100: '#ffdadf',
          200: '#ffb3bd',
          300: '#ff8293',
          400: '#ff4d64',
          500: '#ff1a38',
          600: '#e31837',
          700: '#bd0f27',
          800: '#91081a',
          900: '#6b000d',
          950: '#3b0004',
        },
        pink: {
          50: '#ffeef0',
          100: '#ffdadf',
          200: '#ffb3bd',
          300: '#ff8293',
          400: '#ff4d64',
          500: '#ff1a38',
          600: '#e31837',
          700: '#bd0f27',
          800: '#91081a',
          900: '#6b000d',
          950: '#3b0004',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
