/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(0 0% 98%)',
        accent: 'hsl(217.9, 100%, 59.8%)',
        border: 'hsl(220 13.3% 87.8%)',
        primary: 'hsl(220 89.8% 46.1%)',
        surface: 'hsl(0 0% 100%)',
        text: {
          primary: 'hsl(220 13.3% 13.7%)',
          secondary: 'hsl(220 8.5% 47.1%)',
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 hsla(0, 0%, 0%, 0.05)',
        'md': '0 4px 6px -1px hsla(0, 0%, 0%, 0.1), 0 2px 4px -2px hsla(0, 0%, 0%, 0.1)',
        'lg': '0 10px 15px -3px hsla(0, 0%, 0%, 0.1), 0 4px 6px -4px hsla(0, 0%, 0%, 0.1)',
        'card': '0 12px 36px -8px hsla(0, 0%, 0%, 0.12)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      }
    },
  },
  plugins: [],
}