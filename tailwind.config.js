/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        luxury: {
          950: '#050505',
          900: '#080808',
          850: '#0D0D0D',
          800: '#121212',
          750: '#181818',
          700: '#202020',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-light': 'rgba(255, 255, 255, 0.14)',
          'border-gold': 'rgba(201, 178, 124, 0.22)',
          'border-gold-strong': 'rgba(201, 178, 124, 0.45)',
        },
        champagne: {
          50: '#FAF7EE',
          100: '#F4EEDA',
          200: '#E8DCB5',
          300: '#D6C79F',
          400: '#C9B27C',
          500: '#B59C62',
          600: '#947D49',
          700: '#6E5C33',
        },
        paper: {
          50: '#FAF8F5',
          100: '#F5F3EE',
          200: '#EBE7DF',
          300: '#D3CFC6',
          400: '#A7A49D',
          500: '#7B7770',
          600: '#524F49',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'tightest': '-0.04em',
        'tighter': '-0.025em',
        'luxury': '0.08em',
        'widest-luxury': '0.22em',
        'cinematic': '0.35em',
      },
      boxShadow: {
        'gold-soft': '0 0 35px -5px rgba(201, 178, 124, 0.15)',
        'gold-glow': '0 0 60px -10px rgba(201, 178, 124, 0.25)',
        'glass-card': '0 20px 40px -15px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        'glass-hover': '0 30px 60px -15px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(201, 178, 124, 0.25)',
      },
      backgroundImage: {
        'gradient-radial-luxury': 'radial-gradient(var(--tw-gradient-stops))',
        'gold-linear': 'linear-gradient(135deg, #F4EEDA 0%, #C9B27C 50%, #B59C62 100%)',
        'gold-shimmer': 'linear-gradient(90deg, transparent 0%, rgba(201, 178, 124, 0.15) 50%, transparent 100%)',
        'dark-vignette': 'radial-gradient(circle at 50% 30%, rgba(20, 20, 20, 0.4) 0%, #080808 100%)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-reverse': 'floatReverse 9s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(0.5deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(10px) rotate(-0.5deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
