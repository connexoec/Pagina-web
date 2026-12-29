import { useEffect } from 'react'
import { headTags, type PageMeta } from '../config/seo'

/**
 * Título y metadatos de la ruta actual.
 *
 * Todo lo que se cambia lleva `data-seo`: se quita y se vuelve a escribir en
 * cada ruta, así que no hay nada que "deshacer" al salir. Cada ruta llama a
 * esto (la portada, /red y /trabaja desde `App.tsx`; el blog desde sus
 * páginas). `null` = otra parte se encarga. Pasar un objeto estable.
 */
export function usePageMeta(page: PageMeta | null) {
  useEffect(() => {
    if (!page) return
    document.title = page.title
    document.head.querySelectorAll('[data-seo]').forEach((node) => node.remove())

    for (const { tag, attrs, text } of headTags(page)) {
      const el = document.createElement(tag)
      Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value))
      el.setAttribute('data-seo', '')
      if (text) el.textContent = text
      document.head.appendChild(el)
    }
  }, [page])
}
