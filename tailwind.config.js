/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        carmen: ['var(--font-carmen)', 'sans-serif'],
        nexa: ['var(--font-nexa)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

