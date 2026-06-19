/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Dark surfaces (darkest -> lighter)
        ink: {
          DEFAULT: '#0c0c0e',
          950: '#0a0a0b',
          900: '#101013',
          850: '#151517',
          800: '#17171a',
          750: '#1c1c20',
          700: '#222227',
          600: '#303036',
        },
        // Gold / amber accent
        gold: {
          DEFAULT: '#cda24a',
          soft: '#d9b25f',
          dark: '#1a1505',
        },
        // Foreground text
        fg: {
          DEFAULT: '#e9e8e4',
          muted: '#9b9a93',
          faint: '#6a6a64',
        },
      },
      borderRadius: {
        xl: '14px',
      },
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
