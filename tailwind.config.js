/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#141C27", // 60% main: Charcoal Blue base
        "ink-deep": "#0D131C", // deeper Charcoal Blue shadow tone
        surface: "#233042", // Charcoal Blue elevated surface
        fog: "#D4DCE6", // 30% secondary: Fog Silver
        line: "#4A5A70", // cool slate-silver hairline
        paper: "#EEF3F8", // crisp silver-white body text
        muted: "#A6B4C6", // Fog Silver secondary text
        flamingo: "#FF3B8D", // 10% accent: Flamingo Neon
        "flamingo-soft": "#FF75B0", // softer Flamingo Neon highlight
      },
      fontFamily: {
        display: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Text"',
          "ui-sans-serif",
          "system-ui",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        mono: ['"SF Mono"', "ui-monospace", '"SFMono-Regular"', "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
