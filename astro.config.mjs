import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: "https://johnhupa.com",
  integrations: [
    react(),
    tailwind({
      config: "./tailwind.config.mjs",
    }),
  ],
  image: {
    domains: ["images.unsplash.com", "images.pexels.com"],
  },
});
