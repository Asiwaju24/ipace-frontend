/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // <-- use class strategy
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
