import { fontFamily } from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", ...fontFamily.sans],
        display: ["'Literata'", ...fontFamily.serif],
      },
      colors: {
        ink: "#3A2E2A", // Kogecha (dark brown)
        cream: "#F2EFE7", // Shironeri (unbleached silk)
        steel: "#9DA3A4", // Gin’nezu
        terra: "#8B8A72", // muted accent
        olive: "#708D81", // Aotake
      },
      boxShadow: {
        glow: "0 20px 80px rgba(17, 17, 17, 0.55)",
      },
    },
  },
  plugins: [],
};
