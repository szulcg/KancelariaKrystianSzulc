import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Dev server stays at `/`. Production builds use `/kanc/` so GitHub Pages
 * project hosting resolves scripts and images.
 */
export default defineConfig(({ command }) => {
  const base = command === "build" ? "/KancelariaKrystianSzulc/" : "/";
  return {
    base,
    plugins: [react()],
  };
});
