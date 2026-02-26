/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        soil: {
          950: "#0f0a07",
          900: "#17100c",
          800: "#21160f",
          700: "#2b1c14"
        },
        moss: {
          700: "#14532d",
          600: "#166534",
          500: "#22c55e"
        },
        leaf: {
          200: "#bbf7d0",
          100: "#dcfce7",
          50: "#f0fdf4"
        },
        sand: {
          200: "#e8d7c9",
          100: "#f3e7dd",
          50: "#fbf7f3"
        }
      },
      boxShadow: {
        soft: "0 18px 60px rgba(0,0,0,.55)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    }
  },
  plugins: []
};