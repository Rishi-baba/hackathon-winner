/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'military': {
           950: '#050807', // Main Background
           900: '#0B0F0D', // Panel Background
           800: '#141A16', // Lighter Panel
           700: '#1F2923', // Borders
           600: '#2A3630', 
           100: '#E6E6E6', // Main Text
           300: '#A3AFA8', // Muted Text
        },
        'radar': {
           DEFAULT: '#2DFF7A', // Primary Accent
           500: '#2DFF7A',
           600: '#20CC60',
           400: '#5CFF99',
           900: '#083318', // Deep Glow
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
        display: ['Rajdhani', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 10px rgba(45, 255, 122, 0.3)',
        'glow-lg': '0 0 20px rgba(45, 255, 122, 0.4)',
        'panel': '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
}
