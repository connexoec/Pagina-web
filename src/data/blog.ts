// ─────────────────────────────────────────────────────────────
//  BLOG  ·  datos de los artículos.
//
//  Para publicar un artículo: mover su objeto de `blog-drafts.ts` a `published`
//  (abajo). Nada más: la página /blog, la ficha, los metadatos, su HTML estático
//  y el sitemap salen solos en el build (§18 del CLAUDE.md).
//
//  ⚠️ REGLAS DE CONTENIDO (SSOT, §0 del CLAUDE.md)
//  - Solo se afirma lo que existe en el Manual de Capacitación de Connexo.
//    El manual es CONFIDENCIAL: se usa para verificar, nunca se cita ni se
//    copian rutas del panel, nombres de scripts, roles ni credenciales.
//  - No hay auto-registro, no hay IA en el producto, no hay dominio propio y las
//    reservas son "parciales" en PRO. Todo CTA va a WhatsApp o a la tienda.
//  - Nada de cifras de comisiones/sueldos del plan de vendedores (§14).
//  - Los negocios de demostración (capturas de /perfiles) son ficticios: no se
//    presentan como clientes. Un negocio real solo se nombra si dio permiso.
//  - Cada artículo se aprueba con el cliente ANTES de entrar a `published`.
// ─────────────────────────────────────────────────────────────
import { draftPosts } from './blog-drafts'

/** Bloques de contenido. Texto plano + un par de marcas en línea (ver PostBody). */
export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'callout'; title?: string; text: string }
  /** Apertura narrativa: la escena con la que arranca el artículo. */
  | { type: 'scene'; text: string }
  /** Comparación. La primera celda de cada fila hace de encabezado de fila. */
  | { type: 'table'; head: string[]; rows: string[][] }
  /** Preguntas y respuestas visibles; además salen como datos estructurados. */
  | { type: 'faq'; items: { q: string; a: string }[] }

export const categories = [
  { id: 'producto', name: 'Cómo funciona' },
  { id: 'rubros', name: 'Para tu rubro' },
  { id: 'ventas', name: 'Vender y cobrar' },
  { id: 'causa', name: 'Causa' },
] as const

export type BlogCategoryId = (typeof categories)[number]['id']

export interface BlogPost {
  /** Va en la URL: /blog/<slug>. Minúsculas, sin tildes, con guiones. No cambiarlo
   *  una vez publicado (rompería los enlaces compartidos y el índice de Google). */
  slug: string
  /** El titular que se lee en la página (puede ser el artístico). */
  title: string
  /** `<title>` de buscadores y redes: la búsqueda primero, ≤ 60 caracteres. */
  seoTitle?: string
  /** 1–2 frases. Sale en la tarjeta y como meta description (≈150 caracteres). */
  excerpt: string
  /** Fecha de publicación, ISO: 'AAAA-MM-DD'. */
  date: string
  category: BlogCategoryId
  /** Plantilla (id de `data/ecosystems.ts`) a la que apunta el artículo. Si la
   *  lleva, el cierre invita a pedir justo ese perfil. */
  ecosystem?: string
  /** Imagen de portada (`public/blog/…`). Sin ella se dibuja una constelación
   *  única a partir del slug. Proporción recomendada 16:9. */
  cover?: string
  coverAlt?: string
  /** PNG/JPG 1200×630 para compartir: las redes no leen SVG. */
  ogImage?: string
  /** Fecha del último cambio de fondo, si lo hubo. */
  updated?: string
  /** Lo pone `posts` a los borradores; no se escribe a mano. */
  draft?: boolean
  body: BlogBlock[]
}

// ─────────────────────────────────────────────────────────────
//  ARTÍCULOS PUBLICADOS  ·  vacío hasta que el cliente apruebe los primeros.
// ─────────────────────────────────────────────────────────────
const published: BlogPost[] = []

/** Lo que muestra el blog. En desarrollo suma los borradores, marcados. */
export const posts: BlogPost[] = [
  ...published,
  ...(import.meta.env.DEV ? draftPosts().map((p) => ({ ...p, draft: true })) : []),
]

// ─── Utilidades ───────────────────────────────────────────────

export function categoryName(id: BlogCategoryId) {
  return categories.find((c) => c.id === id)?.name ?? id
}

/** Más nuevos primero. */
export function sortedPosts(list: BlogPost[] = posts) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date))
}

export function findPost(slug: string) {
  return posts.find((p) => p.slug === slug)
}

/** Para seguir leyendo: primero la misma categoría, luego lo demás. */
export function relatedPosts(post: BlogPost, max = 2) {
  const others = sortedPosts(posts.filter((p) => p.slug !== post.slug))
  return [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, max)
}

/** Tiempo de lectura a ~200 palabras por minuto (mínimo 1). */
export function readMinutes(post: BlogPost) {
  const words = post.body
    .map((b) => {
      if (b.type === 'ul' || b.type === 'ol') return b.items.join(' ')
      if (b.type === 'table') return [b.head, ...b.rows].flat().join(' ')
      if (b.type === 'faq') return b.items.map((i) => `${i.q} ${i.a}`).join(' ')
      return b.text
    })
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

/** '2026-12-15' → '15 de diciembre de 2026'. Se fija el mediodía para que la zona
 *  horaria del visitante no corra el día. */
export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('es-EC', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
