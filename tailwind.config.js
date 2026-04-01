/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        hacker: {
          green: "#00FFA3",
          cyan: "#00FF9C",
          dark: "#0B1F1A",
          "dark-lighter": "#0D2434",
        },
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(0, 255, 156, 0.18)" },
          "100%": { boxShadow: "0 0 20px rgba(0, 255, 156, 0.35)" },
        },
      },
      backgroundImage: {
        "glass-gradient":
          "linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02))",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
