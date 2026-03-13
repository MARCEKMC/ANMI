import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF8C42',
          50:  '#FFF4EC',
          100: '#FFE8D4',
          200: '#FFD0A9',
          300: '#FFB87E',
          400: '#FFA053',
          500: '#FF8C42',
          600: '#E6721D',
          700: '#C45A0A',
          800: '#9C4806',
          900: '#7A3605',
        },
        secondary: {
          DEFAULT: '#4CAF82',
          50:  '#EDF7F2',
          100: '#D5EEE3',
          200: '#A8DDCA',
          300: '#7BCBB1',
          400: '#5ABB98',
          500: '#4CAF82',
          600: '#3A9469',
          700: '#2B7250',
          800: '#1D5037',
          900: '#0E2E1E',
        },
        accent: '#FFE8D4',
        warm: {
          bg: '#FFF9F4',
          card: '#FFFBF8',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'gradient': 'gradient 8s ease infinite',
        'slide-in-right': 'slideInRight 0.4s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        slideInRight: {
          from: { transform: 'translateX(100%)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        fadeInUp: {
          from: { transform: 'translateY(30px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      backgroundSize: {
        '200%': '200% 200%',
      },
      boxShadow: {
        'glow': '0 0 30px rgba(255, 140, 66, 0.3)',
        'glow-green': '0 0 30px rgba(76, 175, 130, 0.3)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 8px 40px rgba(0, 0, 0, 0.12)',
        'bot': '0 8px 32px rgba(255, 140, 66, 0.4)',
      },
    },
  },
  plugins: [],
}

export default config
