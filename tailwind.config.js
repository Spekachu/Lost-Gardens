/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        parchment: '#f6f1e7',
        bark: '#2c241b',
        moss: '#3f6a45',
        canopy: '#22442c',
        sunlight: '#d89b3c',
        berry: '#9d3f58',
      },
    },
  },
  plugins: [],
};
