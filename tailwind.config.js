/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        blue: {
          700: "oklch(0.4194 0.1047 258.4)",
          800: "#1e3a6b", // A slightly darker blue for hover
        },
        orange: {
          500: "oklch(0.7704 0.1552 63.68)",
        },
        // churchBlue: "oklch(0.4194 0.1047 258.4)",
        // churchOrange: "oklch(0.7704 0.1552 63.68)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "ui-serif", "Georgia", "serif"],
        display: ["Playfair Display", "ui-serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
