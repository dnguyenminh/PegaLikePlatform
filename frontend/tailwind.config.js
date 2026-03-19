/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          dark: '#030712',
          surface: '#111827',
          border: '#1f2937',
          accent: '#8b5cf6',
          'accent-hover': '#7c3aff',
          'accent-blue': '#3b82f6',
          'accent-pink': '#db2777',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
