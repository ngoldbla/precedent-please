import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Static-site build: no server, no API key, ever (DESIGN.md §10).
export default defineConfig({
  plugins: [react()],
  // Relative base so the built /dist works from any static host or subpath.
  base: "./",
});
