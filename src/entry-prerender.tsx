// ─────────────────────────────────────────────────────────────
//  PRERENDER  ·  solo corre en el build (`scripts/prerender.mjs`).
//
//  Entrega la lista de páginas con sus metadatos y, para el blog, el HTML ya
//  escrito. La portada, /red y /trabaja llevan solo metadatos: su contenido lo
//  sigue dibujando el navegador.
// ─────────────────────────────────────────────────────────────
import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { blogMeta, postMeta, staticPages, type PageMeta } from './config/seo'
import { AccessibilityProvider } from './context/AccessibilityContext'
import { posts } from './data/blog'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import { RouterProvider } from './router'

export { headTags, SITE_URL } from './config/seo'
export type { HeadTag, PageMeta } from './config/seo'

export interface PrerenderPage {
  meta: PageMeta
  html: string
}

function render(path: string, page: ReactNode) {
  return renderToStaticMarkup(
    <AccessibilityProvider>
      <RouterProvider initialPath={path}>{page}</RouterProvider>
    </AccessibilityProvider>,
  )
}

export function pages(): PrerenderPage[] {
  return [
    ...Object.values(staticPages).map((meta) => ({ meta, html: '' })),
    { meta: blogMeta(posts), html: render('/blog', <BlogPage />) },
    ...posts.map((post) => ({
      meta: postMeta(post),
      html: render(`/blog/${post.slug}`, <BlogPostPage slug={post.slug} />),
    })),
  ]
}
