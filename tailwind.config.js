/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Game-specific color palette (RimWorld-style)
        kitchen: {
          bg: '#2a2a2a',
          grid: '#404040',
        },
        dining: {
          bg: '#3a3a3a',
          grid: '#4a4a4a',
        },
        status: {
          good: '#4ade80',
          warning: '#fbbf24',
          danger: '#ef4444',
          info: '#60a5fa',
        },
      },
      fontFamily: {
        mono: ['Monaco', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
}
