# CLAUDE.md — Connexo Web · Única Fuente de Verdad (SSOT)

> Documento vivo. Se actualiza al cerrar cada hito ("cero lag" confirmado).
> No repetir errores ya resueltos aquí. Última actualización: **2026-12-29**
> (**Blog publicado: los 14 artículos en línea.** Además, el build escribe un HTML
> por ruta (título, descripción, canónico, Open Graph, datos estructurados; el blog
> con el texto) y genera el `sitemap.xml`. Publicados en `src/data/blog-posts.ts`;
> `src/data/blog-drafts.ts` queda vacío para los próximos borradores, que **solo se
> ven con `npm run dev`** hasta que el cliente los apruebe. Ver §17 y §18.)
> Hito previo: **2026-12-15**
> (**Área de BLOG creada (`/blog` y `/blog/<slug>`), todavía SIN artículos.**
> Los artículos viven en `src/data/blog.ts` (`posts`, hoy `[]`); con la lista
> vacía `/blog` muestra un estado vacío y va `noindex`. **Regla del cliente: cada
> artículo se le MUESTRA y aprueba antes de entrar a `posts`.** De paso, el menú
> completo del navbar pasó de `lg` a `xl` (en 1024 px los 7 enlaces se partían en
> 2-3 líneas). Ver §18.)
> Hito previo: **2026-12-10**
> (**`sitemap.xml` + `robots.txt` para Google Search Console.** Viven en `public/`
> y salen en `https://web.connexoapp.com/sitemap.xml`. Ver §17.)
> Hito previo: **2026-11-22**
> (**`/trabaja` en el teléfono: formulario ya no se corta + agenda desde hoy, con
> fines de semana, 18:00 y SIN bloqueo de horarios.** La rejilla de la página usaba
> una columna `1fr` que la tira de días del agendador estiraba más allá de la
> pantalla; ahora `minmax(0,1fr)`. El agendador ofrece 14 días corridos desde hoy
> (sábados y domingos incluidos), de 09 a 18 h, y **varias personas pueden elegir el
> mismo horario** (las capacitaciones son grupales): se retiró el bloqueo de cupos
> (`slots.ts`, Supabase). Ver §14.)
> Hito previo: **2026-10-29**
> (**Verificación de dominio de Meta.** `index.html` lleva
> `<meta name="facebook-domain-verification" …>` (pedida por Meta al configurar la
> API de WhatsApp Business / Business Manager). Es estática en el `<head>`, así que
> sale en todas las rutas. **No borrarla**: si se quita, Meta pierde la verificación
> del dominio. Ojo: Meta la lee en el **host exacto que se verifica** — la landing
> vive en `web.connexoapp.com`, y el apex `connexoapp.com` no resuelve (ver
> memoria `dns-hosting-topology`). Ver §16.)
> Hito previo: **2026-10-27 (b)**
> (**Carrusel "Ecosistemas": las 9 plantillas con captura nueva y real.** Se
> reemplazaron los 7 PNG de `public/perfiles/` y se sumaron `artistas.png` y
> `sublimados.png` (500×977, mismo ratio 0.512 → sin tocar el layout). Salen de
> cuentas demo **ficticias**, una por plantilla; no son clientes. Ya no queda la
> tarjeta "Captura en camino". Ver §5.)
> Hito previo: **2026-10-27 (a)**
> (**Sección de tarjetas y pulseras RETIRADA de la portada.** El cliente: "no me
> gustó cómo quedó". Se borraron `ProductsMosaic`, `data/products.ts`, los WebP de
> `public/tarjetas` y `public/pulseras`, `waMsg.cards` y las animaciones/neón de
> `tailwind.config.js` que solo usaba ese mosaico. Es "por ahora": si vuelve,
> rediseñarla, no restaurarla tal cual. Ver §15 para qué recuperar y cómo.)
> Hito previo: **2026-10-16**
> (Mosaico "Estos son nuestros productos" — el que se retiró arriba.)
> Hito previo: **2026-09-21**
> (**Sistema de Accesibilidad: nuevos controles, de a uno.** (1) "Fuente para
> dislexia" (clase `a11y-dyslexia`: sans legible + más letter/word-spacing +
> line-height 1.6, sin itálicas; enfoque BDA/WebAIM/W3C, NO OpenDyslexic).
> (2) "Guía de lectura" (Focus Ruler): componente `ReadingRuler.tsx` montado en
> `App.tsx`; una franja clara sigue el puntero (`pointermove` → sirve en PC y
> teléfono) y oscurece el resto con una sombra de gran extensión;
> `pointer-events:none` (no bloquea toques/scroll). (3) "Cursor grande": clase
> `a11y-big-cursor` con PNG 48×48 de alto contraste (`public/cursor-big.png`
> flecha + `cursor-pointer-big.png` mano; PNG, no SVG, por Safari). (4) "Lector
> de voz" (TTS): componente `SpeechReader.tsx` (Web Speech API nativa). En
> escritorio se lee la selección; en **móvil se explora con el dedo** (el bloque
> bajo el dedo se **resalta** y se lee). Voz `es` de la mejor calidad disponible
> (Google/natural/Latinoamérica) y ritmo 0.95 para que suene fluido, no robótico.
> Barra flotante Pausar/Reanudar/Detener. **Con esto se completaron los 4 botones
> pedidos.** Panel: **11 controles**. Ver §13.)
> Hito previo: **2026-09-03**
> (**Fondo del Hero cambiado: faro NFC → grafo de conocimiento "graphify"**.
> El `NfcBeacon` se eliminó y en su lugar `fx/GraphField.tsx` dibuja una red de
> nodos conectados —cúmulos con hub central + enlaces largos— que deriva lento,
> muy tenue, sobre el mismo negro. CSS puro sobre SVG (keyframes `graph-a/b/c`),
> layout determinista con PRNG, solo negro + `#ff6600`. Sigue siendo fondo solo
> del Hero. Ver §12.)
> Hito previo: **2026-09-01**
> (**Página "Trabaja con nosotros" (`/trabaja`)** con dos formularios en un
> conmutador de pestañas: (1) **Vendedor/Distribuidor** (Connexo Sellers) —flujo
> de 2 pasos que agenda una **entrevista con código** y (entonces) **bloqueaba el cupo**— y
> (2) **Voluntariado** —fiel al Google Form de la Fundación/CONNEXO, enfocado en
> accesibilidad—. Ambos envían a **Discord por webhook** con respaldo a WhatsApp.
> Ver §14. [Ese bloqueo de cupos (Supabase / `localStorage`) se **retiró el
> 2026-11-22**; ya no existe.])
> Hito previo: **2026-08-19 (c)**
> (**Sistema de Accesibilidad** portado del módulo de la Fundación Arupo: 2
> botones en el Navbar —"Modo Visual Total" (ojo) + panel de 7 controles— con
> estado global persistente y modos CSS `a11y-*`. Ver §13. Se **omitió a
> propósito el toggle de tema claro/oscuro** del documento original: la marca es
> negro puro + `#ff6600` sin tema claro, así que no aplica.)
> Hito 2026-08-19 (b):
> (Hero simplificado por accesibilidad: fondo = **faro NFC** —el icono
> contactless parpadeando con ondas, muy tenue— en `fx/NfcBeacon.tsx`; se
> descartó la escena del globo terrestre. Copy nuevo: slogan de Connexo
> "…compartir quién eres · Conecta·Comparte·Crece"; el botón secundario ahora
> va a **RED CONNEXO** (`/red`); fuera el badge "…en Ecuador", la línea de
> prueba gratis, el trust strip y el botón "INICIAR SESIÓN" del navbar).
> Hito 2026-08-19 (a): escena de globo terrestre en el Hero (descartada) +
> **eliminación de TODOS los `SectionKicker`** y la eyebrow del banner.
> Hito previo: **2026-08-18**
> (sticky del pipeline arreglado en PC + glitch yautja permanente en el logo).
> Hito -2: **2026-08-17**
> (logo oficial + auditoría contra el Manual de Capacitación v0.52.1 +
> 9 plantillas reales + 5 secciones nuevas + capa de animación).

---

## 0. FUENTE DE VERDAD DEL PRODUCTO ⚠️

Lo que la web puede afirmar sale del **Manual de Capacitación de Connexo
v0.52.1** (4-ago-2026). Antes de escribir cualquier feature nueva en la landing,
verificar que exista en el manual.

**El manual es CONFIDENCIAL y está en `.gitignore` (`/Documentos/`, `*.docx`).**
Sus Partes VII–VIII contienen la ruta del panel `/admin`, los roles, los nombres
de los scripts SQL de Supabase y el flujo de credenciales de la pasarela de pago.
**Nunca se commitea, nunca se despliega, nunca se cita en el copy público.**

Hechos del producto que la web DEBE respetar:
- **No existe auto-registro.** La cuenta la crea Connexo (manual §5.1). Todo CTA
  va a WhatsApp o a la tienda; jamás a un formulario de signup.
- **No hay IA en el producto.** Cero menciones en el manual. No prometerla.
- **No hay dominio personalizado.** La URL es `connexoapp.com/usuario` (§16.1).
- **La plantilla es una sola por cliente**, en cualquier plan (§1.2).
- **CONECTA no publica precio**: es la puerta de entrada como prueba gratuita, y
  esa prueba puede correrse con funciones de PRO o de ULTRA.
- **Las reservas son "parciales" en PRO** y dependen del rubro (§2.1). Decirlo.
- RED CONNEXO **no está en el manual**: es producto propio de la web. Desde
  2026-08-17 es un **directorio público de emprendedores** (ver §10).

---

## 1. Identidad del proyecto

**Connexo** (Ecuador) — Ecosistema de identidad digital NFC y software de
ventas. Este repo es la **Landing Page principal**.

### Datos oficiales (viven en `src/config/site.ts`, no hardcodear)
| Dato | Valor |
|------|-------|
| WhatsApp ventas | `+593 99 430 7367` → `wa.me/593994307367` |
| Tienda (perfil E-commerce propio) | https://www.connexoapp.com/connexo |
| App / panel del cliente | https://www.connexoapp.com |
| Soporte | connexoec@gmail.com |
| Fundación Arupo | https://www.fundacionarupo.org/ |

### Stack (fijo — no cambiar sin justificación)
| Capa | Tecnología | Versión |
|------|-----------|---------|
| UI | React | 19 |
| Build | Vite | 6 |
| Estilos | Tailwind CSS | 3 |
| Animación | Framer Motion | 11 |
| Lenguaje | TypeScript | 5.7 (strict) |

Comandos: `npm run dev` · `npm run build` (typecheck + build) · `npm run preview`.

---

## 2. Sistema de diseño (REGLAS ESTRICTAS)

### Color (definido en `tailwind.config.js`)
- **Fondo**: Negro puro `#000000` → `abyss-950` (page) / grises abismales
  `abyss-800/700/600` para tarjetas y superficies.
- **Acento / CTA**: Naranja puro `#ff6600` → `connexo` (`connexo-DEFAULT`).
  Escala completa `connexo-50..900`. **Todo botón de conversión es sólido naranja.**

### Tipografía (USO EXCLUSIVO — no mezclar)
- **Tomorrow SemiBold Italic** → `font-heading`. SOLO titulares de impacto
  (H1, H2, claims, precios, números destacados). El italic + weight 600 se
  fuerza en `index.css` (`.font-heading`).
- **Space Grotesk** → `font-sans` (default del body). TODO lo demás: párrafos,
  botones, UI, datos, badges.
- Fuentes cargadas por `<link>` en `index.html` (Google Fonts, `display=swap`).

### Clases de utilidad clave (`src/index.css`)
- `.glass` → cristal oscuro del navbar (backdrop-blur).
- `.btn-cta` → botón conversión sólido naranja (texto negro).
- `.btn-outline` → botón secundario con borde naranja.
- `.section-pad` → contenedor `max-w-7xl` + padding responsive.
- Shadows: `shadow-glow` / `shadow-glow-lg` (halo naranja para plan PRO).

---

## 3. Arquitectura aprobada

```
ConnexoWeb/
├─ index.html                 # fuentes + favicon + OG + root
├─ public/
│  ├─ connexo-lockup.png      # LOGO oficial: isotipo+palabra, fondo transparente
│  ├─ connexo-yautja.png      # "CONNEXO" en alfabeto yautja (glitch del logo, §9)
│  ├─ connexo-logo.jpg        # Isotipo cuadrado sobre negro (origen del favicon)
│  ├─ favicon-32/180/512.png  # Derivados del isotipo
│  ├─ og/connexo.png          # Imagen al compartir la web, 1200×630 (§17)
│  ├─ blog/                   # Portadas de artículos: .svg + .png para redes (§18)
│  ├─ robots.txt              # Permite todo + apunta al sitemap (§17)
│  ├─ cursor-big.png          # Cursor grande de accesibilidad: flecha (§13)
│  ├─ cursor-pointer-big.png  # Cursor grande: mano para enlaces/botones (§13)
│  └─ perfiles/               # capturas del carrusel (ver §5)
├─ src/
│  ├─ main.tsx                # entry → <App/>
│  ├─ App.tsx                 # rutas + capa de atmósfera global
│  ├─ router.tsx              # enrutador mínimo sin dependencias (§11)
│  ├─ routes.ts               # páginas lazy precargables + matchBlog (§11)
│  ├─ entry-prerender.tsx     # solo build: HTML estático por ruta (§17)
│  ├─ index.css               # base Tailwind + tokens de componentes
│  ├─ Landing.tsx             # página "/" — secciones, lazy bajo el pliegue
│  ├─ pages/
│  │  ├─ RedPage.tsx          # página "/red" — directorio RED CONNEXO (§10)
│  │  ├─ TrabajaPage.tsx      # página "/trabaja" — vendedor / voluntariado (§14)
│  │  ├─ BlogPage.tsx         # página "/blog" — índice de artículos (§18)
│  │  └─ BlogPostPage.tsx     # página "/blog/<slug>" — un artículo (§18)
│  ├─ hooks/
│  │  └─ usePageMeta.ts       # aplica los metadatos de la ruta (§17)
│  ├─ context/
│  │  └─ AccessibilityContext.tsx # Motor de accesibilidad (§13): estado global
│  │                          #   + persistencia localStorage + clases en <html>
│  ├─ config/
│  │  ├─ site.ts              # WhatsApp, tienda, app, correo (SSOT de contacto)
│  │  ├─ seo.ts               # SSOT de metadatos y datos estructurados (§17)
│  │  └─ campaign.ts          # toggle ON/OFF del banner de campaña
│  ├─ data/
│  │  ├─ ecosystems.ts        # las 9 plantillas reales del carrusel
│  │  ├─ directory.ts         # miembros de la RED CONNEXO (§10)
│  │  ├─ blog.ts              # tipos y utilidades del blog (§18)
│  │  ├─ blog-posts.ts        # artículos publicados (§18)
│  │  ├─ blog-drafts.ts       # borradores sin aprobar, solo en desarrollo (§18)
│  │  └─ pricing.ts           # planes + tabla comparativa (`comparison`)
│  └─ components/
│     ├─ fx/
│     │  ├─ Ambient.tsx       # FilmGrain · Aurora · PerspectiveGrid · Spotlight
│     │  ├─ GraphField.tsx    # Fondo del Hero: grafo de conocimiento "graphify"
│     │  │                    #   (cúmulos de nodos que derivan, CSS puro, §12)
│     │  └─ Motion.tsx        # Magnetic · TiltCard · Counter · DecodeText ·
│     │                       #   BeamDivider · (NfcRings/Marquee: sin uso hoy)
│     ├─ blog/                # PostBody (bloques → HTML) · PostCard (+ portada,
│     │                       #   chip, meta) — solo los usa el blog (§18)
│     ├─ icons.tsx            # iconos SVG inline (incl. SignalIcon, WhatsappIcon,
│     │                       #   EyeIcon, AccessibilityIcon, CloseIcon, BookIcon)
│     ├─ AccessibilityPanel.tsx # Panel modal de 11 controles (§13); lo abre el Navbar
│     ├─ ReadingRuler.tsx      # Guía de lectura (Focus Ruler, §13); montado en App.tsx
│     ├─ SpeechReader.tsx      # Lector de voz (TTS, §13); barra flotante; montado en App.tsx
│     ├─ Navbar.tsx           #  1. Nav glass fija + logo oficial + botones a11y
│     ├─ Hero.tsx             #  2. Hero (NfcBeacon + decode headline + slogan)
│     ├─ Mechanism.tsx        #  3. Bajo el toque (3 pasos)
│     ├─ EcosystemsCarousel.tsx #  4. Carrusel 3D Cover Flow (CRÍTICO, §6)
│     ├─ Platform.tsx         #  5. PWA · push · 8 idiomas · tour guiado
│     ├─ Operations.tsx       #  6. Pipeline de pedido con sticky-scroll
│     ├─ Membership.tsx       #  7. Códigos de miembro y clubes
│     ├─ Payments.tsx         #  8. Las 4 formas de cobro
│     ├─ Analytics.tsx        #  9. Analíticas + mapa de calor
│     ├─ RedTeaser.tsx        # 10. Banda que invita a /red (NO es el directorio)
│     ├─ DirectoryCard.tsx    #     MemberCard + OpenSlotCard (los usa RedPage)
│     ├─ Pricing.tsx          # 11. Planes + chip 10% Arupo
│     ├─ PlanMatrix.tsx       #     └─ comparador de 3 planes (dentro de Pricing)
│     ├─ Arupo.tsx            # 12. Responsabilidad social · Fundación Arupo (§9)
│     ├─ CampaignBanner.tsx   # 13. Módulo de campañas (dinámico)
│     └─ Footer.tsx           # 14. Footer (+ WhatsApp, correo, 10% Arupo)
```

**Principio**: datos separados de la vista (`data/`, `config/`). Para editar
contenido (precios, ecosistemas, campaña) se tocan esos archivos, no los
componentes.

---

## 4. Estado de secciones (hito actual)

Todas construidas, compiladas sin errores TS y verificadas en preview ("cero lag").

| # | Sección | Estado | Notas |
|---|---------|--------|-------|
| 1 | Navbar | ✅ | Glass al scroll; **logo oficial**; links Ecosistemas/Cómo opera/Planes/**Causa**/RED CONNEXO/**Blog**/Trabaja con nosotros (menú completo desde `xl`, §18). El logo glitchea en bucle a alfabeto yautja (§9). **Sin botón "INICIAR SESIÓN"** (quitado 2026-08-19: no hay dónde iniciar sesión desde la landing). **2 botones de accesibilidad** (ojo → Modo Visual Total; figura → abre panel), visibles en móvil y escritorio (§13). |
| 2 | Hero | ✅ | H1 (Tomorrow italic 600) con `DecodeText` en la 2.ª frase; **fondo `GraphField`** (grafo de conocimiento "graphify": cúmulos de nodos que derivan, tenue, §12); subtítulo = **slogan de Connexo** ("…compartir quién eres" + "Conecta·Comparte·Crece"); CTA magnético → WhatsApp + botón **RED CONNEXO** → `/red`. **Sin** badge de Ecuador, línea de prueba gratis ni trust strip (quitados 2026-08-19). |
| 3 | Mecanismo | ✅ | Kicker "bajo el toque"; 3 pasos (El objeto / El instante / La huella). |
| 4 | Ecosistemas | ✅ | **Carrusel 3D Cover Flow** con las **9 plantillas reales** (ver §6). Marco con la proporción exacta de la captura → sin recorte. |
| 5 | Plataforma | ✅ | PWA instalable, avisos con la app cerrada, 8 idiomas, tour guiado. Manual §6, §7, §21. |
| 6 | Cómo opera | ✅ | Pipeline del pedido con **sticky-scroll** (5 estados). Manual §24.6, §25.5, §30.5. |
| 7 | Club / códigos | ✅ | Códigos de miembro reales (B-/E-/R-/S-/F-), sellos, VIP. Manual §18. |
| 8 | Cobros | ✅ | Las 4 formas de pago + facturación con RUC. Manual §23.5, §24.9. |
| 9 | Analíticas | ✅ | Contadores + mapa de calor 7×12 + conclusiones automáticas. Manual §15. |
| 10 | RED CONNEXO | ✅ | En la portada solo va `RedTeaser` (banda + CTA). **El directorio vive en su propia página `/red`** (§10). |
| 11 | Planes | ✅ | CONECTA sin precio ("Prueba gratis"); PRO/ULTRA → tienda; toggle Mensual/Anual; chip "10% Arupo"; **comparador `PlanMatrix`**. |
| 11b | Productos | ⛔ retirada | Mosaico de tarjetas y pulseras quitado el 2026-10-27 (no gustó). Ya no hay sección de productos físicos en la portada (§15). |
| 12 | Fundación Arupo | ✅ | Responsabilidad social: 10% de cada plan. Cifra ancla "10%" + manifiesto + CTA externo a fundacionarupo.org. |
| 13 | Campañas | ✅ | Banner dinámico ON/OFF vía `config/campaign.ts`. |
| 14 | Footer | ✅ | Logo oficial, legales, 10% Arupo, WhatsApp y `connexoec@gmail.com`. |

---

## 5. Assets de perfiles (`public/perfiles/`) — IMPORTANTE

Desde **2026-10-27** las 9 capturas son de **cuentas demo ficticias** (una por
plantilla) creadas en la app de clientes (ConnexoClients) y fotografiadas en vista
móvil (390×762 CSS px) desde `www.connexoapp.com`. Las fuentes viven en
`Perfiles/demo-2026-10/` (ignorada por git, como todo `/Perfiles/`): `500x977/`
es el juego que se sirve y `hd/` (780×1524, 0,4–1,1 MB c/u) queda de reserva por
si algún día se ven borrosas en retina. Los 7 PNG anteriores están en
`Perfiles/respaldo-previo/` (y en el historial de git).

Mapeo actual — **las 9 plantillas del manual, las 9 con captura**:

| # | Plantilla (id) | Imagen | Demo (perfil en connexoapp.com) |
|---|----------------|--------|---------------------------------|
| 1 | Estándar (`estandar`) | `profesional.png` | `mateo-villacis` |
| 2 | Barbería (`barberia`) | `barber.png` | `navaja-y-cuero` |
| 3 | Gastronomía (`gastronomia`) | `gastro.png` | `brasa-y-mar` |
| 4 | E-Commerce (`ecommerce`) | `ecommerce.png` | `cumbre-cafe` |
| 5 | Petcare (`petcare`) | `veterinaria.png` | `huellitas-vet` |
| 6 | Salud (`medico`) | `medico.png` | `centro-medico-vitalis` |
| 7 | Inmobiliaria (`inmobiliaria`) | `inmobiliaria.png` | `cimientos-inmobiliaria` |
| 8 | Artista (`artista`) | `artistas.png` | `los-desvelados` |
| 9 | Sublimados (`sublimados`) | `sublimados.png` | `estampa-total` |

🔴 **Son negocios inventados de demostración.** Nunca presentarlos como clientes
reales en ningún texto (alt, copy, RED CONNEXO): vale la misma regla de §10
("solo negocios reales"). Por eso el `alt` del carrusel dice "Perfil {plantilla}
en Connexo" y no nombra al negocio. Tampoco entran a `data/directory.ts`.

Ya no queda ninguna tarjeta placeholder: `reserved` y `ReservedFace`
("Captura en camino") se conservan en el código solo como respaldo para una
plantilla futura sin captura.

⚠️ **Las capturas nuevas deben mantener la proporción ≈ 0.512** (pantalla de
teléfono, p. ej. 500×977). El marco del carrusel usa esa constante (`SHOT_RATIO`)
para que la imagen entre completa. Ver §7.4.

---

## 6. Decisiones técnicas / patrones a respetar

### Carrusel 3D (Cover Flow) — `EcosystemsCarousel.tsx`
- Índice `active`; para cada tarjeta se calcula `circularOffset` (distancia
  circular más corta) → posición en cascada infinita.
- Transformaciones por offset: `x` (gap), `scale` (1 centro / 0.84 / 0.68),
  `rotateY` (`offset * -24deg`), `opacity` (1 / 0.6 / 0.2), `zIndex`.
- **Perf**: solo se renderiza ventana de 5 tarjetas (`abs > 2 → null`) +
  `will-change: transform`. Imágenes `loading="lazy"`.
- Interacción: drag horizontal (framer), flechas, dots, teclado (←/→).
- **Geometría (no romper)**: el ancho manda (`card`), el alto se DERIVA
  (`phoneH = card / SHOT_RATIO`). El nombre va en una banda de `LABEL_H` px
  **debajo** del teléfono, nunca encima de la captura.

### Capa de animación (`components/fx/`)
**Presupuesto de rendimiento — regla dura**: solo se animan `transform` y
`opacity` (las únicas que resuelve el compositor en GPU). **Nunca** animar
`filter`, `blur`, `box-shadow`, `width` ni `height`.
- `Aurora`: el `blur` es estático; lo que se mueve es el `transform` del blob.
- `FilmGrain`: ruido SVG horneado como data-URI **una sola vez**. Coste/frame: 0.
- `Spotlight`: variables CSS con rAF *throttled* y solo en `pointer: fine`.
- `Marquee`: CSS puro con `animation-play-state: paused` fuera de viewport.
- `Operations`: `useMotionValueEvent` sobre `scrollYProgress`, con `setState`
  **solo cuando cambia el índice** — no un render por frame.
- Todo respeta `prefers-reduced-motion` vía `useReducedMotion()`.
- ❌ Descartado a propósito: WebGL/Three.js, partículas por canvas y cualquier
  animación de desenfoque. Pesan y funden batería en gama media.

### Performance / "cero lag"
- Secciones bajo el pliegue con `React.lazy` + `Suspense` (code-splitting).
  Verificado: chunks separados (EcosystemsCarousel, RedConnexo, Pricing,
  CampaignBanner, Footer).
- Red de nodos (RED CONNEXO) es **SVG estático** con pulso de opacidad barato
  (no canvas, no rAF por frame) → evita jank.
- `overflow-x: hidden` en body para contener tarjetas del carrusel fuera de vista.
- Respeta `prefers-reduced-motion` (index.css).

### Módulo de campañas
- `src/config/campaign.ts` → `enabled: boolean` es el master switch.
- `CampaignBanner` retorna `null` si `enabled === false` → **sin hueco de layout**.

---

## 7. Errores resueltos (NO repetir)

1. **`tsc -b` sin `composite`** → fallaba el build. Solución: script de build usa
   `tsc --noEmit && vite build` (tsconfig con `noEmit: true`, un solo config).
2. **`noUnusedLocals` (strict)** → `ReservedFace({ eco })` recibía prop sin usar y
   rompía el typecheck. Solución: quitar el parámetro y el import de tipo no usado.
   → **Regla**: con `strict` + `noUnused*`, no dejar imports/params sin usar.
3. **Preview: salto de scroll aparente** → el panel de preview enfoca el deck del
   carrusel (`tabIndex=0`, elemento alto) y el navegador lo mantiene a la vista,
   dando la impresión de que la página no vuelve arriba. **No es un bug** de la
   app; en carga normal nada auto-enfoca el deck.
4. **Capturas del carrusel "cortadas"** (reportado 2026-08-17) → la tarjeta tenía
   proporción 0.757 mientras la captura es 0.512, y encima la etiqueta con el
   nombre se dibujaba **sobre** la imagen con un degradado (`p-5 pt-16`). Aunque
   había `object-contain`, el rótulo tapaba la parte baja de la pantalla.
   → **Solución**: el marco usa la proporción exacta de la captura
   (`SHOT_RATIO = 0.512`) y el nombre se movió a una banda **debajo** del
   teléfono. **Regla**: ningún rótulo se dibuja encima de una captura de perfil.
5. **`<>` con `key` dentro de `<tbody>`** → no compila. Usar
   `<Fragment key={...}>` importado de `react` (ver `PlanMatrix.tsx`).
6. **Móvil: "el menú se sale de la página"** (reportado 2026-08-17) → no era el
   menú. Las tarjetas laterales del carrusel desbordaban a lo ancho y
   `overflow-x: hidden` estaba **solo en `body`**; varios navegadores móviles
   igual dejan desplazar el viewport, el documento queda más ancho que la
   pantalla y la barra fija (100vw) se ve corrida respecto al contenido.
   → **Solución en tres capas**: (a) `overflow-x: hidden` + `width: 100%`
   también en `html`; (b) `overflow-hidden` en la sección del carrusel, que es
   donde nace el desborde; (c) el menú móvil con `max-w-full` y
   `max-h-[calc(100vh-4rem)] overflow-y-auto`.
   ⚠️ **Nunca poner `overflow-hidden` en una sección que contenga
   `position: sticky`** — lo rompe. Por eso `Operations.tsx` no lo lleva y su
   halo usa `-inset-3` en vez de `-inset-8`.
7. 🔴 **`overflow-x: hidden` en `html`/`body` ROMPE `position: sticky`.**
   El error más caro del proyecto, y fue una regresión introducida al arreglar
   el menú móvil (error 6). Poner `overflow-x: hidden` obliga a que el eje
   contrario compute a `auto`, lo que convierte al elemento en **contenedor de
   scroll**; a partir de ahí todos sus descendientes `sticky` dejan de fijarse.
   Por eso el pipeline de `Operations.tsx` se veía roto en PC **y** en móvil.
   → **Usar siempre `overflow-x: clip`**, que recorta igual pero NO crea
   contenedor de scroll. Está en `index.css` con su comentario.
   **Nunca volver a poner `hidden` ahí.** Verificación rápida tras compilar:
   `overflow-x:clip` debe aparecer 2 veces en el CSS y `overflow-x:hidden` 0.
8. **`Operations.tsx`: scroll con tirones y columnas separadas** (reportado
   2026-08-17). Además del punto 7, el propio componente tenía cuatro fallos:
   - **Parpadeo**: el bloque de texto usaba `key={stage.key}`, así que React lo
     remontaba en cada paso y repetía la animación de entrada. → Los cinco
     bloques quedan montados y solo se cruza su `opacity`.
   - **Saltos**: el punto del paso activo usaba `layoutId`; una animación de
     layout entre filas da tirones al scrollear rápido. → `opacity` y ya.
   - **Scroll muerto**: 72vh por paso = 360vh de rodar para 5 estados. →
     `VH_PER_STAGE = 55`. Es la perilla para regular el largo de la sección.
   - **Móvil**: `min-h-screen` usa `vh`, que cambia cuando aparece o se esconde
     la barra del navegador. → `min-h-[100svh]`.
   - **Escritorio, "muy separados"**: `max-w-7xl` + `lg:grid-cols-2` dejaba las
     dos mitades a ~250px una de otra. → rejilla acotada con columna fija.

   **Arquitectura final (la que funciona)** — no volver al esquema anterior:
   - **Nada de un contenedor de `N vh` con un hijo `sticky` de `100vh`.** Ese
     esquema se rompe si el contenido supera el alto de la pantalla y obliga a
     cuadrar alturas mágicas. Ahora el `sticky` va sobre un elemento de **alto
     natural** (`sticky top-28`) y la altura del recorrido la da la columna del
     relato: 5 bloques de `min-h-[58vh]`.
   - El paso activo se detecta con **`useInView` por bloque**
     (`margin: '-45% 0px -45% 0px'` = solo el centro de la pantalla), no con
     aritmética sobre `scrollYProgress`. Funciona igual en cualquier pantalla.
   - `onEnter` va envuelto en `useCallback`: si cambiara en cada render, el
     efecto de cada bloque se redispararía sin parar.
   - **Dos rastreadores distintos**: `FullTracker` (tarjeta vertical, solo
     `lg:`) y `CompactTracker` (tira horizontal de ~90px fijada bajo la barra,
     solo móvil). La tarjeta vertical en teléfono se comía media pantalla.

9. 🔴 **`items-start` en una rejilla CSS mata el `sticky` de su columna.**
   (Reportado 2026-08-18: "el scroll en PC está muy mal, en teléfono está
   perfecto"). La rejilla de `Operations.tsx` llevaba `lg:items-start`. Con
   `align-items: start` el item de la rejilla queda del **alto de su
   contenido**, no del alto de la fila; y como el `sticky` solo puede recorrer
   el bloque contenedor, el rastreador tenía ~0 px de recorrido: se despegaba
   al primer scroll y quedaban ~250vh de texto con la columna izquierda vacía.
   En teléfono no se notaba porque el `CompactTracker` cuelga de un `div` que sí
   ocupa toda la sección.
   → **Regla**: la columna que lleva un `sticky` NUNCA se alinea con
   `items-start` / `self-start`; necesita el `stretch` por defecto para heredar
   el alto de la fila. Aplica igual a flexbox (`items-start` ahí hace lo mismo).
   Sigue valiendo el punto 7: el `sticky` en sí va sobre un elemento de alto
   natural, dentro de esa columna estirada.

---

## 8. Convenciones de código
- Componentes en PascalCase, un componente de sección por archivo.
- Contenido/datos siempre en `data/` o `config/`, nunca hardcodeado en JSX de
  layout cuando sea reutilizable/editable.
- Iconos: añadir a `components/icons.tsx` (SVG inline, sin librería de iconos).
- Español (es-EC) para todo el copy visible.
- **Nunca hardcodear** teléfono, correo ni URLs: importar de `config/site.ts`
  (`site`, `wa()`, `waMsg`). Todo enlace externo lleva `target="_blank"` +
  `rel="noopener noreferrer"`.
- Correo de soporte oficial: **connexoec@gmail.com**.

---

## 9. Voz, tono y firma de marca (REGLA — "no genérico")

El cliente rechaza el look/copy típico de landing hecha con IA. Al escribir o
editar copy y etiquetas, respetar:

- **NADA de "eyebrows" genéricos** tipo `text-xs uppercase tracking-[0.3em]` con
  una sola palabra funcional ("El mecanismo", "Ecosistemas", "Escalabilidad").
  Eso es la firma de las landings IA y está **prohibido**.
- ⚠️ **`SectionKicker` ELIMINADO (2026-08-19).** Existía un marcador de sección
  (glifo `SignalIcon` + label en minúscula con voz propia: "bajo el toque",
  "elige tu terreno", etc.). **El cliente pidió quitarlos todos** — se borró el
  componente y sus 12 usos (incluida la eyebrow del banner de campaña). **No
  reintroducir subtítulos/kickers sobre los `<h2>`.** Cada sección abre directo
  con su titular `font-heading`. Si en el futuro se quiere volver a un marcador,
  es decisión explícita del cliente, no un default.
- **Copy con actitud ecuatoriana, concreto y con imágenes**, no corporativo
  neutro. Preferir frases-claim ("El precio que ves es el que pagas.", "Nadie se
  va sin dejar rastro.") sobre descripciones planas de features.
- El motivo del **papel vs. toque** ("deja tu tarjeta de papel en el pasado") es
  un hilo narrativo recurrente — reutilizarlo, no reinventarlo cada vez.

### Responsabilidad social — Fundación Arupo (`components/Arupo.tsx`)
- Compromiso real: **el 10% de cada plan vendido es de la Fundación Arupo**
  (inclusión, derechos humanos e innovación social · Ecuador).
- Enlace oficial: **https://www.fundacionarupo.org/** (siempre `target="_blank"`
  + `rel="noopener noreferrer"`). Presente en: sección Arupo, chip en Pricing,
  enlace en Footer y link "Causa" del navbar.
- Tono: honesto y humano, **no publicitario** — es un compromiso, no un gancho.
  No inventar cifras/programas específicos de la fundación; mantener general y
  enlazar para detalle.

### Logo de marca — ✅ RESUELTO (2026-08-17)
- `public/connexo-lockup.png` (2153×301, **fondo transparente**) → Navbar y
  Footer, como `<img>` con `width`/`height` para no producir CLS.
- `public/connexo-logo.jpg` (1080×1080, isotipo naranja sobre negro puro) →
  origen de `favicon-32/180/512.png` y de la `og:image`.
- El glifo provisional `ConnexoMark` se **eliminó** de `icons.tsx`.
- ⚠️ El isotipo solo existe sobre **negro puro**. Si algún día hace falta sobre
  otro fondo, hay que pedir el SVG o un PNG transparente del isotipo.

### El logo con glitch yautja (2026-08-18)
El logo de la barra **glitchea solo, en bucle**: cada ciclo de **12 s** la
palabra se desarma y se lee ~3.9 s en alfabeto yautja, con frames sucios de por
medio, y vuelve. Vive en `Brand` (`Navbar.tsx`) + los keyframes `glitch-word` /
`glitch-yautja` de `tailwind.config.js`. No hay clic, ni estado, ni temporizador.
- Asset: `public/connexo-yautja.png` (640×142, 11 kB). Se generó desde
  `public/red/Connexo Yautja.png` recortando el marco transparente sobrante
  (954×371 → contenido 753×167), reescalando y **recoloreando de `#f9421c` al
  naranja de marca `#ff6600`** (§2: la paleta es negro + `#ff6600`, sin
  excepciones). El original queda donde estaba, sin tocar.
- ⚠️ **CSS puro, nunca JS.** Es lo único del sitio que anima **para siempre y
  siempre en pantalla** (la barra es `fixed`). Con `setTimeout` + estado de
  React serían renders cada pocos ms hasta que cierren la pestaña; en CSS lo
  resuelve el compositor y el navegador además lo congela solo cuando la
  pestaña está oculta. Mismo criterio que el `Marquee` (§6).
- **`step-end`, no `linear`**: cada keyframe es un corte seco. Con fundido esto
  sería un crossfade bonito, no un glitch.
- Las dos capas son **complementarias sobre el mismo ciclo**: donde las dos
  valen 1 se ven encimadas (frame sucio) y donde las dos valen 0 queda un
  parpadeo en negro. Ahí está el efecto — si se tocan los porcentajes, tocarlos
  **en pareja**. Ambas arrancan juntas porque se montan en el mismo paint.
- El lockup nunca sale del flujo — es el que reserva el espacio, así que el
  glitch **no mueve la barra** (cero CLS). Los glifos van absolutos, centrados
  **por flexbox y nunca por `translate`**: el `transform` de la animación
  pisaría cualquier `-translate-x-1/2` de Tailwind.
- Van a `150%` del alto del lockup: con eso las dos imágenes miden casi lo mismo
  de ancho y el cambio se lee como un reemplazo, no como un salto.
- El tirón lateral (`translate3d`) va **solo en los glifos**: el lockup de marca
  no se deforma nunca.
- `prefers-reduced-motion` no necesita código: la regla global de `index.css`
  colapsa la duración y el keyframe `100%` es "Connexo visible / yautja oculto",
  así que queda el logo quieto y limpio.

---

## 10. RED CONNEXO — Directorio de emprendedores

**Es una página propia: `/red`** (`pages/RedPage.tsx`), no una sección de la
portada. Cualquiera entra, busca, ve qué hace cada negocio y salta a su perfil
real en `connexoapp.com`.

En la portada queda únicamente `components/RedTeaser.tsx`: una banda con el
claim y el botón "ENTRAR AL DIRECTORIO". **No duplicar ahí el directorio.**

### Cómo sumar un negocio (el flujo entero)
1. Verificar que su perfil abra de verdad en `connexoapp.com/<usuario>`.
2. Añadir el objeto en **`src/data/directory.ts`** (`members`), con `ecosystem`
   igual a un `id` de `data/ecosystems.ts` — de ahí salen los filtros.
3. Foto opcional en `public/red/<id>.jpg` apuntada en `image`. **Sin foto no
   pasa nada**: la ficha dibuja su identidad sola (rejilla de nodos + inicial).
4. Bajar `OPEN_SLOTS` si ya no hacen falta tantos espacios libres.

### ⚠️ REGLA INNEGOCIABLE
**Solo negocios reales, con perfil publicado y verificable.** Nunca inventar
miembros para "llenar" la grilla: un directorio con negocios falsos engaña al
visitante que hace clic y quema la marca. Mientras la red sea chica se muestran
**espacios libres** (`OpenSlotCard`) — la escasez juega a favor, la mentira no.

Hoy hay **20 miembros reales**. `city` y `what` siguen incompletos en varios:
se rellenan cuando el negocio los confirme, no antes.

⚠️ Los perfiles de `connexoapp.com` son una **SPA**: al pedirlos devuelven un
cascarón vacío titulado "Connexo". **No se pueden extraer rubro, ciudad ni
descripción automáticamente** — hay que pedírselos al negocio. Y como el
servidor responde 200 a cualquier ruta por su regla de reescritura, un usuario
mal escrito **no da error**: los enlaces se comprueban a ojo, uno por uno.

### Convenios con organizaciones (`components/NgoAlliance.tsx`)
Va **antes** del directorio en `/red`. Explica que las organizaciones aliadas
activan perfiles Connexo a los emprendedores que acompañan, y ancla el
compromiso del 10% con la Fundación Arupo.
- Las organizaciones que se listan salen de `directory.ts` con `ngo: true`.
- `OPEN_AGREEMENTS` dibuja cupos abiertos. **Nunca inventar una alianza**: una
  ONG falsa en una página pública es un problema serio, no un adorno.

### Decisiones de diseño
- Búsqueda **sin acentos y con palabras en cualquier orden** (`normalize()` con
  `NFD` + `\p{M}`), igual que el buscador de catálogo del producto (manual §17.3).
- Chips de rubro **con conteo**; los rubros sin miembros salen deshabilitados —
  se ve la forma de la red sin fingir que está llena.
- Al filtrar **no se dibujan espacios libres**: mezclarlos con resultados de
  búsqueda confunde.
- **Sin colores por rubro**: la marca es negro + `#ff6600` y punto (§2). Los
  rubros se distinguen por etiqueta, no por color.
- `RadarSweep` es un `conic-gradient` girando con `rotate` — GPU pura, y se
  desactiva con `prefers-reduced-motion`.
- Los códigos `CX-XXXX` son cosméticos y deterministas (hash del `id`).

---

## 11. Enrutado (`src/router.tsx`)

Enrutador propio de ~100 líneas sobre la History API. **Sin dependencias**: meter
react-router para dos rutas serían ~20 kB para resolver un `switch`. Si algún día
hay muchas rutas con parámetros, ahí sí toca cambiarlo.

| Ruta | Componente |
|------|-----------|
| `/` | `Landing.tsx` |
| `/red` | `pages/RedPage.tsx` (lazy — su código no viaja con la portada) |
| `/trabaja` | `pages/TrabajaPage.tsx` (lazy — dos formularios, §14) |
| `/blog` | `pages/BlogPage.tsx` (lazy — índice, §18) |
| `/blog/<slug>` | `pages/BlogPostPage.tsx` (lazy — un artículo, §18). Se reconoce con `matchBlog()` en `routes.ts`; acepta barra final |
| cualquier otra | cae en `Landing.tsx` |

Las páginas lazy y `matchBlog()` viven en `src/routes.ts`; `main.tsx` llama a
`preloadRoute()` antes de montar para que el blog (que llega con HTML escrito) no
parpadee en negro.

### Reglas al escribir enlaces
- **Enlace interno → `<Link href="…">` de `router.tsx`**, nunca `<a>`.
- **Anclas del navbar y del footer van absolutas** (`/#planes`, no `#planes`):
  esos componentes también se montan en `/red`, donde un `#planes` suelto
  apuntaría a una sección que ahí no existe.
- Enlaces externos (`http…`, `mailto:`, `tel:`) siguen siendo `<a>` normales.
  `Link` los deja pasar al navegador sin interceptar, igual que los clics con
  Ctrl/⌘/rueda — abrir en pestaña nueva tiene que seguir funcionando.

### Detalles que ya costaron
- `scrollToHash()` **reintenta unos frames**: al llegar a `/#planes` desde `/red`,
  las secciones son `React.lazy` y el elemento aún no existe cuando se procesa
  el clic.
- `FilmGrain` y `Spotlight` viven en `App.tsx`, **por encima de las rutas**. Si
  se montan dentro de cada página, el grano parpadea en cada navegación.
- Los deep links (`/red` escrito a mano, recarga, enlace compartido) dependen de
  la regla `rewrites` de `vercel.json`. **No borrarla.**

---

## 12. Fondo del Hero — `GraphField` (2026-09-03)

El fondo del Hero es un **grafo de conocimiento** al estilo **graphify**: un
**NÚCLEO denso** de hubs entrelazados en el centro, rodeado de cúmulos **"diente
de león"** (un hub con muchos radios finos que estallan en 360°), cosidos al
núcleo por **enlaces largos**. La red **deriva lento** (respira). Es lo que se ve
al mapear archivos conectados. Vive en `components/fx/GraphField.tsx`. Sigue
siendo fondo **solo del Hero** (las demás secciones tienen su propio negro opaco,
decisión del cliente 2026-09-03).

> ⚠️ **La primera versión (2026-09-03 a) quedó muy geométrica y rala** (7
> estrellas ordenadas) → el cliente dijo "no se parece a graphify". Se rehízo a
> núcleo denso + dientes de león (~300 nodos). **No volver al esquema de
> estrellas separadas.**

> Historia: `NfcRings` (punto parpadeante) → globo terrestre al amanecer
> (`EarthHorizon`, **descartado**) → faro NFC (`NfcBeacon`, **eliminado**
> 2026-09-03: el cliente pidió una animación tipo graphify) → hoy este grafo.
> Si alguien pide "el NFC otra vez" o "la Tierra", es partir de cero: esos
> componentes ya no existen (con ellos se borraron los keyframes `nfc-*`).

- **Muy tenue a propósito.** No debe pelear con el titular: enlaces a
  `strokeOpacity` 0.07–0.12, nodos hoja a `fillOpacity` 0.24 y hubs a 0.42
  (estos parpadean suave con `pulse-glow`). Fondo negro, sin caja: atmósfera, no
  contenido (`aria-hidden`).
- 🔴 **El borde NO se corta seco contra la sección de abajo** (queja del cliente
  2026-09-03). La máscara va en **espacio del contenedor (pantalla), no del SVG**,
  y son **DOS capas intersecadas** (`mask-composite: intersect` + el fallback
  webkit `source-in`): un óvalo radial que apaga las esquinas + un **fundido
  vertical** que lo deja en 0 mucho antes del borde inferior. Así da igual cómo
  recorte el `slice`: el grafo se disuelve en negro antes de la costura.
- **CSS puro sobre SVG, nunca JS para animar.** Animación permanente y siempre en
  pantalla; mismo criterio que el `Marquee` y el glitch del logo (§6, §9).
  Keyframes en `tailwind.config.js`: `graph-a/b/c` (tres derivas con direcciones
  distintas). Solo `transform` y `opacity` (GPU). Cero canvas/rAF por frame.
- **Cada cúmulo es un `<g>` que deriva por su cuenta**: se reparte una de las 3
  animaciones por índice (`c % 3`) y un `animationDelay` negativo inline las
  desfasa → la red no se mueve en bloque. Necesita `transformBox: fill-box` +
  `transformOrigin: center` inline para derivar sobre su propio centro.
- **Los enlaces largos entre hubs van en una capa ESTÁTICA** (no derivan con
  ningún cúmulo, para no despegarse). La amplitud de deriva es chica (≤11px en
  unidades de viewBox), así que el ligero desfase con los hubs no se nota a esta
  opacidad.
- **Layout determinista**: se construye UNA vez al cargar el módulo con un PRNG
  `mulberry32` de semilla fija (`20260903`). Misma semilla ⇒ mismo grafo entre
  recargas (cero saltos). Cambiar la semilla = otra disposición.
- **`prefers-reduced-motion` no necesita código**: la regla global de `index.css`
  colapsa la duración y el frame `0%` de cada keyframe es el reposo (deriva 0),
  así que el grafo queda quieto y tenue. Igual que el glitch del logo.
- **viewBox 1000×700 con `preserveAspectRatio="xMidYMid slice"`** para cubrir el
  Hero completo (el contenedor es `absolute inset-0`).
- **Paleta**: solo negro + `#ff6600` (§2), sin tintes. Nada de multicolor tipo
  graphify original: la marca no lo permite (decisión del cliente 2026-09-03).

---

## 13. Sistema de Accesibilidad (2026-08-19 c)

Portado del **módulo de la Fundación Arupo** (`SISTEMA-ACCESIBILIDAD.pdf`) y
adaptado a Connexo. Da a cualquier visitante controles de accesibilidad reales
en **todo el ecosistema** (portada y `/red`): el Navbar es compartido y el
provider envuelve toda la app.

### Piezas
| Pieza | Archivo | Rol |
|-------|---------|-----|
| `AccessibilityProvider` / `useAccessibility` | `context/AccessibilityContext.tsx` | Estado global + persistencia (`localStorage['accessibility-settings']`) + aplicación de clases al `<html>`. |
| `AccessibilityPanel` | `components/AccessibilityPanel.tsx` | Panel modal lateral con los 11 controles; trampa de foco, cierre con ESC, auto-foco, backdrop clicable. |
| `ReadingRuler` | `components/ReadingRuler.tsx` | Guía de lectura (Focus Ruler): franja clara que sigue el puntero/dedo y atenúa el resto. Montado global en `App.tsx`. Comportamiento JS (no clase CSS). |
| `SpeechReader` | `components/SpeechReader.tsx` | Lector de voz (TTS, Web Speech API): lee el texto seleccionado + barra flotante Pausar/Reanudar/Detener. Montado global en `App.tsx`. Comportamiento JS (no clase CSS). |
| Botones disparadores | `components/Navbar.tsx` (`A11yButtons`) | "Modo Visual Total" (ojo) + "Abrir panel" (figura). Visibles en móvil y escritorio. |
| Clases `a11y-*` | `src/index.css` | El CSS real de cada modo + `:focus-visible` global. |

### Modelo de estado (`A11ySettings`)
`fontSize` (1·1.25·1.5) · `lineSpacing` (1·1.5·2) · `dyslexiaFont` · `highContrast`
· `grayscale` · `highlightInteractions` · `readingRuler` · `bigCursor` · `speech`
· `reducedMotion` · `visualAccessibilityMode`.

> ⚠️ **No todo control es una clase CSS en `<html>`.** Los "modos" visuales sí
> (`a11y-*`), pero los de **comportamiento** viven en su propio componente y solo
> leen `settings`: `readingRuler` → `ReadingRuler.tsx`, `speech` →
> `SpeechReader.tsx` (ambos montados en `App.tsx`). Al sumar un control, decidir
> cuál de los dos patrones aplica.

- **Concepto clave**: el estado NO aplica estilos inline salvo `fontSize` /
  `lineHeight`. Todo lo demás es CSS puro activado por una clase en el `<html>`
  (`a11y-high-contrast`, `a11y-grayscale`, `a11y-highlight`, `a11y-reduced-motion`,
  `a11y-visual-total`). Copiar el CSS + el contexto basta para portarlo.
- **Precedencia**: con `visualAccessibilityMode` activo se ignoran el
  `fontSize`/`lineSpacing` del usuario y se fuerza `24px / 1.5`.
- El `useEffect` del contexto hace merge con los defaults al leer localStorage:
  un JSON viejo al que le falte una clave no queda `undefined`. Guardas
  `typeof window` para portabilidad (SSR).

### Decisiones de adaptación a Connexo (importante — NO revertir sin motivo)
- 🔴 **El toggle de tema claro/oscuro del PDF se OMITIÓ a propósito.** La marca
  es negro puro + `#ff6600` **sin tema claro** (§2). Un sol/luna sería o un botón
  sin efecto o inventar una paleta clara que viola la SSOT. Si algún día se
  quiere, es decisión explícita del cliente + construir la paleta clara entera.
- **Sitio siempre oscuro** → `a11y-high-contrast` se implementó directo como
  **negro/blanco puro** (no las dos variantes claro/oscuro del original).
- **`a11y-highlight` usa el naranja de marca `#ff6600`** (el original usaba ámbar
  `#edb729`): el modo suave debe seguir sintiéndose Connexo. El Modo Visual Total
  sí mantiene amarillo `#ff0` sobre negro — ahí manda la función (contraste WCAG
  máximo), no la marca.
- **Lector de voz / TTS (2026-09-21) — `SpeechReader.tsx`.** Web Speech API nativa
  (`window.speechSynthesis`), sin librerías. **Dos disparos según el puntero
  (pedido del cliente):**
  - **Escritorio (mouse/lápiz):** seleccionar texto lo lee (en `pointerup`, gesto).
  - **Móvil (táctil):** **explorar con el dedo** — al deslizar, el bloque bajo el
    dedo (`document.elementFromPoint` → `closest` de tags de texto) se **resalta**
    con la clase `.a11y-tts-reading` (contorno naranja) para que una persona con
    baja visión sepa QUÉ se va a leer, y se lee. La 1.ª lectura sale dentro del
    `pointerdown` (gesto real → **desbloquea la voz en iOS**); las siguientes tras
    un `DWELL` de 160 ms al posarse en un bloque nuevo. En táctil NO se usa la vía
    de selección (evita doble lectura). No hace `preventDefault` → el scroll sigue.
  - **Calidad de voz (feedback "suena defectuosa"):** `scoreVoice` elige la MEJOR
    voz `es` disponible priorizando **Google / natural / neural / premium / online
    y Latinoamérica** (Ecuador) sobre la SAPI robótica por defecto; `rate 0.95`
    (más pausado/"chill"). El salto de calidad real depende de las voces del
    dispositivo (Android/iOS traen buenas; Windows con solo SAPI queda limitado —
    no hay más que hacer client-side sin un TTS externo, descartado por privacidad).
  - Barra flotante (`data-a11y-ui`, `z-[55]`) Pausar/Reanudar/Detener; el texto
    idle cambia según `(pointer: coarse)`. Troceo por frases (~220 chars) contra el
    corte de lecturas largas de Chrome. Ignora selecciones/toques dentro de
    `[data-a11y-ui]`. Al apagar/desmontar: `cancel()` + quita el resalte. Si no hay
    soporte, la barra lo avisa.
- **Cursor grande (2026-09-21) — clase `a11y-big-cursor`.** Usa **PNG 48×48**, no
  cursores SVG: **Safari de escritorio no soporta cursores SVG**. Dos archivos en
  `public/`: `cursor-big.png` (flecha, hotspot `6 4`) para todo y
  `cursor-pointer-big.png` (mano, hotspot `18 4`) para enlaces/botones/`[role]`/
  `[tabindex]`. Alto contraste: blanco + borde negro + guiño naranja. Respaldo
  `auto`: si el navegador ignora el cursor, cae al normal, nunca se rompe. En
  móvil no hay puntero → no afecta al táctil. **Los PNG se generan con
  `@resvg/resvg-js`** desde SVG (script en el scratchpad, dependencia de
  build-time, NO se instala en el repo). ⚠️ No rasterizar copiando base64 a mano:
  se corrompió una vez; usar el rasterizador.
- **Guía de lectura / Focus Ruler (2026-09-21) — `ReadingRuler.tsx`.** Regla de
  oro del cliente: **todos los controles deben servir en teléfono**. Por eso usa
  `pointermove` (unifica ratón, dedo y lápiz) en vez de `mousemove`: en PC sigue
  el cursor, en móvil sigue el dedo al arrastrar/scrollear. El overlay es
  `pointer-events:none` → NUNCA bloquea toques ni scroll. La franja se mueve solo
  con `transform: translate3d` agrupado en `requestAnimationFrame` (§6); el
  oscurecido es una **sombra de gran extensión estática** (`box-shadow 0 0 0
  100vmax rgba(0,0,0,.5)`), no se anima. `z-[45]`: sobre el contenido, bajo el
  navbar (`z-50`) y bajo el panel (`z-[60]/[70]`), así configurarlo no queda
  atenuado. Solo monta cuando está activo.
- **`a11y-dyslexia` (2026-09-21) NO carga OpenDyslexic.** Se evaluó y se descartó:
  su eficacia está debatida en los estudios y añade ~150KB de asset. En su lugar,
  el enfoque **recomendado por BDA/WebAIM/W3C**: `font-family` a una sans muy
  legible (Verdana/Tahoma/Arial/system-ui) + `letter-spacing: 0.06em` +
  `word-spacing: 0.16em` + `line-height: 1.6` + `font-style: normal` (quita el
  italic de `.font-heading`), todo `!important` sobre `.a11y-dyslexia *`. Cero
  peso extra. Si el cliente pide la tipografía OpenDyslexic concreta, es sumar un
  woff2 self-host (nunca CDN) — decisión explícita.
- **`.glass` se neutraliza a mano** en `a11y-high-contrast` / `a11y-visual-total`:
  el navbar usa `backdrop-filter` (no la utilidad `backdrop-blur-*`), así que el
  CSS del modo lo pone `#000` + `backdrop-filter: none`.
- **`svg:not(.a11y-icon)`** se pasa a grises en Visual Total. Los iconos de los
  **controles de accesibilidad** llevan la clase **`a11y-icon`** (en el Navbar y
  el panel) para seguir legibles. Regla: cualquier SVG que NO deba grisarse en
  Visual Total lleva `a11y-icon`.
- Las reglas `a11y-*` usan `!important` a propósito (deben ganar a cualquier
  estilo). Son **opt-in**: al apagarlas, el sitio vuelve intacto (verificado —
  `<html>` queda solo con `dark`, estilos inline limpios).

### Reglas al tocar esto
- Iconos nuevos → `components/icons.tsx` (§8). Se añadieron `EyeIcon`,
  `AccessibilityIcon`, `CloseIcon`.
- El panel es un `role="dialog"` accesible: no romper la trampa de foco, el ESC,
  ni los `aria-pressed` de los toggles.
- Solo se anima `transform`/`opacity` en el panel (Framer) — coherente con §6.

---

## 14. Trabaja con nosotros — página `/trabaja` (2026-09-01)

Página propia (`pages/TrabajaPage.tsx`, lazy) con un **conmutador de 2 pestañas**
(píldora que se desliza con `layoutId`): **Vendedor/Distribuidor** y
**Voluntariado**. Cada pestaña = pitch a la izquierda + formulario a la derecha,
con cruce de opacidad entre pestañas (`AnimatePresence mode="wait"`). Enlazada
en el Navbar (badge "Únete") y el Footer.

### Piezas
| Pieza | Archivo | Rol |
|-------|---------|-----|
| Página + pestañas + pitches | `pages/TrabajaPage.tsx` | Layout, conmutador, `SellerPitch`/`VolunteerPitch`. |
| Formulario de vendedor | `components/careers/SellerForm.tsx` | 2 pasos: datos → **agendar entrevista** → código. |
| Formulario de voluntario | `components/careers/VolunteerForm.tsx` | Fiel al Google Form (19 preguntas, accesibilidad). |
| Agendador | `components/careers/InterviewScheduler.tsx` | 14 días corridos desde HOY (con sábados y domingos) × 9 horas (09–18 h); solo se tachan las horas de hoy que ya pasaron. Sin bloqueo: varias personas pueden elegir el mismo horario. |
| Primitivas | `components/careers/FormKit.tsx` | `Field`, `TextInput`, `TextArea`, `ChipGroup`, `Honeypot`. |
| Estados de envío | `components/careers/FormFeedback.tsx` | `SubmitButton`, `SuccessCard`, `ErrorNotice`. |
| Envío a Discord | `config/discord.ts` | POST a webhook con embed; nunca lanza (respaldo). |
| Código de entrevista | `config/interviewCode.ts` | Genera `ENT-XXXXXX`. (El bloqueo de cupos `slots.ts` se retiró el 2026-11-22.) |
| Contenido/opciones | `data/careers.ts` | Perks, opciones de ambos formularios, constantes de agenda. |

### Decisiones (NO revertir sin motivo)
- 🔴 **Esto NO es auto-registro del producto** (SSOT §0 sigue vigente: la cuenta
  Connexo la crea Connexo). Son formularios de **reclutamiento** (vender / ser
  voluntario). El copy no debe implicar signup del producto.
- 🔴 **No publicar cifras internas del plan de comisiones/sueldos** (viven en el
  proyecto Connexo Sellers y el manual confidencial). El pitch de vendedor
  **teasea** ("comisión por plan", "sueldo base por metas", "arma tu red") sin
  números; el detalle se conversa en la entrevista. "Solo lo necesario para
  generar dudas" (pedido del cliente).
- **Envío = Discord por webhook** (pedido del cliente). Dos webhooks (uno por
  formulario) en env vars `VITE_DISCORD_WEBHOOK_SELLERS` /
  `_VOLUNTEERS`. Se hace `fetch` POST con embed desde el navegador (Discord
  responde CORS). Si no hay webhook o falla → **respaldo a WhatsApp** con todo lo
  llenado ya prellenado (nunca se pierde el lead). Las URLs son "secretas a
  medias" (van al bundle): si abusan, se regenera el webhook.
- **Entrevista con código, SIN bloqueo de horarios** (2026-11-22). Antes cada
  horario lo podía tomar una sola persona (módulo `config/slots.ts` con
  Supabase/`localStorage`). El cliente lo **retiró**: las capacitaciones son
  grupales y chocaban con ese bloqueo → ahora **varias personas pueden elegir el
  mismo día y hora**. Se borró `slots.ts`, las vars `VITE_SUPABASE_*` de
  `.env.example` y la tabla `interview_slots` ya no se usa (si existe en algún
  Supabase, es inerte). No reintroducir el bloqueo sin que el cliente lo pida:
  fue una decisión explícita. Está en el historial de git (`git show 5e89153:src/config/slots.ts`).
- **El código de entrevista** (`ENT-XXXXXX`, alfabeto sin 0/O/1/I para dictarlo)
  se genera en cliente con `crypto.getRandomValues` (`config/interviewCode.ts`).
  Solo identifica la postulación: viaja en el aviso de Discord junto al horario
  elegido. **Discord es el único registro**; si falla (o no hay webhook, p. ej. en
  dev) se muestra el respaldo a WhatsApp con todo prellenado. Éxito = Discord OK.
- **Formulario de voluntariado**: es el Google Form real "Formulario de
  Voluntariado – CONNEXO" (perfil + disponibilidad + **necesidades de
  accesibilidad**). Se fusionó el "Email" autogenerado con "Correo electrónico"
  (uno solo). El campo "¿Qué tipo de discapacidad?" es **condicional** (aparece
  al elegir "Sí"). No inventar campos: si cambia el form, actualizar `data/careers.ts`.

### Agenda: desde hoy y con fines de semana (2026-11-22)
- El cliente pidió que la entrevista pueda agendarse **el mismo día** y también
  **sábados y domingos** (tiene capacitaciones con vendedores en fin de semana).
  Antes `businessDays()` saltaba sábado/domingo; si hoy caía en fin de semana la
  agenda "empezaba mañana (lunes)". Ahora `upcomingDays()` da `INTERVIEW.daysAhead`
  (14) días **corridos** desde hoy, y las mismas horas (`INTERVIEW.hours`) valen
  todos los días. Si el cliente quiere horario distinto en fin de semana, es
  añadir un `weekendHours` a `INTERVIEW` y elegirlo por `getDay()` en el agendador.
- **Horas ofrecidas: 9, 10, 11, 12, 14, 15, 16, 17 y 18** (`INTERVIEW.hours`). Se
  sumó **18:00** porque el cliente da capacitaciones grupales a las 6 pm y esa hora
  tiene que poder elegirse (todos los días; si algún día solo debe existir en
  ciertas fechas, hay que añadir esa regla). La grilla de horas es de **3 columnas**
  (9 horas = 3×3 exacto, y cada botón queda cómodo de tocar en 320 px).
- **Hoy solo se ofrece si le queda alguna hora** (`hasHoursLeftToday`, misma regla
  que `disabled` en el agendador: la hora debe ser estrictamente mayor que la
  actual). Si ya no queda ninguna, arranca desde mañana en vez de mostrar un día
  entero tachado. La pastilla de hoy dice "HOY" en vez del día de la semana.
- La hora usa el reloj del **dispositivo** del visitante (Ecuador = UTC-5 sin DST).

### 🔴 Rejillas CSS: la columna que contiene algo scrolleable necesita `minmax(0,1fr)`
(Reportado 2026-11-22: en el teléfono, al pulsar "CONTINUAR A LA AGENDA" el
formulario se veía cortado por la derecha.) La rejilla de `TrabajaPage.tsx` era
`grid` con una sola columna implícita `1fr` = `minmax(auto,1fr)`: el mínimo
"auto" es el ancho de contenido, y la **tira horizontal de 14 días** del agendador
(`overflow-x-auto`) es más ancha que el teléfono, así que ensanchaba TODA la
columna y la tarjeta se salía de la pantalla (el `overflow` de un hijo **no**
reduce el tamaño intrínseco de sus ancestros).
→ Columna móvil `grid-cols-[minmax(0,1fr)]`, escritorio
`lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)]` y `min-w-0` en los dos hijos.
**Regla**: en una rejilla o flex cuyo hijo contenga una tira scrolleable, la pista
debe ser `minmax(0,…)` y el hijo `min-w-0`; si no, la tira estira la página.
Verificación rápida: `document.documentElement.scrollWidth === innerWidth` a 320 y 375 px.

### Reglas al tocar esto
- Iconos nuevos → `components/icons.tsx` (§8). Se añadieron `BriefcaseIcon`,
  `SendIcon`, `SpinnerIcon`.
- Contacto/mensajes de WhatsApp de respaldo → `config/site.ts` (`waMsg.seller`,
  `waMsg.volunteer`). No hardcodear (§8).
- Solo `transform`/`opacity` en lo animado (§6). El `Honeypot` (trampa anti-spam
  invisible) va fuera del flujo; si trae texto, se descarta el envío en silencio.
- **Env vars**: plantilla en `.env.example`; `.env` está en `.gitignore` (nunca
  se commitea). En producción van en Vercel + Redeploy.
- ⚠️ **Verificación en el preview**: el pane a veces pinta negro y **mapea mal las
  coordenadas** del clic con esta página (navbar `fixed` + animaciones CSS
  permanentes). El DOM es correcto. Para verificar interacciones, conviene manejar
  por `.click()`/estado y leer el DOM, no depender del screenshot/clic por pixel.

---

## 15. Productos físicos — sección RETIRADA (2026-10-27)

**Estado: no hay sección de tarjetas ni pulseras en la portada.** El cliente
tras ver el `ProductsMosaic` en producción: "no me gustó cómo quedó… quitemos por
ahora la sección". Se quitó de `Landing.tsx` y se borró **todo lo que solo ese
mosaico usaba**: `components/ProductsMosaic.tsx`, `data/products.ts`,
`public/tarjetas/` (8 WebP), `public/pulseras/` (2 WebP), `waMsg.cards` en
`config/site.ts` y, en `tailwind.config.js`, los keyframes/animaciones
`product-float`, `product-sway`, `nfc-wave`, `neon-flicker` y las sombras
`neon` / `neon-soft`. (`marquee` se queda: ya existía antes.)

> ⚠️ **"Por ahora" ≠ restaurar tal cual.** Si el cliente pide volver a mostrar los
> productos, **no revivir este mosaico**: fue rechazado. Preguntar qué no gustó
> y rediseñar. Las piezas siguen en git para reaprovechar lo que sirva:
> `git show 097fd98:src/components/ProductsMosaic.tsx` (y `…:src/data/products.ts`);
> los WebP: `git checkout 097fd98 -- public/tarjetas public/pulseras`.

### Historia (qué se probó y qué dijo el cliente — no repetir)
1. **`CardsShowcase`** (commit `0c4c577`): par portada/reverso GRANDE tras "Bajo el
   toque" con selector por nombre de diseño. Cliente: "están gigantes… es para
   que vean", "sin nombres, solo las imágenes", "**que no ocupe tanto espacio, la
   página ya es larga**". Se borró.
2. **`ProductsMosaic`** (commit `097fd98`): damero compacto 2×2 (pulsera cerrada +
   cinta de portadas / cinta de reversos + pulsera aro) con neón y ondas NFC,
   justo tras `PlanMatrix`. Cliente: "no me gustó cómo quedó". Se borró.

Lección: dos intentos seguidos fallaron por **cómo se muestran**, no por tener
las imágenes. Antes de un tercero, mostrar una propuesta/boceto y acordar el
formato; no publicar a ciegas.

### Notas técnicas que sí valen si vuelven las imágenes
Las fuentes NO están en el repo: `Tarjetas Connexo/` (8 PDF) y `Pulseras/`
(3 SVG de Canva) están ignoradas en git, como `/Perfiles/`. Siguen en la
máquina del cliente.
- **PDF → PNG**: PyMuPDF (`get_pixmap(alpha=True)`), instalado en el scratchpad,
  NO en el repo. No hay `pdftoppm`/ImageMagick/Ghostscript.
- **SVG → WebP: NO usar PyMuPDF** (no aplica las máscaras `feColorMatrix` y deja
  un rectángulo negro opaco). **Renderizar en Chrome**: página local que dibuja el
  SVG en un `<canvas>` 2000×2000, recorta al bbox no transparente y exporta
  `toDataURL('image/webp')` a un servidor local de scratchpad que lo guarda.
- De los 3 SVG se habían usado 2 (`p1` aro + extendida; la cerrada de `p2`).
  `p3` (cotas "240mm / 17mm / 13mm") se dejó fuera: texto azul marino ilegible
  sobre negro y esas medidas no están en el manual.
- **Los 4 diseños de tarjeta son REALES** (Connexo, Quantum Code, Fundación
  Arupo, Arupo CTI): cada reverso llevaba el QR de un perfil real y el nombre de
  una persona. Si un cliente retira su permiso, quitar su diseño.
- **Copy honesto (§0)**: solo "un toque abre tu perfil" con tarjeta o accesorio;
  CTA a WhatsApp, **nunca a un formulario de registro**.
- Animación (§6): solo `transform`/`opacity`, CSS puro, pausada fuera de pantalla;
  nada de estroboscopio (§13). Esquinas de tarjeta: `rounded-[3.33%/5.28%]`.

### ⚠️ Verificación en el preview
- El pane pinta negro en cuanto `scrollY > 0`. Truco: `display:none` a los demás
  hijos de `<main>` y `scrollTo(0,0)`, o un `resize_window` altísimo.
- **El dev server NO recarga `tailwind.config.js`**: tras añadir keyframes o
  `animation`, reiniciar `preview_start`, o las clases `animate-*` nuevas quedan
  en `animation-name: none` aunque el build de producción sí las tenga.

---

## 16. Verificación de dominio de Meta (2026-10-29)

`index.html` incluye, en el `<head>`:

```html
<meta name="facebook-domain-verification" content="0c5cfvqh06tf6h1ezcvwycrea676pf" />
```

- **Para qué**: Meta exige demostrar que el dominio es de quien configura la
  cuenta de **WhatsApp Business API** / Business Manager (Brand Safety → Dominios).
  Meta busca ese `<meta>` en la página de inicio del dominio.
- **Está en `index.html` (no en un componente React)** a propósito: Meta lee el
  HTML crudo sin ejecutar JS, y una SPA solo sirve eso. Vite lo copia tal cual a
  `dist/index.html` (verificado).
- **No borrarla ni "limpiar" el head**: sin ella, Meta puede quitar la
  verificación del dominio y bloquear la API de WhatsApp / anuncios / eventos.
- **Host a verificar**: la landing responde en `web.connexoapp.com`. El apex
  `connexoapp.com` no tiene registro `@` (memoria `dns-hosting-topology`), así que
  en Meta hay que verificar `web.connexoapp.com` (o `connexoapp.com` solo si antes
  se le crea el registro y apunta a este proyecto). El token es del Business
  Manager: si cambia de cuenta, Meta emite otro y se reemplaza el `content`.

---

## 17. SEO — metadatos por ruta, HTML estático y sitemap (2026-12-29)

- **Fuente única: `src/config/seo.ts`** (`staticPages`, `blogMeta`, `postMeta`,
  `missingPostMeta`, `headTags`). La usan el navegador (`hooks/usePageMeta`) y el
  build. **Ruta nueva = añadirla a `staticPages` y a `App.tsx`**; así entra sola
  al sitemap.
- **`npm run build` = `tsc` + `vite build` + `scripts/prerender.mjs`.** El último
  escribe `dist/<ruta>/index.html` con su `<head>` propio (título, descripción,
  canónico, Open Graph, Twitter, JSON-LD: `Organization`, `WebSite`,
  `BlogPosting`, `BreadcrumbList`, `FAQPage`). El blog lleva además el artículo
  completo en el HTML; la portada, `/red` y `/trabaja` solo el `<head>`.
- **En `index.html` no borrar `<!-- seo:start -->` / `<!-- seo:end -->`** (el
  build falla a propósito si faltan). Las etiquetas que se reescriben llevan
  `data-seo`; la verificación de Meta (§16) va fuera del bloque.
- **`sitemap.xml` ya no está en `public/`**: se genera en `dist/`, sin las páginas
  `noindex`, con `lastmod` real en los artículos. `public/robots.txt` sigue igual.
- **Host = `web.connexoapp.com`** (`SITE_URL` en `seo.ts` + la línea de
  `robots.txt`). Los perfiles de `connexoapp.com/<usuario>` no van en el sitemap.
- ⚠️ El prerender depende de que Vercel sirva `dist/<ruta>/index.html` antes del
  `rewrite` a `/index.html`. Comprobación: `curl` a
  `https://web.connexoapp.com/trabaja` debe traer el título de esa página.
- Search Console: propiedad `web.connexoapp.com` → **Sitemaps** → `sitemap.xml`.
- **"Connexo" a secas es una palabra disputada** (en búsqueda aparece antes una
  plataforma de Honeywell para empresas de servicios públicos, y hay marcas de
  nombre parecido). Apuntar a "Connexo Ecuador", "tarjeta NFC", "menú digital
  QR", "agenda para barberías" y similares.

---

## 18. Blog — `/blog` y `/blog/<slug>` (2026-12-15)

Pedido del cliente: un área de blog dentro del sitio. **Cada artículo se le
muestra y se aprueba antes de publicarlo.** Hoy hay **14 publicados** (NFC, papel
vs. digital, menú QR, barberías, inmobiliarias, link en bio, veterinarias,
consultorios, artistas, uniformes, tiendas, club de clientes, analíticas y el 10%
de la Fundación Arupo) y **ningún borrador pendiente**.

**CONECTA no es un plan con funciones propias** (dicho por el cliente,
2026-12-29): es la manera de decir que alguien está en prueba gratuita del PRO o
del ULTRA. En los artículos no describir CONECTA como un plan aparte.

### Piezas
| Pieza | Archivo | Rol |
|-------|---------|-----|
| Tipos + utilidades | `data/blog.ts` | `posts` (publicados; en desarrollo suma borradores), `categories`, `findPost`, `sortedPosts`, `relatedPosts`, `readMinutes`, `formatDate`. |
| Publicados | `data/blog-posts.ts` | `published`. |
| Borradores | `data/blog-drafts.ts` | `draftPosts()`. Es función para que el build lo elimine entero. |
| Índice | `pages/BlogPage.tsx` | Más nuevo destacado + rejilla; chips por categoría; estado vacío. |
| Artículo | `pages/BlogPostPage.tsx` | Encabezado, portada, cuerpo, CTA a WhatsApp, "Sigue leyendo". |
| Cuerpo | `components/blog/PostBody.tsx` | Bloques → HTML. |
| Tarjeta/portada | `components/blog/PostCard.tsx` | `PostCard`, `PostCover`, `CategoryChip` (con "Borrador"), `PostMeta`. |

### Cómo publicar un artículo
1. El cliente lo lee con `npm run dev` en `/blog` y lo aprueba.
2. **Mover** su objeto de `draftPosts()` a `published` en `data/blog-posts.ts` y
   ponerle la fecha real. **No cambiar el `slug` después.**
3. `npm run build` → commit + push. El HTML, los metadatos y el sitemap salen solos.
4. Cada artículo tiene su tarea en el CRM (área SEO → Tareas, «Blog · título»):
   publicados en «Hecha», borradores en «En revisión». Al publicar uno, pasar la
   suya a «Hecha».

Campos: `title` (el artístico), `seoTitle` (la búsqueda primero, ≤ 60), `excerpt`
(≈150, es la meta description), `category`, `body`; opcionales `ecosystem`,
`cover`, `coverAlt`, `ogImage` (PNG 1200×630; las redes no leen SVG), `updated`.

`body` es una lista de bloques: `scene` (apertura con capitular), `p`, `h2`, `h3`,
`ul`, `ol`, `quote`, `callout`, `table`, `faq` (visible y además como `FAQPage`).
Valen `**negrita**` y `[texto](/ruta)` o `[texto](https://…)`. Un enlace a un
artículo sin publicar se muestra como texto.

**Encabezado de `/blog`**: solo el bloque del título lleva el degradado naranja
(`#ff6600` → `#972700`, brillo al centro), debajo de una barra en negro. Se probó
una imagen de banner con el lema y **al cliente no le gustó**: no reponerla.

Portadas: SVG propios, sin texto, negro + `#ff6600`, con lo importante al centro
(las tarjetas recortan los bordes). El PNG se saca del SVG con Edge sin interfaz
(`--headless=new --screenshot --window-size=1200,630`).

### Decisiones (NO revertir sin motivo)
- **Vacío = honesto.** Sin publicados, `/blog` dice "Todavía no hay nada
  publicado" y se marca `noindex`; un slug inexistente muestra "Ese artículo no
  existe" y también `noindex`. Nunca llenar con artículos falsos ni relleno (misma
  filosofía que la RED CONNEXO, §10).
- **Portada sin imagen = constelación.** Si el artículo no trae `cover`, se dibuja
  un SVG estático de nodos enlazados, único por slug (PRNG `mulberry32` sobre el
  hash del slug → mismo dibujo siempre). Solo negro + `#ff6600`, cero animación.
- **Los metadatos del artículo los fija su propia página**: `Routes` pasa `null`
  a `usePageMeta` en las rutas del blog (los efectos de los hijos corren antes que
  los del padre y `Routes` los pisaría).
- **CTA = WhatsApp, nunca registro** (§0). Con `ecosystem` usa `waMsg.ecosystem()`;
  sin él, `waMsg.general`.
- **H3 en `font-sans`**: la tipografía de impacto es solo para H1/H2 (§2).
- **Los artículos NO se mezclan con los de demostración**: los perfiles de
  `public/perfiles` son negocios ficticios (§5); un negocio real solo se nombra
  con su permiso.
- **Navbar: menú completo desde `xl`.** Con "Blog" son 7 enlaces; en 1024 px (`lg`)
  ya se partían en 2-3 líneas antes de sumarlo. Por debajo de 1280 px sale el menú
  hamburguesa. Verificado a 1280 px: cada etiqueta en una sola línea.

### Verificación hecha (preview, con 3 artículos de prueba ya retirados)
Índice con destacado + rejilla + filtros · artículo con los 7 tipos de bloque ·
enlaces internos/externos/peligroso · `/blog/` con barra final · slug inexistente ·
navegación SPA (título y descripción se restauran al salir) · sin desborde
horizontal a 375 px · sin errores de consola.
