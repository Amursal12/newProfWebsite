/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        f1: {
          red: "#ff1e00",        // Ferrari red
          dark: "#0a0a0a",       // Track asphalt
          gray: "#1b1b1b",       // Pit wall
          line: "#2e2e2e",       // Divider lines
          neon: "#34ffb5"        // Telemetry green
        }
      },
      fontFamily: {
        display: ["Russo One", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0.5rem rgba(52,255,181,.6)",
      },
      backgroundImage: {
        'grid': "linear-gradient(to right, rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '36px 36px',
      }
    },
  },
  plugins: [],
}
