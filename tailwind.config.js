/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Gold-yellow brand accent
        gold: {
          DEFAULT: '#f0b632',
          deep: '#e0a526',
          soft: '#f6c95a',
        },
        // Charcoal (header / footer / headings)
        ink: {
          DEFAULT: '#1c1e22',
          800: '#222429',
          700: '#2a2d33',
        },
        // Body text + light surfaces
        body: '#686a6f',
        soft: '#f4f5f8',
        softer: '#eef0f6',
        line: '#e9ebee',
      },
      fontFamily: {
        display: ['Teko', 'Oswald', 'sans-serif'],
        sans: ['Rubik', 'system-ui', 'sans-serif'],
        script: ['"Shadows Into Light"', 'cursive'],
      },
      boxShadow: {
        card: '0 10px 40px -12px rgba(28,30,34,0.12)',
        'card-hover': '0 24px 60px -18px rgba(28,30,34,0.22)',
        gold: '0 14px 34px -12px rgba(240,182,50,0.55)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
