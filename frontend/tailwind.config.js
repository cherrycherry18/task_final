/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        'brand-brown': '#3E2723',
        'beige': '#F5F5DC',
        'gold': '#FFC107',
        'charcoal': '#212121',
        'light-gray': '#E0E0E0',
        'primary-text': '#111111',
        'secondary-text': '#555555',
        'muted-gray': '#9E9E9E',
        'wishlist-red': '#FF1744',
        'shipping-green': '#4CAF50',
        'white': '#FFFFFF',
        'footer-text': '#BDBDBD',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}