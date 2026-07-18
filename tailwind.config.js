/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F6E4CF",
        "cream-light": "#FFF9F2",
        brown: "#321C04",
        "brown-hover": "#1F1003",
        tan: "#D9C4AA",
        "tan-hover": "#CEBA9E",
      },
      keyframes: {
        "fade-in-down": {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in-down": "fade-in-down 0.2s ease-out",
      },
    },
  },
  plugins: [],
};
