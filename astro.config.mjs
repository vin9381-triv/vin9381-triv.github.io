import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://vin9381-triv.github.io/",
  output: "static",
  base: process.env.PORTFOLIO_BASE ?? "/",
  trailingSlash: "always",
  build: { format: "directory" },
  vite: { plugins: [tailwindcss()] },
});
