/**
 * Tailwind CSS configuration
 */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        secondary: "#CDCDCD",
        primary: "#1E1E1E",
        white: "#EEEEEE",
      },
    },
  },
  plugins: [],
};
