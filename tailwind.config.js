
/** @type {import('tailwindcss').Config} */


tailwind.config  = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './app/component/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        display: ['"Inter"', 'sans-serif'], // Removed Serif for modern SaaS look
      },
      colors: {
        vessel: {
          primary: '#3B82F6',
          dark: '#0F172A',
          light: '#F8FAFC',
          accent: '#06B6D4',
        }
      }
    }
  }
}