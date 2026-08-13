/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: {
          50: '#F7F6F3',
          100: '#EDEBE4',
          200: '#DEDBD0',
          300: '#C7C3B6',
          400: '#8F8A7C',
          950: '#0A0D12',
          900: '#10141C',
          850: '#141924',
          800: '#171C26',
          700: '#232936',
          600: '#2E3648',
          500: '#454E63',
        },
        paper: {
          50: '#FAF9F6',
          100: '#F2F0EA',
          200: '#E8E5DC',
        },
        gold: {
          400: '#E6BC6A',
          500: '#D9A441',
          600: '#C08A2E',
          700: '#9C6E22',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgba(10,13,18,0.04), 0 4px 16px rgba(10,13,18,0.06)',
        'soft-dark': '0 1px 2px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.35)',
      },
      keyframes: {
        'fade-in': { '0%': { opacity: 0, transform: 'translateY(4px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        'slide-in': { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(0)' } },
        'scale-in': { '0%': { opacity: 0, transform: 'scale(0.96)' }, '100%': { opacity: 1, transform: 'scale(1)' } },
      },
      animation: {
        'fade-in': 'fade-in 0.35s ease-out',
        'slide-in': 'slide-in 0.3s ease-out',
        'scale-in': 'scale-in 0.18s ease-out',
      },
    },
  },
  plugins: [],
}
