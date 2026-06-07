import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        orange: colors.amber,
        yellow: colors.amber,
        purple: colors.amber,
        indigo: colors.amber,
        blue: colors.amber,
        gray: { ...colors.neutral, 800: '#0a0a0a', 900: '#050505', 950: '#000000' },
      },
      animation: {
        'spin-slow': 'spin 15s linear infinite',
        'gradient-x': 'gradientX 3s ease infinite',
      },
      keyframes: {
        gradientX: {
          '0%, 100%': {
            backgroundPosition: '0% 50%',
          },
          '50%': {
            backgroundPosition: '100% 50%',
          },
        },
      },
      backgroundSize: {
        '200': '200% 200%',
      },
      fontFamily: {
        body: ['"Albert Sans"', 'sans-serif'],
        heading: ['"Host Grotesk"', 'sans-serif'],
        playfair: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
};
