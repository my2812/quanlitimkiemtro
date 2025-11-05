/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1266dd',
        'primary-dark': '#0d4ba0',
        'text-primary': '#2c2c2c',
        'text-secondary': '#65676b',
        'bg-light': '#f4f4f4',
        bg: '#f4f4f4', // Thêm màu bg
      },
      container: {
        center: true,
        padding: '1rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1536px',
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/aspect-ratio'),
  ],
}
