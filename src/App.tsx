import { Suspense } from 'react'
import { RouterProvider, useRouter } from './router'
import Landing from './Landing'
import { FilmGrain, Spotlight } from './components/fx/Ambient'
import ReadingRuler from './components/ReadingRuler'
import SpeechReader from './components/SpeechReader'
import { staticPages } from './config/seo'
import { usePageMeta } from './hooks/usePageMeta'
import { BlogPage, BlogPostPage, matchBlog, RedPage, TrabajaPage } from './routes'

function Routes() {
  const { path } = useRouter()
  const blog = matchBlog(path)

  // Título y metadatos de la ruta. Las páginas del blog ponen los suyos (los de
  // cada artículo dependen del post).
  usePageMeta(
    blog
      ? null
      : path === '/red' || path === '/trabaja'
        ? staticPages[path]
        : staticPages['/'],
  )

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
