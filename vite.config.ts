import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // The demos import from the package name, as a consumer would.
      "@trbl.io/hartmut": fileURLToPath(new URL("./src/lib/hartmut/index.tsx", import.meta.url)),
    },
  },
});
