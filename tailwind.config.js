/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/apps/patient/src/**/*.{html,ts}',
    './src/apps/provider/src/**/*.{html,ts}',
    './src/apps/admin/src/**/*.{html,ts}',
    './src/libs/**/*.{html,ts}',
    './.storybook/preview.ts',
    './src/**/*.stories.{ts,tsx,mdx}',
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
      colors: {
        'toast-typo-1': '#0f172b',
        muted: '#62748e',
        primary: '#d4ccb4',
        secondary: '#e5e7eb',
        tertiary: '#F6F4F0',
        'primary-black': '#464646',
        'secondary-black': '#69533F',
        bg: '#f8f8f8',
        hover: '#baad8a',
        active: '#a69369',
        inactive: '#e8e5d9',
        'typo-primary': '#525252',
        'tab-bg': '#f0f0f0',
        'active-tab-bg': '#989898',
        'inactive-tab-text': '#464646',
        'active-tab-text': '#f8f8f8',
        'tab-bg': '#f0f0f0',
        'active-tab-bg': '#989898',
        'inactive-tab-txt': '#464646',
        'active-tab-txt': '#f8f8f8',
      },
    },
  },
  plugins: [],
};
