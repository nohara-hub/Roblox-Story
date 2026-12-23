import { defineConfig } from 'vite'
import path from 'node:path'
export default defineConfig({
  base: './',
  resolve: { alias: [{ find: /^three\/addons\/(.*)$/, replacement: path.resolve('node_modules/three/examples/jsm/$1') }] },
  build: { chunkSizeWarningLimit: 2500 }
})
