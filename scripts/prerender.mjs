// Corre después de `vite build`. Escribe en dist/ un HTML por ruta (con su
// título, descripción, Open Graph y datos estructurados; el blog además con el
// contenido) y genera el sitemap.xml. Ver §17 y §18 del CLAUDE.md.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

await build({
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-prerender.tsx',
    outDir: 'dist-ssr',
    copyPublicDir: false,
  },
})

const { pages, headTags, SITE_URL } = await import(
  pathToFileURL(resolve('dist-ssr/entry-prerender.js')).href
)

const escape = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function head(meta) {
  const tags = headTags(meta).map(({ tag, attrs, text }) => {
    const attributes = Object.entries(attrs)
      .map(([key, value]) => `${key}="${escape(value)}"`)
      .join(' ')
    if (tag === 'script') return `<script ${attributes} data-seo>${text}</script>`
    return `<${tag} ${attributes} data-seo />`
  })
  return [`<title>${escape(meta.title)}</title>`, ...tags].join('\n    ')
}

const template = readFileSync('dist/index.html', 'utf8')
const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/
const ROOT = '<div id="root"></div>'

// Si index.html cambia y se pierden las marcas, mejor que el build falle.
if (!SEO_BLOCK.test(template) || !template.includes(ROOT)) {
  throw new Error('prerender: index.html perdió las marcas seo:start/seo:end o el #root vacío')
}

const list = pages()
for (const { meta, html } of list) {
  // Las animaciones de entrada dejan `opacity:0` escrito: fuera del HTML
  // estático, que se tiene que poder leer sin JavaScript.
  const body = html.replace(/ style="opacity:0;transform:[^"]*"/g, '')
  // Funciones en el reemplazo: un "$9" del texto no se interpreta como patrón.
  const out = template
    .replace(SEO_BLOCK, () => head(meta))
    .replace(ROOT, () => `<div id="root">${body}</div>`)

  const file = meta.path === '/' ? 'dist/index.html' : `dist${meta.path}/index.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, out)
}

const urls = list
  .filter(({ meta }) => !meta.noindex)
  .map(({ meta }) => {
    const lastmod = meta.article ? `\n    <lastmod>${meta.article.modified}</lastmod>` : ''
    return `  <url>\n    <loc>${new URL(meta.path, SITE_URL).href}</loc>${lastmod}\n  </url>`
  })

writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)

rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerender: ${list.length} páginas · ${urls.length} en el sitemap`)
