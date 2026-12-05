import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

function classComponentReload() {
  let lastReload = 0
  return {
    name: 'class-component-reload',
    async handleHotUpdate({ file, read, server }) {
      if (/\.[jt]sx$/.test(file)) {
        const code = await read()
        if (/extends\s+(React\.)?(Pure)?Component\b/.test(code)) {
          const now = Date.now()
          if (now - lastReload > 150) {
            lastReload = now
            server.ws.send({ type: 'full-reload' })
          }
          return []
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    classComponentReload(),
  ],
  server: {
    watch: {
      usePolling: true,
      interval: 100,
    },
  },
})
