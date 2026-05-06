/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#1a365d',
        'primary-dark': '#0f1f3a',
        accent: '#d48113',
        'accent-hover': '#b86d0f',
        'bg-light': '#f8f9fa',
      },
      fontFamily: {
        sans: ['"Open Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'content': '1290px',
      },
    },
  },
  plugins: [],
};
