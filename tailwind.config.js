/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#A3C4F3", // Soft Pastel Blue
        secondary: "#FFB5A7", // Soft Pastel Peach/Pink
        accent: "#FDE2E4", // Lighter Pink
        background: "#F8F9FA", // Very light gray/white
        surface: "#FFFFFF",
        text: "#2B2D42", // Dark blue-gray for nice contrast
        muted: "#8D99AE",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
