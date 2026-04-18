/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        action: '#FF5A1F',
        reward: '#22C55E',
        progress: '#FACC15',
        bg: '#0B0B0B',
        surface: '#1A1A1A',
      },
    },
  },
  plugins: [],
}
