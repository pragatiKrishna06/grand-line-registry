/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.ejs",       // all your EJS views + partials
    "./public/**/*.html"
  ],
  theme: {
    extend: {}
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["emerald"]       // same theme you used in data-theme
  }
};
