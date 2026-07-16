module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6D28D9',
        secondary: '#8B5CF6',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        bg: '#F8FAFC'
      },
      fontFamily: {
        poppins: ['Poppins', 'ui-sans-serif']
      }
    }
  },
  plugins: []
}
