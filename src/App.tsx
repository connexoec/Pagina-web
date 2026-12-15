import { lazy, Suspense, useEffect } from 'react'
import { RouterProvider, useRouter } from './router'
import Landing from './Landing'
import { FilmGrain, Spotlight } from './components/fx/Ambient'
import ReadingRuler from './components/ReadingRuler'
import SpeechReader from './components/SpeechReader'

// La RED CONNEXO es una página aparte: su código no viaja con la portada.
const RedPage = lazy(() => import('./pages/RedPage'))
// "Trabaja con nosotros" — también lazy: su código (2 formularios) no viaja
// con la portada.
const TrabajaPage = lazy(() => import('./pages/TrabajaPage'))
// Blog: índice y artículo son chunks aparte (los textos de los artículos no
// viajan con la portada).
const BlogPage = lazy(() => import('./pages/BlogPage'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'))

const TITLES: Record<string, string> = {
  '/': 'Connexo · Tu identidad digital como motor de ventas',
  '/red': 'RED CONNEXO · El directorio de emprendedores de Connexo',
  '/trabaja': 'Trabaja con nosotros · Connexo',
}

/**
 * `/blog` y `/blog/<slug>` (con o sin barra final). Devuelve `null` si la ruta
 * no es del blog; `slug` vacío = el índice.
 */
function matchBlog(path: string): { slug: string } | null {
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

function Routes() {
  const { path } = useRouter()
  const blog = matchBlog(path)

  // El <title> acompaña a la ruta: importa para el historial y para compartir.
  // Las páginas del blog fijan el suyo (el de cada artículo depende del post).
  useEffect(() => {
    if (blog) return
    document.title = TITLES[path] ?? TITLES['/']
  }, [path, blog])

  if (blog) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-abyss-950" aria-hidden />}>
        {blog.slug ? <BlogPostPage slug={blog.slug} /> : <BlogPage />}
      </Suspense>
    )
  }

  if (path === '/red') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-abyss-950" aria-hidden />}>
        <RedPage />
      </Suspense>
    )
  }

  if (path === '/trabaja') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-abyss-950" aria-hidden />}>
        <TrabajaPage />
      </Suspense>
    )
  }

  // Cualquier otra ruta cae en la portada.
  return <Landing />
}

export default function App() {
  return (
    <RouterProvider>
      {/* Atmósfera global — vive por encima de las rutas para no remontarse
          en cada navegación (el grano parpadearía). */}
      <FilmGrain />
      <Spotlight />
      {/* Accesibilidad global, sobre todas las rutas (§13). */}
      <ReadingRuler />
      <SpeechReader />
      <Routes />
    </RouterProvider>
  )
}
