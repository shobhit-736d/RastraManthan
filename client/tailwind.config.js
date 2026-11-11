/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rm: {
          red: '#B82025',
          'red-dark': '#93181C',
          'red-light': '#FDECE8',
          ink: '#171717',
          'ink-light': '#2A2D34',
          muted: '#62666D',
          bg: '#FAF9F6',
          'bg-paper': '#F4F2EC',
          border: '#E6E4DF',
          'border-dark': '#C7C5BE',
          accent: '#C59B27',
        },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        hindi: ['Hind', '"Noto Sans Devanagari"', 'sans-serif'],
        'hindi-serif': ['"Rozha One"', '"Noto Serif Devanagari"', 'serif'],
      },
      boxShadow: {
        'newspaper': '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)',
        'elevated': '0 4px 12px rgba(23, 23, 23, 0.08)',
      },
    },
  },
  plugins: [],
}

