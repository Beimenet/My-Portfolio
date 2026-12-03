/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/**/*.html",
    "./public/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        "soft-mint": "#D2E7E1",
        "butter-yellow": "#F1EFC5",
        "choco-brown": "#493426",
        "warm-white": "#FFFDF5",
        "deep-espresso": "#30251F",
        "muted-sage": "#B9CFC7",
      },
      fontFamily: {
        display: ["'Bebas Neue'", "Impact", "sans-serif"],
        body: ["'DM Sans'", "system-ui", "sans-serif"],
      },
      fontSize: {
        "10xl": "10rem",
        "11xl": "12rem",
        "12xl": "14rem",
      },
      letterSpacing: {
        tightest: "-0.05em",
        widest: "0.3em",
      },
      gridTemplateColumns: {
        "editorial": "1fr 2fr",
        "editorial-rev": "2fr 1fr",
      },
    },
  },
  plugins: [],
};
