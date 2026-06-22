/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        electric: "#2b6bff",
        neon: "#9b5cff",
        emerald2: "#16e0a3",
        sunset: "#ff7a18",
        hotpink: "#ff3d77",
        ink: "#070815",
        ink2: "#0c0e22",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(155, 92, 255, 0.55)",
        glowblue: "0 0 50px -12px rgba(43, 107, 255, 0.65)",
        card: "0 20px 60px -20px rgba(0,0,0,0.7)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        pulseglow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        spinslow: {
          to: { transform: "rotate(360deg)" },
        },
        gradientmove: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        pulseglow: "pulseglow 3s ease-in-out infinite",
        spinslow: "spinslow 18s linear infinite",
        gradientmove: "gradientmove 8s ease infinite",
      },
    },
  },
  plugins: [],
};
