/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef3fb', 100: '#d6e0f3', 200: '#aebfe3', 500: '#2d4a8a',
          600: '#1f3a75', 700: '#162d5e', 800: '#0f2247', 900: '#0a1830',
        },
        saffron: { DEFAULT: '#FF9933', 50: '#fff6ec', 100: '#ffe8cc', 600: '#e8841f' },
        india: { DEFAULT: '#138808', 50: '#ecf8ea', 100: '#d3efcf', 600: '#0f6e06' },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(15,34,71,0.06), 0 8px 24px rgba(15,34,71,0.06)',
        glow: '0 10px 40px rgba(255,153,51,0.35)',
      },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(16px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        pulseRing: { '0%': { boxShadow: '0 0 0 0 rgba(239,68,68,0.5)' }, '100%': { boxShadow: '0 0 0 16px rgba(239,68,68,0)' } },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        float: 'float 5s ease-in-out infinite',
        'pulse-ring': 'pulseRing 1.4s ease-out infinite',
      },
    },
  },
  plugins: [],
};
