import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { BETA } from './src/lib/site.js'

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
      // Real files, so search engines are not told these pages are missing.
      // Each person too, so opening or reloading their link is not logged as an error.
      const people = JSON.parse(readFileSync('src/data/profiles.json', 'utf8'))
        .filter((p) => p.published && (BETA || p.role !== 'test'))
        .map((p) => `p/${p.slug}`)
      for (const page of ['about', 'rights', 'contact', 'favorites', 'account', 'review', ...people]) {
        mkdirSync(join(outDir, page), { recursive: true })
        copyFileSync(join(outDir, 'index.html'), join(outDir, page, 'index.html'))
      }
      writeFileSync(join(outDir, '.nojekyll'), '')
    },
  }
}

// The built-in profiles ship to every visitor, so leave out names, anyone unpublished
// and, after launch, test users.
function publicProfilesOnly() {
  return {
    name: 'public-profiles-only',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('src/data/profiles.json')) return
      const shown = JSON.parse(code).filter((p) => p.published && (BETA || p.role !== 'test'))
      return { code: JSON.stringify(shown.map(({ name, credit, ...profile }) => profile)), map: null }
    },
  }
}

export default defineConfig({
  base,
  plugins: [publicProfilesOnly(), react(), githubPagesFiles()],
})
