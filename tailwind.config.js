/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F5EEE7',
          50: '#FBF8F4',
          100: '#F5EEE7',
          200: '#EDE2D7',
        },
        blush: {
          50: '#F8EFF0',
          100: '#E8D5D6',
          200: '#DCC0C2',
          300: '#CBA8AC',
        },
        mauve: {
          100: '#D8C6CE',
          200: '#C7AFB9',
          300: '#B99DA9',
          400: '#A3838F',
          500: '#8C6B7A',
          600: '#745766',
        },
        charcoal: {
          50: '#6B5C64',
          100: '#5A4C54',
          200: '#453940',
          300: '#372D34',
          400: '#2A2229',
          500: '#1E181D',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        poem: ['Lora', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        paper:
          "radial-gradient(circle at 20% 30%, rgba(185,157,169,0.06) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(232,213,214,0.25) 0%, transparent 45%), linear-gradient(180deg, #FBF8F4 0%, #F5EEE7 100%)",
      },
      boxShadow: {
        soft: '0 2px 24px -6px rgba(69,57,64,0.10)',
        lift: '0 12px 40px -12px rgba(69,57,64,0.18)',
      },
      letterSpacing: {
        widest2: '0.22em',
      },
    },
  },
  plugins: [],
};
