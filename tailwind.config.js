/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#07060A', 2: '#0D0B11' },
        card: { DEFAULT: '#100D15', 2: '#151119' },
        pink: { DEFAULT: '#FF8FC7', light: '#FFB6DC' },
        lilac: '#C79BFF',
        paper: '#F2EDF1',
        muted: '#9A93A1',
        dim: '#6E6875',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { site: '1240px' },
      borderRadius: { xl2: '22px', xl3: '26px' },
    },
  },
  plugins: [],
}
