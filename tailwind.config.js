/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: "#D4AF37", light: "#F0D060", dark: "#A8872A" },
        navy: { DEFAULT: "#0B3D91", mid: "#1A52B3", light: "#2563EB", pale: "#EFF6FF" },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["Nunito", "sans-serif"],
      },
      boxShadow: {
        gold: "0 4px 12px rgba(212, 175, 55, 0.3)",
        "gold-lg": "0 8px 24px rgba(212, 175, 55, 0.4)",
      },
    },
  },
  plugins: [],
};
