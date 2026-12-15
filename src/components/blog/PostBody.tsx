import { Fragment, type ReactNode } from 'react'
import { Link } from '../../router'
import type { BlogBlock } from '../../data/blog'

// ─────────────────────────────────────────────────────────────
//  Cuerpo de un artículo. Convierte los bloques de `data/blog.ts` en HTML.
//
//  Marcas en línea que entiende cualquier texto:
//    **negrita**
//    [texto del enlace](/ruta-interna)   o   [texto](https://externo.com)
//  Un enlace interno usa el `Link` del enrutador; uno externo abre en pestaña
//  nueva con `rel="noopener noreferrer"` (§8 del CLAUDE.md).
// ─────────────────────────────────────────────────────────────

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/

/** Solo rutas internas y esquemas seguros: nunca `javascript:` ni `data:`. */
function isSafeHref(href: string) {
  return /^(\/(?!\/)|https?:\/\/|mailto:|tel:)/.test(href)
}

function renderInline(text: string): ReactNode {
  return text.split(INLINE).map((part, i) => {
    if (!part) return null

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      )
    }

    const link = LINK.exec(part)
    if (link) {
      const [, label, href] = link
      if (!isSafeHref(href)) return <Fragment key={i}>{label}</Fragment>
      const cls =
        'text-connexo underline decoration-connexo/40 underline-offset-4 transition-colors hover:decoration-connexo'
      return href.startsWith('/') ? (
        <Link key={i} href={href} className={cls}>
          {label}
        </Link>
      ) : (
        <a
          key={i}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
          className={cls}
        >
          {label}
        </a>
      )
    }

    return <Fragment key={i}>{part}</Fragment>
  })
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="mt-5 text-[17px] leading-8 text-white/75">{renderInline(block.text)}</p>
      )

    case 'h2':
      return (
        <h2 className="mt-14 font-heading text-2xl leading-tight text-white sm:text-3xl">
          {block.text}
        </h2>
      )

    // H3 en sans: la tipografía de impacto es solo para H1/H2 (§2 del CLAUDE.md).
    case 'h3':
      return (
        <h3 className="mt-9 font-sans text-lg font-semibold text-white">{block.text}</h3>
      )

    case 'ul':
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-3 text-[17px] leading-8 text-white/75">
              <span
                aria-hidden
                className="mt-[13px] h-1.5 w-1.5 shrink-0 rounded-full bg-connexo"
              />
              <span>{renderInline(it)}</span>
            </li>
          ))}
        </ul>
      )

    case 'ol':
      return (
        <ol className="mt-5 space-y-3">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-4 text-[17px] leading-8 text-white/75">
              <span
                aria-hidden
                className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-connexo/40 text-xs font-semibold text-connexo"
              >
                {i + 1}
              </span>
              <span>{renderInline(it)}</span>
            </li>
          ))}
        </ol>
      )

    case 'quote':
      return (
        <blockquote className="mt-9 border-l-2 border-connexo pl-5 font-heading text-xl leading-snug text-white sm:text-2xl">
          {renderInline(block.text)}
        </blockquote>
      )

    case 'callout':
      return (
        <aside className="mt-9 rounded-xl border border-connexo/30 bg-connexo/[0.06] p-5 sm:p-6">
          {block.title && (
            <p className="font-sans text-sm font-semibold text-connexo">{block.title}</p>
          )}
          <p
            className={`text-[16px] leading-7 text-white/80 ${block.title ? 'mt-2' : ''}`}
          >
            {renderInline(block.text)}
          </p>
        </aside>
      )
  }
}

export default function PostBody({ body }: { body: BlogBlock[] }) {
  return (
    <div>
      {body.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  )
}
