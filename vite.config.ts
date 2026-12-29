import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/sts/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: '极简杀戮尖塔',
        short_name: '杀戮尖塔',
        start_url: '/sts/',
        scope: '/sts/',
        display: 'fullscreen',
        background_color: '#0f1419',
        theme_color: '#0f1419',
        icons: [
          { src: '/sts/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/sts/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,mjs,css,html,ico,png,svg,json,woff2,wasm}'],
        globIgnores: ['**/eruda-*.js'],
        cleanupOutdatedCaches: true,
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
      },
      devOptions: { enabled: false },
    }),
  ],
});
