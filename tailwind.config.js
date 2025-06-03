/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/apps/patient/src/**/*.{html,ts}',
    './src/apps/provider/src/**/*.{html,ts}',
    './src/apps/admin/src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      fontFamily: {
        lato: ['Lato', 'sans-serif'],
      },
      fontWeight: {
        light: '300',
        normal: '400',
        bold: '700',
      },
    },
  },
  plugins: [],
};
