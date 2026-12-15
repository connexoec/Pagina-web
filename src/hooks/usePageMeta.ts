import { useEffect } from 'react'

interface PageMeta {
  title: string
  /** Si se omite, queda la descripción de `index.html`. */
  description?: string
  /** Páginas sin contenido real (blog vacío, artículo inexistente): fuera del índice. */
  noindex?: boolean
}

/**
 * Título, descripción y `robots` de una página de la SPA.
 *
 * Hay un solo `index.html` para todas las rutas, así que lo que cambia por
 * página se escribe aquí y se DESHACE al salir: la descripción vuelve a la de la
 * portada y la etiqueta `noindex` se quita. El `<title>` no se restaura porque
 * el enrutador de `App.tsx` ya fija el de la ruta siguiente.
 */
export function usePageMeta({ title, description, noindex }: PageMeta) {
  useEffect(() => {
    document.title = title

    const descTag = document.head.querySelector<HTMLMetaElement>('meta[name="description"]')
    const prevDescription = descTag?.content
    if (description && descTag) descTag.content = description

    let robotsTag: HTMLMetaElement | null = null
    if (noindex) {
      robotsTag = document.createElement('meta')
      robotsTag.name = 'robots'
      robotsTag.content = 'noindex'
      document.head.appendChild(robotsTag)
    }

    return () => {
      if (descTag && prevDescription !== undefined) descTag.content = prevDescription
      robotsTag?.remove()
    }
  }, [title, description, noindex])
}
