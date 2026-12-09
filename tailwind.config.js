module.exports = {
  content: {
    relative: true,
    files: ['./index.html', './nexus-life.html']
  },
  theme: {
    extend: {
      colors: {
        ink: '#090d16',
        cyan: '#06bff2',
        indigo: '#7257f5',
        panel: '#111c2e',
        skysoft: '#38bdf8',
        emeraldsoft: '#34d399'
      },
      fontFamily: {
        sans: ['Tajawal', 'Arial', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 30px rgba(56, 189, 248, .12)'
      }
    }
  },
  plugins: []
};
