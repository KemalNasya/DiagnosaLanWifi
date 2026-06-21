/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00ACC1',
        secondary: '#0D7377',
        accent: '#FDB813',
        'accent-dark': '#F7941D',
        navy: '#1A3C5E',
        'gray-text': '#5C7A8A',
        'gray-light': '#E0E8EA',
        'teal-light': '#E8F7F8',
      },
    },
  },
  plugins: [],
}

