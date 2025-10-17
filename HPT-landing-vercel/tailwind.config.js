/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0a0b0a',
        foreground: '#f5f7f5',
        muted: {
          DEFAULT: '#0f110f',
          30: 'rgba(245,247,245,0.3)',
          40: 'rgba(245,247,245,0.08)',
        },
        border: '#1c1f1c',
        emerald: { 600: '#049669', 700: '#037557' }
      },
      borderRadius: {
        '2xl': '1rem'
      }
    },
  },
  plugins: [],
}
