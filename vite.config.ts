import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: "https://dashboard.alsabaa.org",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
