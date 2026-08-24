/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans KR"', '"Apple SD Gothic Neo"', '"Malgun Gothic"', 'sans-serif'],
      },
      colors: {
        // 상하이의 노을/랜턴에서 착안한 따뜻한 코럴 톤 accent
        brand: {
          50: '#fff4f1',
          100: '#ffe6df',
          200: '#ffc7b8',
          300: '#ffa287',
          400: '#ff7a54',
          500: '#f9603a',
          600: '#e04a26',
          700: '#b8391c',
          800: '#8f2c16',
          900: '#6d2211',
        },
      },
      boxShadow: {
        card: '0 2px 8px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)',
        cardHover: '0 12px 24px rgba(15, 23, 42, 0.10), 0 4px 8px rgba(15, 23, 42, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.18s ease-out',
        'pop-in': 'popIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        popIn: {
          '0%': { opacity: 0, transform: 'scale(0.96) translateY(8px)' },
          '100%': { opacity: 1, transform: 'scale(1) translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
