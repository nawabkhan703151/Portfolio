/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-slow': 'pulse 2s ease-in-out infinite',
      },
      colors: {
        'dark-bg': '#0f172a',
        'light-bg': '#f8fafc',
      }
    },
  },
  plugins: [],
}