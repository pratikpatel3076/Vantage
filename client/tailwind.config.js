/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          blue: '#1D4ED8',
          slate: '#334155',
          green: '#059669',
          amber: '#D97706',
          red: '#DC2626',
          dark: '#0F172A',
          muted: '#475569',
          bg: '#F8FAFC',
          surface: '#FFFFFF',
          mutedSurface: '#F1F5F9',
          border: '#E2E8F0',
          neutral: '#CBD5E1',
        },
      },
    },
  },
  plugins: [],
};

