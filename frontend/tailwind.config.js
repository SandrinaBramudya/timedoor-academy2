/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#08CB00',
        'primary-dark': '#06A800',
        dark: '#1C352D',
        cream: '#FFFFF0',
        'dark-bg': '#0F1F18',
        'dark-card': '#1C352D',
        'dark-border': '#2D4A3E',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        display: ['Nunito', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'counter': 'counter 1s ease-out',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
};
