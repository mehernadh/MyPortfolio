import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { assetsInlineLimit: 65536, target: "es2022", modulePreload: false },
});
