/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'morning': '#FFD580',
        'sunset': '#FF758C',
        'midnight': '#2E2E48',
      },
      fontFamily: {
        'pretendard': ['Pretendard', 'sans-serif'],
        'score': ['SCoreDream', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

