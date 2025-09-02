import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['favicon.ico', 'robots.txt', 'apple-touch-icon.png'],
      workbox: {
        // --- SOLUCIÓN: Agrega estas dos líneas críticas ---
        navigateFallback: '/index.html', // Sirve index.html para cualquier ruta no cacheadas
        navigateFallbackDenylist: [/^\/api/], // (Opcional) Excluye rutas de API de esta regla
        // --- Fin de la solución ---
        globPatterns: ['**/*.{js,css,html,png,svg,ico}'],
        // Estrategia para precache (esto ya lo tienes)
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/pokeapi\.co\/api\/v2\/.*/i,
            handler: 'NetworkFirst', 
            options: {
              networkTimeoutSeconds: 3,
              cacheName: 'pokeapi-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 * 7 // 1 semana
              },
              cacheableResponse: {
                statuses: [0, 200] // Cachea respuestas con estos códigos de estado 0 y 200
              }
            }
          }
        ]
      },
      manifest: {
        name: 'App de Demostración',
        short_name: 'Demo PWA',
        description: 'Demostración de VitePWA con React y Vite',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        screenshots: [
          {
            src: '/screenshot/screem1.png',
            sizes: '700x700',
            type: 'image/png',
            form_factor: 'narrow'
          },
          {
            src: '/screenshot/screem2.png',
            sizes: '1500x1044',
            type: 'image/png',
            form_factor: 'wide'
          }
        ],
        icons: [
          {
            src: '/icons/icon-192-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          }
        ]
      },
      // ↓↓↓ AGREGAR ESTAS OPCIONES ↓↓↓
      devOptions: {
        enabled: false, // Deshabilita PWA en desarrollo para evitar conflictos
        type: 'module' 
      }
    })
  ],
  // ↓↓↓ AGREGAR ESTO TAMBIÉN ↓↓↓
  build: {
    outDir: 'dist',
    sourcemap: false
  },
  preview: {
    port: 4173,
    strictPort: true
  }
})