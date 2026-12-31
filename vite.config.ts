import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  build: {
    rollupOptions: {
      output: { manualChunks: { tkp: ["./src/features/tkp/tkp.ts"] } },
    },
  },
  plugins: [react(), tailwindcss()],
});
