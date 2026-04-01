/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        hacker: {
          primary: "#00FF9C",
          secondary: "#00FF9C",
          accent: "#00c96b",
          muted: "rgba(0, 255, 156, 0.4)",
          dark: "#061A14",
          "dark-lighter": "#0B2A22",
          surface: "rgba(255, 255, 255, 0.03)",
          border: "rgba(255, 255, 255, 0.08)",
        },
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        "float-slow": "float 6s ease-in-out infinite",
        "scan-line": "scanline 8s linear infinite",
        "glitch-skew": "glitch-skew 1s steps(2) infinite",
        "noise-move": "noise-move 0.2s steps(2) infinite",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(0, 255, 156, 0.16)" },
          "100%": { boxShadow: "0 0 20px rgba(0, 255, 156, 0.32)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "glitch-skew": {
          "0%, 100%": { transform: "skew(0deg)" },
          "20%": { transform: "skew(1deg)" },
          "40%": { transform: "skew(-1deg)" },
          "60%": { transform: "skew(0.5deg)" },
          "80%": { transform: "skew(-0.5deg)" },
        },
        "noise-move": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -5%)" },
          "20%": { transform: "translate(-10%, 5%)" },
          "30%": { transform: "translate(5%, -10%)" },
          "40%": { transform: "translate(-5%, 15%)" },
          "50%": { transform: "translate(-10%, 5%)" },
          "60%": { transform: "translate(15%, 0)" },
          "70%": { transform: "translate(0, 10%)" },
          "80%": { transform: "translate(-15%, 0)" },
          "90%": { transform: "translate(10%, 5%)" },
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
