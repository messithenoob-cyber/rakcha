/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1e1d2b',
        cream: '#fbf6eb',
        coral: '#f26b5e',
        saffron: '#f6bd60',
        teal: '#2a9d8f',
        lilac: '#8e7dbe',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(30, 29, 43, 0.12)',
      },
    },
  },
  plugins: [],
}
