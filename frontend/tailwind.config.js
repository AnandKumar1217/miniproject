export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#0b1220',
        panel: '#111827',
        danger: '#f87171',
        success: '#4ade80',
        accent: '#60a5fa',
      },
      boxShadow: {
        glow: '0 20px 60px rgba(34, 197, 94, 0.12)',
      },
    },
  },
  plugins: [],
};
