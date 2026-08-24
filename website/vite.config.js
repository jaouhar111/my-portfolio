import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // dist/ lives inside the project root; without this every build triggers a
    // full page reload in the dev server.
    watch: { ignored: ['**/dist/**'] },
  },
})
