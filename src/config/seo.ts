// ─────────────────────────────────────────────────────────────
//  SEO  ·  única fuente de los metadatos de cada ruta.
//
//  Lo usan dos sitios con los mismos datos: el navegador (`hooks/usePageMeta`)
//  y el build (`entry-prerender.tsx`), que deja un HTML propio por ruta. Así
//  los buscadores y las redes que no ejecutan JavaScript ven lo mismo que el
//  visitante.
//
//  ⚠️ Este módulo viaja en el paquete principal: de `data/blog` solo importa
//  TIPOS, nunca los artículos.
// ─────────────────────────────────────────────────────────────
import type { BlogPost } from '../data/blog'
import { site } from './site'

/** Host de la landing (§17). El `www` es la app y el apex no resuelve. */
export const SITE_URL = 'https://web.connexoapp.com'
const DEFAULT_IMAGE = '/og/connexo.png'

export interface PageMeta {
  path: string
  title: string
  description: string
  noindex?: boolean
  /** Ruta a un PNG/JPG 1200×630. */
  image?: string
  imageAlt?: string
  article?: { published: string; modified: string }
  jsonLd?: object[]
}

export interface HeadTag {
  tag: 'meta' | 'link' | 'script'
  attrs: Record<string, string>
  text?: string
}

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).href
}

const meta = (name: string, content: string): HeadTag => ({
  tag: 'meta',
  attrs: { name, content },
})
const property = (name: string, content: string): HeadTag => ({
  tag: 'meta',
  attrs: { property: name, content },
})

/** Todo lo que va en el `<head>` además del `<title>`. */
export function headTags(page: PageMeta): HeadTag[] {
  const url = absoluteUrl(page.path)
  const image = absoluteUrl(page.image ?? DEFAULT_IMAGE)
  const imageAlt = page.imageAlt ?? 'Connexo, perfil digital NFC'

  const tags: HeadTag[] = [
    meta('description', page.description),
    { tag: 'link', attrs: { rel: 'canonical', href: url } },
    property('og:type', page.article ? 'article' : 'website'),
    property('og:locale', 'es_EC'),
    property('og:site_name', 'Connexo'),
    property('og:title', page.title),
    property('og:description', page.description),
    property('og:url', url),
    property('og:image', image),
    property('og:image:width', '1200'),
    property('og:image:height', '630'),
    property('og:image:alt', imageAlt),
    meta('twitter:card', 'summary_large_image'),
    meta('twitter:title', page.title),
    meta('twitter:description', page.description),
    meta('twitter:image', image),
  ]

  if (page.article) {
    tags.push(
      property('article:published_time', page.article.published),
      property('article:modified_time', page.article.modified),
    )
  }
  if (page.noindex) tags.push(meta('robots', 'noindex'))

  for (const data of page.jsonLd ?? []) {
    tags.push({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      // `<` escapado: un texto con `</script>` no puede cerrar la etiqueta.
      text: JSON.stringify(data).replace(/</g, '\\u003c'),
    })
  }
  return tags
}

// ─── Datos estructurados (schema.org) ─────────────────────────

const ORG_ID = `${SITE_URL}/#organizacion`

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Connexo',
  alternateName: 'Connexo Ecuador',
  url: `${SITE_URL}/`,
  logo: absoluteUrl('/favicon-512.png'),
  email: site.email,
  sameAs: [site.app],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: site.phoneDisplay.replace(/\s/g, ''),
    areaServed: 'EC',
    availableLanguage: 'es',
  },
}

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Connexo',
  url: `${SITE_URL}/`,
  inLanguage: 'es-EC',
  publisher: { '@id': ORG_ID },
}

function breadcrumbs(trail: [name: string, path: string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  }
}

// ─── Páginas fijas ────────────────────────────────────────────

export const staticPages = {
  '/': {
    path: '/',
    title: 'Connexo Ecuador · Tarjeta NFC y perfil digital para tu negocio',
    description:
      'Connexo es el perfil digital NFC que vende por ti: catálogo, reservas, club de clientes y pedidos rastreables. Nueve plantillas según tu rubro. Hecho en Ecuador.',
    jsonLd: [organization, website],
  },
  '/red': {
    path: '/red',
    title: 'RED CONNEXO · Directorio de emprendedores y negocios',
    description:
      'El directorio de negocios con perfil Connexo: busca por nombre o por rubro y entra directo al perfil de cada emprendedor.',
    jsonLd: [breadcrumbs([['Inicio', '/'], ['RED CONNEXO', '/red']])],
  },
  '/trabaja': {
    path: '/trabaja',
    title: 'Trabaja con Connexo: vendedores y voluntariado en Ecuador',
    description:
      'Súmate como vendedor o distribuidor de Connexo, o como voluntario en accesibilidad. Postula en línea y agenda tu entrevista.',
    jsonLd: [breadcrumbs([['Inicio', '/'], ['Trabaja con nosotros', '/trabaja']])],
  },
} satisfies Record<string, PageMeta>

// ─── Blog ─────────────────────────────────────────────────────

export function blogMeta(posts: BlogPost[]): PageMeta {
  return {
    path: '/blog',
    title: 'Blog Connexo: tarjetas NFC, menús con QR y cómo vender más',
    description:
      'Guías sobre tarjetas NFC, perfiles digitales, menús con QR, reservas y cobros para negocios de Ecuador. Sin humo y sin relleno.',
    // Un índice sin artículos no se indexa.
    noindex: posts.length === 0,
    image: '/og/blog.jpg',
    imageAlt: 'Connexo: conecta, comparte, crece',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Blog Connexo',
        url: absoluteUrl('/blog'),
        inLanguage: 'es-EC',
        publisher: { '@id': ORG_ID },
        blogPost: posts.map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: absoluteUrl(`/blog/${p.slug}`),
          datePublished: p.date,
        })),
      },
      breadcrumbs([['Inicio', '/'], ['Blog', '/blog']]),
    ],
  }
}

/** Quita las marcas en línea (**negrita**, [texto](url)) de una respuesta. */
function plain(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '')
}

export function postMeta(post: BlogPost): PageMeta {
  const path = `/blog/${post.slug}`
  const title = post.seoTitle ?? post.title
  const image = post.ogImage ?? DEFAULT_IMAGE
  const modified = post.updated ?? post.date
  const questions = post.body.flatMap((b) => (b.type === 'faq' ? b.items : []))

  const jsonLd: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      image: absoluteUrl(image),
      datePublished: post.date,
      dateModified: modified,
      inLanguage: 'es-EC',
      mainEntityOfPage: absoluteUrl(path),
      author: organization,
      publisher: organization,
    },
    breadcrumbs([['Inicio', '/'], ['Blog', '/blog'], [post.title, path]]),
  ]

  if (questions.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: questions.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: plain(item.a) },
      })),
    })
  }

  return {
    path,
    title: title.includes('Connexo') ? title : `${title} | Connexo`,
    description: post.excerpt,
    image,
    imageAlt: post.coverAlt,
    article: { published: post.date, modified },
    jsonLd,
  }
}

export function missingPostMeta(slug: string): PageMeta {
  return {
    path: `/blog/${slug}`,
    title: 'Artículo no encontrado · Blog Connexo',
    description: 'Ese artículo no existe. Mira lo que hay publicado en el blog de Connexo.',
    noindex: true,
  }
}
