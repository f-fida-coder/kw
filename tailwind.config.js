/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary": "#0A192F", // Deep Navy – Background
        "secondary": "#1E3A8A", // Royal Blue – Main sections
        "highlight": "#3B82F6", // Bright Blue – Buttons / highlights
        "accent": "#FFD700", // Gold – Luxury accent (jackpots, winnings)
        "text-balance": "#E5E7EB", // Light Gray – Text balance
      }
    },
  },
  plugins: [],
};
