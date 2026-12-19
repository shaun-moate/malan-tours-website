/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Nunito Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        lagoon: {
          50: '#effcfa',
          100: '#d7f5f1',
          200: '#b3eae6',
          300: '#7dd9d5',
          400: '#40bebd',
          500: '#22a2a3',
          600: '#188286',
          700: '#17696d',
          800: '#175458',
          900: '#17464a',
          950: '#072b2f',
        },
        mango: {
          50: '#fffbeb',
          100: '#fff3c6',
          200: '#ffe588',
          300: '#ffd24a',
          400: '#ffbe1f',
          500: '#f99b09',
          600: '#dd7503',
          700: '#b75207',
          800: '#943f0c',
          900: '#7a340d',
          950: '#461902',
        },
        sand: {
          50: '#fbfaf7',
          100: '#f6f3ec',
          200: '#ece5d6',
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'pulse-soft': 'pulse-soft 2.2s ease-in-out infinite',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(37, 211, 102, 0.45)' },
          '50%': { boxShadow: '0 0 0 10px rgba(37, 211, 102, 0)' },
        },
      },
    },
  },
  plugins: [],
};
