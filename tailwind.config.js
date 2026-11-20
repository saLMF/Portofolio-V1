/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F0E0C", // page background
        surface: "#181713", // cards
        line: "#2E2B25", // hairlines
        paper: "#F2EBDD", // body text
        muted: "#A59D8C", // secondary text (7.1:1 on ink)
        amber: "#FFB347", // the one accent colour
      },
      fontFamily: {
        display: ['ui-serif', '"Iowan Old Style"', '"Palatino Linotype"', "Georgia", "serif"],
        sans: ["ui-sans-serif", "system-ui", "-apple-system", '"Segoe UI"', "Roboto", "sans-serif"],
        mono: ["ui-monospace", '"SFMono-Regular"', "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
