/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        cairo: ['Cairo', 'sans-serif'],
        dot: ['DotGothic16', 'basis33', 'monospace'],
        mono: ['DM Mono', 'monospace'],
        pixel: ['DotGothic16', 'basis33', 'monospace'],
      },
    },
  },
  plugins: [],
}
