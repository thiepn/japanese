import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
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
        icons: [
          ...[192, 512].map((n) => ({
            src: "/pwa-" + n + "x" + n + ".png",
            sizes: n + "x" + n,
            type: "image/png",
            purpose: "any",
          })),
          { src: "/pwa-maskable-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        ignoreURLParametersMatching: [/^v$/],
        // Keep existing tabs paired with their current assets until closed.
        clientsClaim: false,
        manifestTransforms: [
          async (manifest) => {
            const files: {url:string;revision:string|null;size:number;sha256:string}[] = [];
            for (const entry of manifest) {
              if (entry.url === "offline-index.json") continue;
              const bytes = await readFile("dist/" + entry.url);
              const sha256 = createHash("sha256").update(bytes).digest("hex");
              entry.integrity = "sha256-" + Buffer.from(sha256, "hex").toString("base64");
              files.push({url:entry.url,revision:entry.revision ?? null,size:bytes.length,sha256});
            }
            const html=await readFile("dist/index.html","utf8");
            const shell=["index.html",...Array.from(html.matchAll(/(?:src|href)="\/([^"]+)"/g),m=>m[1]),"pwa-192x192.png","pwa-512x512.png"].filter(url=>files.some(a=>a.url===url));
            const index = JSON.stringify({schema:2,files,shell:[...new Set(shell)]});
            await writeFile("dist/offline-index.json", index);
            const digest=createHash("sha256").update(index).digest();
            return { manifest: [...manifest.filter(e=>e.url!=="offline-index.json"), {url:"offline-index.json",size:Buffer.byteLength(index),revision:digest.toString("hex"),integrity:"sha256-"+digest.toString("base64")}], warnings: [] };
          },
        ],
        maximumFileSizeToCacheInBytes: 150000000,
        globIgnores: ["**/native-audio/**","**/pronunciation-v2/**","**/offline-index.json"],
        globPatterns: [
          "**/*.{html,css,js,jpg,jpeg,webp,png,svg,json,txt,webmanifest,woff2}",
        ],
        skipWaiting: false,
        cleanupOutdatedCaches: true,
        navigateFallback: "index.html",
      },
    }),
  ],
  build: { chunkSizeWarningLimit: 8000 },
});
