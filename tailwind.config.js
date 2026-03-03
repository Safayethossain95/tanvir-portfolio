/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0d0d0d',
        paper: '#fff',
        muted: '#a3a3a3',
        accent: '#ff7a1a',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.14)',
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
