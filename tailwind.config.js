/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        indigo: {
          50: "#EEF2FF",
          100: "#E0E7FF",
          400: "#818CF8",
          600: "#4F46E5",
          700: "#4338CA",
        },
        navy: {
          DEFAULT: "#1E1B4B",
        },
      },
    },
  },
  plugins: [],
};
