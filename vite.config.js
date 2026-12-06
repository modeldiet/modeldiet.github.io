import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  base: "/",

  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        projects: resolve(import.meta.dirname, "projects/index.html"),
        community: resolve(import.meta.dirname, "community/index.html"),
        roadmap: resolve(import.meta.dirname, "roadmap/index.html"),
      },
    },
  },
});