/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#2563EB",
          dark: "#1E40AF",
          bg: "#F1F5F9",
          ink: "#172554"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(23, 37, 84, 0.08)",
        card: "0 4px 20px -4px rgba(37, 99, 235, 0.1)"
      }
    }
  },
  plugins: []
};
