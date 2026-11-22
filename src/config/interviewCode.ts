import { INTERVIEW } from '../data/careers'

// ─────────────────────────────────────────────────────────────
//  CÓDIGO DE ENTREVISTA.
//
//  El candidato a vendedor elige día y hora y recibe un código (ENT-XXXXXX) que
//  presenta el día de su cita. Un mismo horario lo pueden elegir VARIAS personas
//  a la vez (las capacitaciones son grupales): no se reserva ni se bloquea nada,
//  por eso ya no hay servidor ni tabla de cupos. El código solo identifica la
//  postulación y viaja al equipo en el aviso de Discord (config/discord.ts).
//
//  Historia: hubo un módulo `slots.ts` (Supabase / localStorage) que bloqueaba el
//  cupo para que nadie más lo tomara. Se retiró el 2026-11-22 a pedido del
//  cliente. Si algún día vuelve el bloqueo, está en el historial de git.
// ─────────────────────────────────────────────────────────────

// Sin caracteres ambiguos (0/O, 1/I) para poder dictarlo por teléfono.
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

export function makeInterviewCode(): string {
  let out = ''
  const arr = new Uint32Array(6)
  crypto.getRandomValues(arr)
  for (const n of arr) out += CODE_ALPHABET[n % CODE_ALPHABET.length]
  return `${INTERVIEW.codePrefix}-${out}`
}
