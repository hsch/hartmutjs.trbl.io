import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const hartmut = JSON.parse(
  readFileSync(new URL("./node_modules/@trbl.io/hartmut/package.json", import.meta.url), "utf8"),
) as { version: string };

export default defineConfig({
  plugins: [react()],
  build: {
    // Photo sets its image as url('…'); inlined SVG data URLs contain single
    // quotes and would break it, so ship SVGs as files.
    assetsInlineLimit: (file) => (file.endsWith(".svg") ? false : undefined),
  },
  define: {
    // Shown on the page, so readers know which release the demos run on.
    __HARTMUT_VERSION__: JSON.stringify(hartmut.version),
  },
});
