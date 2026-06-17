/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Dark futuristic base
        ink: {
          900: '#05030A',
          800: '#080411',
          700: '#0D0618',
          600: '#140a26',
          500: '#1b1030',
        },
        // Purple accent system
        pur: {
          DEFAULT: '#8B5CF6', // primary
          neon: '#A855F7', // neon
          violet: '#7C3AED', // electric
          lav: '#C4B5FD', // soft lavender
        },
        fg: '#F8FAFC',
        muted: '#A1A1AA',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'text-gradient': 'linear-gradient(100deg, #C4B5FD 0%, #A855F7 45%, #8B5CF6 100%)',
        'pur-line': 'linear-gradient(90deg, transparent, #A855F7, transparent)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(168,85,247,0.25), 0 20px 70px -20px rgba(124,58,237,0.5)',
        'glow-sm': '0 0 30px -6px rgba(168,85,247,0.5)',
        'glow-lg': '0 0 90px -10px rgba(139,92,246,0.6)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-slow': {
          '0%,100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-22px) translateX(10px)' },
        },
        'pulse-glow': {
          '0%,100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'border-spin': {
          to: { '--angle': '360deg' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
