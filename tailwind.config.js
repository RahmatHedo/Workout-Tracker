/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: '#121212',
        card: '#1E1E1E',
        primary: '#3B82F6',
        text: '#FFFFFF',
        textSecondary: '#A0A0A0',
        border: '#2C2C2C'
      }
    },
  },
  plugins: [],
}
