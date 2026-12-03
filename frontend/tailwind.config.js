/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'forest-green': '#173D32',
        'deep-green': '#102A23',
        'ivory': '#F8F6EF',
        'champagne': '#C5A46D',
        'charcoal': '#202522',
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
