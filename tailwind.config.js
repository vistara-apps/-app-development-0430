/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220, 20%, 15%)',
        'accent': 'hsl(270, 60%, 60%)',
        'border': 'hsl(220, 20%, 30%)',
        'primary': 'hsl(220, 30%, 20%)',
        'surface': 'hsl(220, 20%, 18%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 75%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 20%, 10%, 0.2)',
        'modal': '0 16px 32px hsla(220, 20%, 10%, 0.3)',
      },
    },
  },
  plugins: [],
}