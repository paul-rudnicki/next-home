/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./utils/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        // font-heading
        heading: ["Aboreto", "cursive"],
        // font-body
        body: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
