import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://jinto-josan.github.io",
  integrations: [tailwind({ applyBaseStyles: false })],
  output: "static",
});
