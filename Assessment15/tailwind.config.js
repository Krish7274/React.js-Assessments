/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cocoa: {
          950: "#120b08",
          900: "#1a100c",
          800: "#24160f",
          700: "#2e1c14"
        },
        brick: {
          700: "#8b1a1a",
          600: "#b01f1f",
          500: "#d42c2c"
        },
        sand: {
          50: "#faf7f5",
          100: "#f2e8e2",
          200: "#e7d4c8"
        }
      },
      boxShadow: {
        soft: "0 18px 60px rgba(0,0,0,0.55)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    }
  },
  plugins: []
};