/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
        nunito: ['Nunito', 'sans-serif']
      },
      colors: {
        blush: '#F6D6DD',
        cream: '#FAF5F0',
        blue: '#4F79BE',
        powder: '#BFD2F5',
        beige: '#DCCFC1',
        soft: '#FFFDFB',
        ink: '#4A4A4A',
        muted: '#707070',
        night: '#2E2A35',
        plum: '#39304A',
        lavender: '#5C5470'
      },
      boxShadow: {
        soft: '0 18px 45px rgba(79, 71, 85, 0.12)',
        glass: '0 20px 60px rgba(92, 84, 112, 0.18)'
      }
    }
  },
  plugins: []
};
