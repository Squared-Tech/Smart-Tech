/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#8B5CF6',
          50: '#F6F1FF',
          100: '#EEE5FF',
          200: '#D9C8FF',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#4C1D95',
          900: '#2A0F55',
          deep: '#170829',
        },
        ink: '#F5F2FF',
        mist: '#1C0B3D',
        night: '#0F0422',
        panel: '#1A0938',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 34px 100px -46px rgba(4, 0, 14, 0.95)',
        card: '0 24px 70px -40px rgba(4, 0, 14, 0.9)',
        glow: '0 0 0 1px rgba(255, 255, 255, 0.06), 0 36px 100px -46px rgba(124, 58, 237, 0.65)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
