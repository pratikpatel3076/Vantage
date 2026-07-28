/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        page: '#FAF8F4',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#1C1B19',
          muted: '#6B6560',
        },
        border: {
          DEFAULT: '#E4DFD6',
        },
        accent: {
          DEFAULT: '#1F3D5C',
          hover: '#16293F',
        },
        positive: '#3A6B4A',
        risk: '#A6432E',
        caution: '#B08A2E',
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
        chip: '6px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(28,27,25,0.04), 0 4px 12px rgba(28,27,25,0.04)',
        'card-hover': '0 2px 4px rgba(28,27,25,0.06), 0 8px 24px rgba(28,27,25,0.08)',
      },
    },
  },
  plugins: [],
};

