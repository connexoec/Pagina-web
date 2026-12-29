import type { BlogPost } from './blog'

// ─────────────────────────────────────────────────────────────
//  BORRADORES DEL BLOG  ·  pendientes de aprobación del cliente.
//
//  Solo existen en desarrollo (`npm run dev`): en producción no se importan, así
//  que su texto no llega al sitio ni al bundle. Para publicar uno aprobado, se
//  MUEVE su objeto a `blog-posts.ts` y se le pone la fecha real.
//
//  Es una función y no una constante para que el empaquetador pueda borrarla
//  entera en producción.
// ─────────────────────────────────────────────────────────────

export function draftPosts(): BlogPost[] {
  return []
}
