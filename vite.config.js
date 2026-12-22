import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

// The one setting for where the site lives. The deploy workflow fills it in
// from the GitHub Pages configuration, so adding a custom domain needs no code change.
const base = `${(process.env.BASE_PATH ?? '').replace(/\/+$/, '')}/`

function githubPagesFiles() {
  let outDir
  return {
    name: 'github-pages-files',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      // Pages serves 404.html for unknown paths, which lets direct links open.
      copyFileSync(join(outDir, 'index.html'), join(outDir, '404.html'))
      writeFileSync(join(outDir, '.nojekyll'), '')
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), githubPagesFiles()],
})
