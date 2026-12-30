// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import { satteri } from "@astrojs/markdown-satteri";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  site: "https://michelrostain.fr",
  integrations: [icon(), sitemap()],
  markdown: {
    processor: satteri({
      features: {
        rawHtml: true,
      },
    }),
  },
  server: {
    host: true,
  },
  vite: {
    resolve: {
      alias: {
        "@components": path.resolve(__dirname, "./src/components"),
        "@layouts": path.resolve(__dirname, "./src/layouts"),
        "@lib": path.resolve(__dirname, "./src/lib"),
      },
    },
  },
});
