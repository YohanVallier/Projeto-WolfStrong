/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF',
        surface: '#FFFFFF',
        mist: '#F2F4F7',
        ink: '#0B2553',
        muted: '#4A5568',
        navy: {
          DEFAULT: '#0B2553',
          dark: '#071A3C',
          light: '#1E3F73',
          soft: '#F2F4F7',
        },
        silver: '#BFBFBF',
        hairline: '#BFBFBF',
        offer: '#0B2553',
      },
      fontFamily: {
        display: ['"Sofia Sans Extra Condensed"', 'sans-serif'],
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
