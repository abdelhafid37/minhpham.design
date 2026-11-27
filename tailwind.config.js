/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Avant Garde", "sans-serif"],
        body: ["Nunito Sans", "sans-serif"],
      },

      colors: {
        dark: "#0D0D0D",
        red: "#EB5939",
        primary: "#B7AB98",
        tundora: "#4D4D4D",
      },

      screens: {
        lg: "1200px",
      },

      fontSize: {
        base: ["calc(7.92453px + 1.88679vw)", { lineHeight: "110%" }],
        md: ["calc(8px + .78125vw)", { lineHeight: "110%" }],
        lg: [".9259259259vw", { lineHeight: "110%" }],
      },
    },
  },
  plugins: [],
};
