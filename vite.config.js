import { defineConfig } from 'vite'

// Multi-page setup: Home, Prices, Service (All-on-4).
// base:'./' keeps asset URLs relative so the build works on any host or subpath.
export default defineConfig({
  base: './',
  server: { host: true, port: 5173 },
  build: {
    target: 'es2019',
    cssMinify: true,
    rollupOptions: {
      input: {
        main: 'index.html',
        prices: 'prices.html',
        service: 'service.html',
      },
    },
  },
})
