/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#6c5ce7",
        "accent-light": "#8b7cf6",
        "accent-dark": "#5849c9",
        "sport-green": "#22c55e",
        "sport-yellow": "#facc15",
        "sport-red": "#ef4444",
        dark: {
          100: "#94a3b8",
          200: "#1f2937",
          300: "#111827",
          400: "#374151",
        },
        surface: {
          500: "#0f0f1a",
        },
        text: {
          primary: "#e2e8f0",
        },
      },
    },
  },
  plugins: [],
}