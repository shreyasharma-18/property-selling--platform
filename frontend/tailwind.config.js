/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        "primary-dark": "#4f46e5",
        "primary-light": "#818cf8",
        "background-light": "#f8fafc",
        "background-dark": "#0f172a",
        "card-light": "#ffffff",
        "card-dark": "#1e293b",
        "border-light": "#e2e8f0",
        "border-dark": "#334155",
      },
      borderRadius: {
        DEFAULT: "0.75rem",
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'reveal': 'revealUp 0.6s ease forwards',
        'scan': 'scan 2s linear infinite',
      },
      keyframes: {
        revealUp: {
          'to': { opacity: 1, transform: 'translateY(0)' },
        },
        scan: {
          '0%': { top: '0%' },
          '100%': { top: '100%' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}