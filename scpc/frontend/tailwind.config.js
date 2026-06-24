/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#14123B',
          light: '#211D5C',
          dark: '#0B0A26',
        },
        indigo: {
          brand: '#4338CA',
        },
        marigold: {
          DEFAULT: '#F5A623',
          light: '#FFC25C',
        },
        emerald: {
          brand: '#16A34A',
        },
        coral: {
          DEFAULT: '#FF6B6B',
        },
        paper: '#FBFAF7',
        ink: '#1F2430',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        ticket: '0 1px 0 0 rgba(20,18,59,0.06), 0 8px 24px -8px rgba(20,18,59,0.18)',
      },
      keyframes: {
        flipdown: {
          '0%': { transform: 'rotateX(0deg)' },
          '50%': { transform: 'rotateX(-90deg)' },
          '100%': { transform: 'rotateX(0deg)' },
        },
      },
      animation: {
        flip: 'flipdown 0.6s ease-in-out',
      },
    },
  },
  plugins: [],
}

