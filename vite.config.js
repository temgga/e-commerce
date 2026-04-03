import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Для GitHub Pages укажите имя репозитория в `base` (со слэшами).
 * Локально `npm run dev` использует `/` — см. условие ниже.
 */
const REPO_NAME = 'e-commerce'

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    tailwindcss(),
    // GitHub Pages: при прямом заходе на /repo/... отдаётся 404.html — копия SPA.
    {
      name: 'spa-404-for-github-pages',
      closeBundle() {
        if (command !== 'build') return
        const dist = resolve('dist')
        copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
      },
    },
  ],
  base: command === 'build' ? `/${REPO_NAME}/` : '/',
}))
