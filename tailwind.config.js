/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf9e4',
          100: '#fcf6d4',
          200: '#f8edb0',
          300: '#f4e38c',
          400: '#f0d968',
          500: '#eccf44',
          600: '#e8c520',
          700: '#d4b11c',
          800: '#c09d18',
          900: '#ac8914',
        },
        dormie: {
          green: '#65702f',
          dark: '#4a5222',
          light: '#a5ad77',
        }
      },
      fontFamily: {
        'source-serif-4': ['Source Serif 4', 'serif'],
      },
    },
  },
  plugins: [],
}
