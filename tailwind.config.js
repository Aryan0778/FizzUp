/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        // FizzUp brand palette
        fizz: {
          red: "#EF4444",
          orange: "#F97316",
          yellow: "#FACC15",
          dark: "#1F2937",
        },
      },
      fontFamily: {
        // Display face: playful + rounded, built for a soda brand
        display: ["Baloo 2", "cursive"],
        // Body face: clean and easy to read at small sizes
        body: ["Nunito Sans", "sans-serif"],
      },
      backgroundImage: {
        "fizz-gradient": "linear-gradient(135deg, #EF4444 0%, #F97316 50%, #FACC15 100%)",
        "fizz-gradient-soft": "linear-gradient(135deg, #FEE2E2 0%, #FFEDD5 50%, #FEF9C3 100%)",
      },
      animation: {
        "bubble-rise": "bubbleRise 6s ease-in infinite",
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "float-slower": "floatSlow 10s ease-in-out infinite",
      },
      keyframes: {
        bubbleRise: {
          "0%": { transform: "translateY(0) scale(0.8)", opacity: "0" },
          "10%": { opacity: "0.8" },
          "100%": { transform: "translateY(-520px) scale(1.1)", opacity: "0" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(6deg)" },
        },
      },
    },
  },
  plugins: [],
};
