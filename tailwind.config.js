/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/apps/patient/src/**/*.{html,ts}',
    './src/apps/provider/src/**/*.{html,ts}',
    './src/apps/admin/src/**/*.{html,ts}',
    './src/libs/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      colors: {
        'toast-typo-1': '#0f172b',
        muted: '#62748e',
      },
    },
  },
  plugins: [],
};
