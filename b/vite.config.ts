import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: null,
        includeAssets: [
          'icon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: false,
        workbox: {
          maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,woff,woff2,webmanifest}'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/assets\/locale-(?:ko|de)-.*\.js$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'bunsho-locale-packs-cache',
                expiration: {
                  maxEntries: 30,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: false,
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      chunkSizeWarningLimit: 900,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              return 'vendor';
            }
            if (id.includes('/src/data/sentencesGermanOverlay')) return 'locale-de-sentences';
            if (id.includes('/src/data/sentencesKoreanOverlay')) return 'locale-ko-sentences';
            if (
              id.includes('/src/data/grammarDetailsGermanOverlay') ||
              id.includes('/src/data/grammarLessonsGermanOverlay') ||
              id.includes('/src/data/grammarContrastsGermanOverlay') ||
              id.includes('/src/data/curriculumGermanOverlay')
            ) {
              return 'locale-de-grammar';
            }
            if (id.includes('/src/data/readingsGermanOverlay')) return 'locale-de-readings';
            if (id.includes('/src/data/practiceGermanOverlay') || id.includes('/src/data/dialoguesGermanOverlay')) {
              return 'locale-de-practice';
            }
            if (id.includes('/src/data/assessmentsGermanOverlay')) return 'locale-de-assessments';
            if (id.includes('/src/data/sentencesA1')) return 'data-a1';
            if (id.includes('/src/data/sentencesA2')) return 'data-a2';
            if (id.includes('/src/data/sentencesB1')) return 'data-b1';
            if (id.includes('/src/data/sentencesB2')) return 'data-b2';
            if (id.includes('/src/data/sentencesC1')) return 'data-c1';
            if (
              id.includes('/src/data/grammarCatalog') ||
              id.includes('/src/data/grammarSupplemental') ||
              id.includes('/src/data/grammarTargetMap')
            ) {
              return 'data-grammar';
            }
            if (id.includes('/src/data/readings')) return 'data-readings';
            if (
              id.includes('/src/data/assessments') ||
              id.includes('/src/data/unitAssessments')
            ) {
              return 'data-assessments';
            }
            if (id.includes('/src/data/readingProduction')) {
              return 'data-reading-prod-31';
            }
            if (id.includes('/src/data/interactiveDialogue')) {
              return 'data-dialogues-31';
            }
            if (
              id.includes('/src/data/contextualGrammarClozeBank') ||
              id.includes('/src/data/sentenceTransformationBank') ||
              id.includes('/src/data/sentenceVariationBank') ||
              id.includes('/src/data/supplementaryPractice')
            ) {
              return 'data-practice-31';
            }
            return undefined;
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
