import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from '../../router'
import { ArrowIcon } from '../icons'
import { categoryName, formatDate, readMinutes, type BlogPost } from '../../data/blog'

// ─────────────────────────────────────────────────────────────
//  Portada y tarjeta de un artículo.
// ─────────────────────────────────────────────────────────────

/** PRNG determinista: el mismo slug dibuja SIEMPRE la misma constelación. */
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

/**
 * Constelación única por artículo: nodos que se enlazan con sus vecinos más
 * cercanos — el mismo lenguaje de red que el Hero y la RED CONNEXO. SVG estático
 * (cero animación, cero JS por frame) y solo negro + #ff6600 (§2).
 */
function Constellation({ seed }: { seed: string }) {
  const { nodes, edges } = useMemo(() => {
    const rnd = mulberry32(hash(seed))
    const nodes = Array.from({ length: 10 }, (_, i) => ({
      x: 30 + rnd() * 340,
      y: 24 + rnd() * 172,
      r: i === 0 ? 4.5 : rnd() > 0.7 ? 3 : 2,
    }))
    const seen = new Set<string>()
    const edges: [number, number][] = []
    nodes.forEach((n, i) => {
      nodes
        .map((m, j) => ({ j, d: (n.x - m.x) ** 2 + (n.y - m.y) ** 2 }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2)
        .forEach(({ j }) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`
          if (!seen.has(key)) {
            seen.add(key)
            edges.push([i, j])
          }
        })
    })
    return { nodes, edges }
  }, [seed])

  return (
    <svg
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      <g stroke="#ff6600" strokeOpacity="0.28" strokeWidth="1">
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} />
        ))}
      </g>
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill="#ff6600"
          fillOpacity={i === 0 ? 0.85 : 0.5}
        />
      ))}
    </svg>
  )
}

/** Portada: la imagen del artículo si la tiene; si no, su constelación. */
export function PostCover({ post, className = '' }: { post: BlogPost; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-abyss-700 via-abyss-800 to-black ${className}`}
    >
      {post.cover ? (
        <img
          src={post.cover}
          alt={post.coverAlt ?? ''}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-grid-nodes [background-size:20px_20px] opacity-20" />
          <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-connexo/15 blur-2xl" />
          <Constellation seed={post.slug} />
        </>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-abyss-800/80 via-transparent to-transparent" />
    </div>
  )
}

/** Etiqueta de categoría — mismo chip que la RED CONNEXO. */
export function CategoryChip({ post }: { post: BlogPost }) {
  return (
    <>
      <span className="rounded-full border border-connexo/30 bg-connexo/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-connexo">
        {categoryName(post.category)}
      </span>
      {/* Solo se ve en desarrollo: en producción no hay borradores. */}
      {post.draft && (
        <span className="rounded-full border border-dashed border-white/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/70">
          Borrador
        </span>
      )}
    </>
  )
}

/** "15 de diciembre de 2026 · 4 min de lectura". */
export function PostMeta({ post, className = '' }: { post: BlogPost; className?: string }) {
  return (
    <p className={`text-xs text-white/40 ${className}`}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      {' · '}
      {readMinutes(post)} min de lectura
    </p>
  )
}

/**
 * Tarjeta del índice. `featured` = el artículo más nuevo: ocupa todo el ancho,
 * con la portada al lado en escritorio.
 */
export default function PostCard({
  post,
  index,
  featured = false,
}: {
  post: BlogPost
  index: number
  featured?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.05 }}
      className={featured ? 'md:col-span-2 lg:col-span-3' : ''}
    >
      <Link
        href={`/blog/${post.slug}`}
        className={`group flex h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-abyss-800 transition-colors duration-300 hover:border-connexo/50 ${
          featured ? 'flex-col md:flex-row' : 'flex-col'
        }`}
      >
        <PostCover
          post={post}
          className={featured ? 'h-52 shrink-0 md:h-auto md:w-[46%]' : 'h-40 shrink-0'}
        />

        <div className={`flex flex-1 flex-col p-5 ${featured ? 'md:p-9' : ''}`}>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <CategoryChip post={post} />
          </div>

          <h2
            className={`font-heading leading-tight text-white ${
              featured ? 'text-2xl sm:text-3xl' : 'text-xl'
            }`}
          >
            {post.title}
          </h2>

          <p
            className={`mt-3 text-sm leading-relaxed text-white/55 ${
              featured ? 'sm:text-base' : 'line-clamp-3'
            }`}
          >
            {post.excerpt}
          </p>

          <PostMeta post={post} className="mt-4" />

          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-connexo">
            Leer artículo
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
