import { lazy, Suspense, useMemo, useState } from 'react'
import Navbar from '../components/Navbar'
import PostCard from '../components/blog/PostCard'
import { ArrowIcon, BookIcon } from '../components/icons'
import { categories, posts, sortedPosts, type BlogCategoryId } from '../data/blog'
import { blogMeta } from '../config/seo'
import { usePageMeta } from '../hooks/usePageMeta'
import { Link } from '../router'

const Footer = lazy(() => import('../components/Footer'))
const META = blogMeta(posts)

// ─────────────────────────────────────────────────────────────
//  BLOG · página propia (/blog)
//  Índice de artículos: el más nuevo destacado y el resto en rejilla.
//  Con `posts` vacío (data/blog.ts) muestra un estado vacío honesto y se marca
//  `noindex`: Google no debe indexar una página sin contenido.
// ─────────────────────────────────────────────────────────────

/** Textura de la portada: rejilla de nodos + halo naranja. Barata y estática. */
function HeaderBackdrop() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-grid-nodes [background-size:28px_28px] opacity-[0.12]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-connexo/10 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/85" />
    </>
  )
}

function EmptyState() {
  return (
    <div className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-dashed border-white/[0.12] bg-black/30 p-8 text-center sm:p-12">
      <div className="pointer-events-none absolute inset-0 bg-grid-nodes [background-size:20px_20px] opacity-[0.12]" />

      <div className="relative">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 text-connexo">
          <BookIcon className="h-7 w-7" />
        </span>

        <p className="mt-6 font-heading text-2xl text-white sm:text-3xl">
          Todavía no hay nada publicado.
        </p>
        <p className="mx-auto mt-4 max-w-md text-white/55">
          Aquí va a vivir lo que vale la pena contar: cómo funciona Connexo por
          dentro, qué le sirve a cada rubro y cómo sacarle el jugo a tu perfil.
          No vamos a rellenar la página para que parezca llena.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/#ecosistemas" className="btn-outline">
            Ver los ecosistemas
          </Link>
          <Link href="/red" className="btn-outline">
            Entrar a la RED CONNEXO
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function BlogPage() {
  const [category, setCategory] = useState<BlogCategoryId | 'todos'>('todos')

  const isEmpty = posts.length === 0

  usePageMeta(META)

  // Solo se ofrecen las categorías que tienen algo adentro.
  const activeCategories = useMemo(
    () => categories.filter((c) => posts.some((p) => p.category === c.id)),
    [],
  )

  const list = useMemo(
    () => sortedPosts(category === 'todos' ? posts : posts.filter((p) => p.category === category)),
    [category],
  )

  return (
    <div className="min-h-screen bg-abyss-950 text-white/90">
      <Navbar />

      <main>
        {/* Banner de marca. `pt-16` = alto de la barra: el logo naranja no puede
            quedar encima del naranja. En pantallas angostas se recortan solo los
            lados; el lema, que va al centro, se ve entero. */}
        <div className="bg-black pt-16">
          <img
            src="/blog/banner.webp"
            alt="Connexo: conecta, comparte, crece"
            width={1920}
            height={600}
            fetchPriority="high"
            className="block aspect-[8/5] max-h-[600px] w-full object-cover sm:aspect-[12/5] lg:aspect-[16/5]"
          />
        </div>

        {/* Encabezado de la página */}
        <section className="relative overflow-hidden border-b border-white/[0.06] bg-abyss-900 py-10 sm:py-14">
          <HeaderBackdrop />
          <div className="section-pad relative">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-xs text-white/40 transition-colors hover:text-connexo"
            >
              <ArrowIcon className="h-3.5 w-3.5 rotate-180" />
              Volver a Connexo
            </Link>

            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-heading text-4xl leading-[1.05] text-white sm:text-5xl lg:text-6xl">
                BLOG CONNEXO
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base text-white/60 sm:text-lg">
                Cómo funciona Connexo por dentro, qué le sirve a cada rubro y cómo
                sacarle el jugo a tu perfil. Sin humo y sin relleno.
              </p>
            </div>
          </div>
        </section>

        {/* Artículos */}
        <section className="relative bg-abyss-950 py-14 sm:py-20">
          <div className="section-pad">
            {isEmpty ? (
              <EmptyState />
            ) : (
              <>
                {/* Filtros: solo cuando hay más de una categoría con artículos */}
                {activeCategories.length > 1 && (
                  <div className="mb-10 flex flex-wrap justify-center gap-2">
                    {[{ id: 'todos' as const, name: 'Todos' }, ...activeCategories].map((c) => {
                      const active = category === c.id
                      return (
                        <button
                          key={c.id}
                          onClick={() => setCategory(c.id)}
                          aria-pressed={active}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? 'border-connexo bg-connexo text-black'
                              : 'border-white/10 text-white/55 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {c.name}
                        </button>
                      )
                    })}
                  </div>
                )}

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((post, i) => (
                    <PostCard key={post.slug} post={post} index={i} featured={i === 0} />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Suspense fallback={<div className="min-h-[280px] bg-abyss-950" aria-hidden />}>
        <Footer />
      </Suspense>
    </div>
  )
}
