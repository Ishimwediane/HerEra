/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("nativewind/preset")],
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#F472B6', // Pink 400
          light: '#FBCFE8', // Pink 200
        },
        secondary: {
          DEFAULT: '#C084FC', // Purple 400
          light: '#E9D5FF', // Purple 200
        },
        accent: {
          DEFAULT: '#FB923C', // Orange 400
          light: '#FED7AA', // Orange 200
        },
        background: '#FAF5FF', // Purple 50
        surface: '#FFFFFF',
        muted: '#9CA3AF', // Gray 400
        text: '#1F2937', // Gray 800
      }
    },
  },
  plugins: [],
}
