/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          primary: 'var(--brand-primary, #00B8A9)',
          accent: 'var(--brand-accent, #FF6B5E)',
          'bg-light': 'var(--brand-bg-light, #F8F4F0)',
          'bg-dark': 'var(--brand-bg-dark, #1A1A1A)',
          'surface-light': 'var(--brand-surface-light, #FFFFFF)',
          'surface-dark': 'var(--brand-surface-dark, #2A2A2A)',
        },
        jade: {
          50: '#E6F9F7',
          100: '#B3EDE8',
          200: '#80E1D9',
          300: '#4DD5CA',
          400: '#26CCBF',
          500: '#00B8A9',
          600: '#00A396',
          700: '#008D82',
          800: '#00776E',
          900: '#00524C',
        },
        coral: {
          50: '#FFF0EE',
          100: '#FFD6D1',
          200: '#FFBCB4',
          300: '#FFA297',
          400: '#FF887A',
          500: '#FF6B5E',
          600: '#E55A4E',
          700: '#CC493E',
          800: '#B2382E',
          900: '#99271E',
        },
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'spin-slow': 'spin 3s linear infinite',
        shimmer: 'shimmer 2s linear infinite',
        float: 'float 3s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 184, 169, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(0, 184, 169, 0.6)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #00B8A9 0%, #00776E 50%, #1A1A1A 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
