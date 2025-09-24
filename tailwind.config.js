/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eef3f8",
          100: "#dce7f1",
          200: "#b7cde2",
          300: "#92b4d4",
          400: "#6c9bc6",
          500: "#487fb4",
          600: "#1B3E66", // color del logo
          700: "#15334f",
          800: "#0f2739",
          900: "#0a1b26",
        },
      },
    },
  },
  plugins: [],
}
