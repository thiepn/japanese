import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({
  publicDir: "k/public",
  plugins: [
    react(),
    tailwind(),
    VitePWA({
      injectRegister: false,
      manifest: {
        name: "THIEPN Japanese",
        short_name: "Japanese",
        display: "standalone",
        theme_color: "#173f38",
        background_color: "#f8f6f0",
        icons: [192, 512].map((n) => ({
          src: "/pwa-" + n + "x" + n + ".png",
          sizes: n + "x" + n,
          type: "image/png",
        })),
      },
      workbox: {
        ignoreURLParametersMatching: [/^v$/],
        clientsClaim: true,
        maximumFileSizeToCacheInBytes: 150000000,
        globPatterns: [
          "**/*.{html,css,js,jpg,jpeg,webp,png,svg,json,txt,webmanifest,woff2}",
        ],
        skipWaiting: true,
        cleanupOutdatedCaches: true,
        navigateFallback: "index.html",
      },
    }),
  ],
  build: { chunkSizeWarningLimit: 8000 },
});
