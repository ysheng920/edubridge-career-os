export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080a2f',
        muted: '#60709a',
        primary: '#5f33e1',
        violetSoft: '#f3efff',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(33, 17, 111, 0.10)',
        card: '0 10px 28px rgba(21, 17, 65, 0.07)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
