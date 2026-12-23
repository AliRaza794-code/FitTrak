export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: { extend: {
    colors: { navy: '#14213D', teal: '#0F9D8A', bg: '#F3F5F7', orange: '#E4572E' },
    boxShadow: { soft: '0 4px 24px rgba(20,33,61,0.08)' },
    fontFamily: { sans: ['Inter', 'system-ui', 'Segoe UI', 'sans-serif'] }
  } },
  plugins: []
};
