export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#05060a",
        panel: "rgba(255,255,255,0.03)",
        neon: "#00F6FF",
        neon2: "#7C3AED",
        line: "rgba(255,255,255,0.08)"
      },
      boxShadow: {
        glow: "0 0 40px rgba(0,246,255,0.22)"
      }
    }
  },
  plugins: []
};
