/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryBlue: '#1E40AF', // น้ำเงินเข้ม
        primaryYellow: '#FACC15', // เหลืองทอง
      }
    },
  },
  plugins: [],
}
