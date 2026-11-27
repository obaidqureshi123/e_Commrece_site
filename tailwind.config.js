/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Oswald', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#0f0f0f',
        panel: '#181818',
        raised: '#222222',
        line: '#2c2c2c',
        bone: '#f2efe9',
        mute: '#8d8d8d',
        cobalt: { DEFAULT: '#3552ff', dark: '#2640e0' },
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px) scale(.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        fade: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        slideIn: 'slideIn .28s ease-out',
        rise: 'rise .22s ease-out',
        fade: 'fade .2s ease-out',
      },
    },
  },
  plugins: [],
};
