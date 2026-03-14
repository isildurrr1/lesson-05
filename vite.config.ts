import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'app': path.resolve(__dirname, 'src/1-app'),
      'pages': path.resolve(__dirname, 'src/2-pages'),
      'widgets': path.resolve(__dirname, 'src/3-widgets'),
      'features': path.resolve(__dirname, 'src/4-features'),
      'entities': path.resolve(__dirname, 'src/5-entities'),
      'shared': path.resolve(__dirname, 'src/6-shared'),
    },
  },
})
