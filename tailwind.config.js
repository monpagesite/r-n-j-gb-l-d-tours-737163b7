/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A5F4E',
        secondary: '#D4A574',
        accent: '#E8763B',
        background: '#FAF8F5',
        surface: '#F0EDE8',
        text: '#1A1A1A',
        'text-muted': '#6B6B6B',
        border: '#E0DDD8',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
      lineHeight: {
        tight: '1.15',
      },
    },
  },
  plugins: [],
}
