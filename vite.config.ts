import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  server: {
    // Not 5173: a browser that opened the Docker build there has its service worker, which would
    // answer with that build instead of the development server.
    port: 5174,
    strictPort: true,
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // A new build takes over as soon as it is installed, and the open page reloads once.
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        id: '/',
        name: 'RSVP',
        short_name: 'RSVP',
        description: 'Create events, invite people and answer invitations.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        theme_color: '#ffffff',
        background_color: '#f0f6f5',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          {
            src: '/icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // The app shell only. config.json (the API URL) and API responses are never cached: there
        // is no runtimeCaching, and *.json is not in this list.
        globPatterns: ['**/*.{js,css,html,woff2}'],
        navigateFallback: '/index.html',
        // Opening a real file or /healthz in a tab shows the server's answer, not the app. Workbox
        // tests the path plus the query string, and a dot in the query doesn't make it a file.
        navigateFallbackDenylist: [/^\/healthz(\?|$)/, /^[^?]*\.[^/?]+(\?|$)/],
        cleanupOutdatedCaches: true,
        // The plugin only sets these two itself when it also injects the registration.
        skipWaiting: true,
        clientsClaim: true,
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts',
    restoreMocks: true,
    unstubGlobals: true,
    coverage: {
      provider: 'v8',
      // Every source file counts, including the ones no test imports.
      include: ['src/**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}'],
      exclude: ['src/**/*.test.*'],
      reporter: ['text', 'lcov'],
    },
  },
});
