import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Two pages: the frozen Road Mode 01 simulator (index.html) and the K simulator (k.html).
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: { main: "index.html", k: "k.html" } } },
});
