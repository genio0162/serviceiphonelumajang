import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        premium: {
          black: '#050505',
          dark: '#0a0a0a',
          panel: '#121212',
          border: '#2a2a2a',
          silver: '#e2e2e2',
          steel: '#86868b',
          platinum: '#f5f5f7'
        }
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['SF Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'metallic': 'linear-gradient(135deg, #f5f5f7 0%, #d1d1d6 50%, #8e8e93 100%)',
        'dark-metallic': 'linear-gradient(135deg, #2c2c2e 0%, #1c1c1e 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shine': 'shine 2s linear infinite',
        'shine-gold': 'shine-gold 3s linear infinite',
      },
      keyframes: {
        shine: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'shine-gold': {
          'to': { backgroundPosition: '200% center' },
        }
      }
    },
  },
  plugins: [],
}
export default config
