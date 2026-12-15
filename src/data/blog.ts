// ─────────────────────────────────────────────────────────────
//  BLOG  ·  datos de los artículos.
//
//  Para publicar un artículo: añadir un objeto a `posts` (abajo). Nada más:
//  la página /blog, la ficha, el tiempo de lectura y los relacionados salen solos.
//  Después, añadir su URL a `public/sitemap.xml` (ver §18 del CLAUDE.md).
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
//  - Cada artículo se aprueba con el cliente ANTES de entrar a `posts`.
// ─────────────────────────────────────────────────────────────

/** Bloques de contenido. Texto plano + un par de marcas en línea (ver PostBody). */
export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'callout'; title?: string; text: string }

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
  title: string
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
  body: BlogBlock[]
}

// ─────────────────────────────────────────────────────────────
//  ARTÍCULOS  ·  vacío a propósito hasta que el cliente apruebe los primeros.
// ─────────────────────────────────────────────────────────────
export const posts: BlogPost[] = []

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

/** Artículos de la misma categoría, sin contar el actual. */
export function relatedPosts(post: BlogPost, max = 2) {
  return sortedPosts(posts.filter((p) => p.slug !== post.slug && p.category === post.category)).slice(
    0,
    max,
  )
}

/** Tiempo de lectura a ~200 palabras por minuto (mínimo 1). */
export function readMinutes(post: BlogPost) {
  const words = post.body
    .map((b) => {
      if (b.type === 'ul' || b.type === 'ol') return b.items.join(' ')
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
