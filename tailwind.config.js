/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Fredoka", "sans-serif"],
        body: ["Nunito", "sans-serif"],
      },
      colors: {
        cream: { 50: "#FFFDF9", 100: "#FDF8F0", 200: "#F9EFE0" },
        brandPurple: { 100: "#F3E8FF", 200: "#E5D1FA", 500: "#8A56AC", 600: "#6B3FA0", 700: "#532E80" },
        pastelYellow: { 100: "#FFF9DB", 200: "#FFF0B3", 500: "#F59E0B" },
        pastelPink: { 100: "#FFE8EF", 200: "#FFD1DF", 500: "#EC4899" },
        pastelMint: { 100: "#E3F8F0", 200: "#C3EFE0", 500: "#10B981", 600: "#2A9D8F" },
        pastelBlue: { 100: "#E6F4FE", 200: "#C8E6FC", 500: "#3B82F6" },
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "wiggle-gentle": "wiggle 3s ease-in-out infinite",
      },
      keyframes: {
        float: { "0%, 100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-8px)" } },
        wiggle: { "0%, 100%": { transform: "rotate(-1.5deg)" }, "50%": { transform: "rotate(1.5deg)" } },
      },
    },
  },
  plugins: [],
};
