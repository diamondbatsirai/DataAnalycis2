import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#101D36', 900: '#0A1426', 800: '#101D36', 700: '#1A2B4C', 600: '#243A63' },
        royal: { DEFAULT: '#2563EB', 600: '#2563EB', 700: '#1D4ED8', 50: '#EFF4FF', 100: '#DBE7FE' },
        teal: { DEFAULT: '#14B8A6', 500: '#14B8A6', 600: '#0D9488', 50: '#ECFDF9', 100: '#CCFBF1' },
        mist: '#F1F5F9',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,29,54,0.04), 0 8px 24px -12px rgba(16,29,54,0.12)',
        lift: '0 2px 4px rgba(16,29,54,0.06), 0 20px 40px -16px rgba(16,29,54,0.25)',
      },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(12px)' }, '100%': { opacity: '1', transform: 'none' } },
        grow: { '0%': { transform: 'scaleY(0)' }, '100%': { transform: 'scaleY(1)' } },
      },
      animation: {
        'fade-up': 'fade-up .6s ease-out both',
        grow: 'grow .9s cubic-bezier(.2,.8,.2,1) both',
      },
    },
  },
  plugins: [],
};
export default config;
