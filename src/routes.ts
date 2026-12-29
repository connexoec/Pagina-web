import { createElement, lazy, useState, type ComponentType } from 'react'

// ─────────────────────────────────────────────────────────────
//  RUTAS con su código aparte (lazy), que además se pueden precargar.
//
//  El blog sale del build con su HTML ya escrito. Si React montara encima antes
//  de tener el código de la página, se vería un parpadeo en negro: por eso
//  `main.tsx` llama a `preloadRoute` y solo después monta.
// ─────────────────────────────────────────────────────────────

function lazyRoute<P extends object>(factory: () => Promise<{ default: ComponentType<P> }>) {
  let loaded: ComponentType<P> | null = null
  const load = () =>
    factory().then((module) => {
      loaded = module.default
      return module
    })
  const Deferred = lazy(load)

  function Route(props: P) {
    // Se decide al montar: cambiar de componente a mitad remontaría la página.
    const [Component] = useState(() => (loaded ?? Deferred) as ComponentType<P>)
    return createElement(Component, props)
  }
  Route.preload = load
  return Route
}

// La RED CONNEXO y "Trabaja con nosotros" no viajan con la portada.
export const RedPage = lazyRoute(() => import('./pages/RedPage'))
export const TrabajaPage = lazyRoute(() => import('./pages/TrabajaPage'))
// Blog: índice y artículo son chunks aparte.
export const BlogPage = lazyRoute(() => import('./pages/BlogPage'))
export const BlogPostPage = lazyRoute(() => import('./pages/BlogPostPage'))

/**
 * `/blog` y `/blog/<slug>` (con o sin barra final). Devuelve `null` si la ruta
 * no es del blog; `slug` vacío = el índice.
 */
export function matchBlog(path: string): { slug: string } | null {
  const m = /^\/blog(?:\/([^/]+))?\/?$/.exec(path)
  if (!m) return null
  let slug = m[1] ?? ''
  try {
    slug = decodeURIComponent(slug)
  } catch {
    // %-secuencia mal formada: se usa tal cual y no encontrará artículo.
  }
  return { slug }
}

/** Baja el código de la ruta de entrada cuando su HTML ya viene escrito. */
export function preloadRoute(path: string): Promise<unknown> {
  const blog = matchBlog(path)
  if (!blog) return Promise.resolve()
  return (blog.slug ? BlogPostPage : BlogPage).preload()
}
