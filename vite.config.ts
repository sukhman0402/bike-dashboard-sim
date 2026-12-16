import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Only the Road Mode 01 simulator (index.html) is built and published (Sukhman, Dec 2026). The K simulator
// (k.html, src/k/) stays in the code and still runs in the dev server at /k.html.
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: { main: "index.html" } } },
});
