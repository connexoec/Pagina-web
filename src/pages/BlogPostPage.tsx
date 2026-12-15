import { lazy, Suspense } from 'react'
import Navbar from '../components/Navbar'
import PostBody from '../components/blog/PostBody'
import PostCard, { CategoryChip, PostCover, PostMeta } from '../components/blog/PostCard'
import { ArrowIcon, WhatsappIcon } from '../components/icons'
import { findPost, relatedPosts } from '../data/blog'
import { ecosystems } from '../data/ecosystems'
import { wa, waMsg } from '../config/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { Link } from '../router'

const Footer = lazy(() => import('../components/Footer'))

// ─────────────────────────────────────────────────────────────
//  ARTÍCULO · /blog/<slug>
//  Columna de lectura angosta (≈ 65 caracteres por línea), cierre con CTA a
//  WhatsApp (jamás a un registro: no existe auto-registro, §0) y relacionados.
//  Si el slug no existe, se dice claro y se marca `noindex`.
// ─────────────────────────────────────────────────────────────

function BackLink() {
  return (
    <Link
      href="/blog"
      className="inline-flex items-center gap-2 text-xs text-white/40 transition-colors hover:text-connexo"
    >
      <ArrowIcon className="h-3.5 w-3.5 rotate-180" />
      Todos los artículos
    </Link>
  )
}

export default function BlogPostPage({ slug }: { slug: string }) {
  const post = findPost(slug)

  usePageMeta({
    title: post ? `${post.title} · Blog Connexo` : 'Artículo no encontrado · Blog Connexo',
    description: post?.excerpt,
    noindex: !post,
  })

  if (!post) {
    return (
      <div className="min-h-screen bg-abyss-950 text-white/90">
        <Navbar />
        <main className="section-pad flex min-h-[70vh] flex-col items-center justify-center pt-28 pb-20 text-center">
          <h1 className="font-heading text-3xl text-white sm:text-4xl">
            Ese artículo no existe.
          </h1>
          <p className="mt-4 max-w-md text-white/55">
            Puede que el enlace esté mal escrito o que lo hayamos movido. Lo que sí
            hay publicado está en el blog.
          </p>
          <Link href="/blog" className="btn-cta group mt-8">
            VER EL BLOG
            <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </main>
        <Suspense fallback={<div className="min-h-[280px] bg-abyss-950" aria-hidden />}>
          <Footer />
        </Suspense>
      </div>
    )
  }

  const eco = post.ecosystem ? ecosystems.find((e) => e.id === post.ecosystem) : undefined
  const related = relatedPosts(post)

  return (
    <div className="min-h-screen bg-abyss-950 text-white/90">
      <Navbar />

      <main>
        <article>
          {/* Encabezado */}
          <header className="relative overflow-hidden border-b border-white/[0.06] bg-abyss-900 pt-28 pb-12 sm:pt-36 sm:pb-16">
            <div className="pointer-events-none absolute inset-0 bg-grid-nodes [background-size:28px_28px] opacity-[0.1]" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-connexo/10 blur-[130px]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/85" />

            <div className="section-pad relative">
              <BackLink />

              <div className="mx-auto mt-8 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3">
                  <CategoryChip post={post} />
                  <PostMeta post={post} />
                </div>
                <h1 className="mt-5 font-heading text-3xl leading-[1.1] text-white sm:text-4xl lg:text-5xl">
                  {post.title}
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-white/60">{post.excerpt}</p>
              </div>
            </div>
          </header>

          {/* Portada + cuerpo */}
          <div className="section-pad pt-10 sm:pt-14">
            <PostCover
              post={post}
              className="mx-auto aspect-[16/7] max-w-3xl rounded-2xl border border-white/[0.07]"
            />

            <div className="mx-auto max-w-2xl pb-6 pt-4">
              <PostBody body={post.body} />
            </div>
          </div>
        </article>

        {/* Cierre: CTA a WhatsApp */}
        <section className="section-pad py-12">
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-connexo/30 bg-abyss-800 p-7 text-center sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-grid-nodes [background-size:22px_22px] opacity-[0.12]" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-connexo/20 blur-3xl" />

            <div className="relative">
              <p className="font-heading text-2xl leading-tight text-white sm:text-3xl">
                {eco
                  ? `¿Tu negocio es de ${eco.name}? Pide tu perfil.`
                  : '¿Quieres un perfil así para tu negocio?'}
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm text-white/55">
                Escríbenos por WhatsApp y te contamos cómo arrancar. La cuenta la
                creamos nosotros: no hay formularios ni registros de por medio.
              </p>
              <a
                href={wa(eco ? waMsg.ecosystem(eco.name) : waMsg.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta group mt-7"
              >
                <WhatsappIcon className="h-5 w-5" />
                ESCRIBIR POR WHATSAPP
                <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </section>

        {/* Relacionados (misma categoría) */}
        {related.length > 0 && (
          <section className="section-pad pb-20">
            <h2 className="mb-6 font-heading text-xl text-white sm:text-2xl">
              Sigue leyendo
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {related.map((p, i) => (
                <PostCard key={p.slug} post={p} index={i} />
              ))}
            </div>
          </section>
        )}

        <div className="section-pad pb-16 text-center">
          <BackLink />
        </div>
      </main>

      <Suspense fallback={<div className="min-h-[280px] bg-abyss-950" aria-hidden />}>
        <Footer />
      </Suspense>
    </div>
  )
}
