import { plans } from './pricing'
import { site } from '../config/site'
import type { BlogPost } from './blog'

// ─────────────────────────────────────────────────────────────
//  ARTÍCULOS PUBLICADOS  ·  todo lo de aquí está en el sitio.
//
//  Solo entra lo que el cliente aprobó. Cada afirmación sobre el producto está
//  contrastada con el manual (§0). No cambiar un `slug` ya publicado.
// ─────────────────────────────────────────────────────────────

const pro = plans.find((p) => p.id === 'pro')!
const ultra = plans.find((p) => p.id === 'ultra')!

export const published: BlogPost[] = [
  // ─────────────────────────────────────────── 1 · NFC
  {
    slug: 'tarjeta-nfc-como-funciona',
    title: 'Un toque: qué pasa cuando acercas una tarjeta NFC a un teléfono',
    seoTitle: 'Tarjeta NFC en Ecuador: cómo funciona en iPhone y Android',
    excerpt:
      'Qué es una tarjeta NFC, en qué teléfonos funciona, qué abre al acercarla y qué hacer si el celular de tu cliente no la lee.',
    date: '2026-12-29',
    category: 'producto',
    cover: '/blog/tarjeta-nfc-como-funciona.svg',
    ogImage: '/blog/tarjeta-nfc-como-funciona.png',
    coverAlt: 'Una tarjeta que emite ondas hacia la pantalla de un teléfono',
    body: [
      {
        type: 'scene',
        text: 'Feria de emprendimiento, sábado, tres de la tarde. Alguien te pide el contacto. En lugar de buscar un cartoncito doblado en la billetera, acercas tu tarjeta a su teléfono. En la pantalla aparecen tu nombre, tu foto y todo lo que vendes. No tuvo que escribir ni una letra.',
      },
      {
        type: 'p',
        text: 'Ese es todo el truco, y no tiene nada de magia. Vale la pena entenderlo en dos minutos, porque de eso depende que tu tarjeta trabaje o solo se vea bonita.',
      },
      { type: 'h2', text: 'Qué es una tarjeta NFC' },
      {
        type: 'p',
        text: 'NFC quiere decir **comunicación de campo cercano**: la misma familia de tecnología con la que pagas acercando el celular al datáfono. Dentro de la tarjeta hay un chip diminuto, sin batería, que guarda una dirección web. Cuando un teléfono se acerca a pocos centímetros, la lee y ofrece abrirla.',
      },
      {
        type: 'p',
        text: 'La tarjeta no guarda tu información: guarda **el camino hasta ella**. Por eso puedes cambiar precios, fotos, teléfono u horarios, y la tarjeta que ya entregaste sigue funcionando. Abre la versión de hoy.',
      },
      { type: 'h2', text: '¿Funciona en iPhone y en Android?' },
      {
        type: 'table',
        head: ['Teléfono del cliente', 'Qué tiene que hacer'],
        rows: [
          ['iPhone XS, XR o más nuevo', 'Acercarlo con la pantalla encendida y tocar el aviso que aparece'],
          ['Android con NFC', 'Tener el NFC activado y la pantalla desbloqueada'],
          ['Sin NFC o iPhone más antiguo', 'Escanear el código QR con la cámara'],
        ],
      },
      {
        type: 'callout',
        title: 'Si no lee a la primera',
        text: 'Revisa que no esté en modo avión ni con la cámara abierta, y quita la funda si es gruesa o tiene una placa metálica. En iPhone se acerca la parte de arriba; en Android la antena cambia de sitio según el modelo, así que desliza la tarjeta por la espalda del teléfono.',
      },
      { type: 'h2', text: 'Lo que importa es lo que pasa después del toque' },
      {
        type: 'p',
        text: 'Aquí está la diferencia entre una tarjeta llamativa y una que vende. Si al acercarla solo aparece un número, tienes una tarjeta de papel con chip. En Connexo lo que se abre es tu **perfil**, una página propia en **connexoapp.com/tu-negocio** con lo que la otra persona necesita para decidir:',
      },
      {
        type: 'ul',
        items: [
          'Botones para llamarte, escribirte por WhatsApp o mandarte un correo.',
          'Guardar tu contacto en su agenda, con un archivo vCard.',
          'Tus redes, tus enlaces, tus horarios y tu ubicación.',
          'Y según tu plan y tu rubro: catálogo, galería, reseñas, reservas o club de clientes.',
        ],
      },
      { type: 'h2', text: 'NFC y QR no compiten' },
      {
        type: 'p',
        text: 'El toque es para la persona que está frente a ti. El código QR es para el afiche, el empaque, la vitrina o una historia de Instagram. Los dos abren el mismo perfil, así que no mantienes dos cosas. Si todavía dudas entre seguir con cartón o dar el salto, lee la [carta de despedida a la tarjeta de papel](/blog/tarjeta-de-presentacion-digital-vs-papel).',
      },
      { type: 'h2', text: 'Preguntas que siempre nos hacen' },
      {
        type: 'faq',
        items: [
          {
            q: '¿La otra persona necesita instalar una app?',
            a: 'No. Tu perfil se abre en el navegador de su teléfono, sin cuenta y sin contraseña.',
          },
          {
            q: '¿Qué pasa si cambio de número o de dirección?',
            a: 'Lo editas en tu panel y el perfil cambia al instante; la tarjeta no se vuelve a imprimir. Eso sí: si cambias tu nombre de usuario, el enlace anterior deja de funcionar, también el grabado en la tarjeta.',
          },
          {
            q: '¿Cuánto cuesta tener un perfil Connexo?',
            a: `Puedes probarlo gratis. Después, ${pro.name} cuesta $${pro.monthly} al mes o $${pro.yearly} al año, y ${ultra.name} $${ultra.monthly} al mes o $${ultra.yearly} al año. La comparación completa está en [planes](/#planes).`,
          },
          {
            q: '¿Puedo crear la cuenta por mi cuenta?',
            a: 'No. La cuenta la crea Connexo y te entrega tu acceso: nos escribes por WhatsApp y arrancamos.',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── 2 · papel vs. digital
  {
    slug: 'tarjeta-de-presentacion-digital-vs-papel',
    title: 'Carta de despedida a la tarjeta de papel',
    seoTitle: 'Tarjeta de presentación digital vs. papel en Ecuador',
    excerpt:
      'La tarjeta de papel se pierde, se moja y se queda vieja. Qué gana y qué pierde un negocio al pasarse a una tarjeta digital, sin humo.',
    date: '2026-12-29',
    category: 'producto',
    cover: '/blog/tarjeta-de-presentacion-digital-vs-papel.svg',
    ogImage: '/blog/tarjeta-de-presentacion-digital-vs-papel.png',
    coverAlt: 'Una tarjeta de papel que se deshace en puntos de luz',
    body: [
      {
        type: 'scene',
        text: 'Querida tarjeta de papel: nos acompañaste años. Estuviste en ferias, en reuniones y en el parabrisas de algún carro que no te pidió. Te guardaron en billeteras que nadie volvió a abrir. No es tu culpa. Es que ya no alcanzas.',
      },
      { type: 'h2', text: 'Lo que haces bien, y hay que decirlo' },
      {
        type: 'p',
        text: 'Te entregan sin explicar nada. Se te siente en la mano. En un mundo de pantallas, un buen cartón todavía llama la atención. Si tu negocio vive de ese gesto, no lo pierdas: una [tarjeta NFC](/blog/tarjeta-nfc-como-funciona) también pasa de mano en mano.',
      },
      { type: 'h2', text: 'Donde te quedas corta' },
      {
        type: 'ul',
        items: [
          '**Envejeces el día que algo cambia.** Nuevo número, nuevo precio, nueva dirección: a reimprimir.',
          '**No cuentas si alguien te miró.** Se reparten cien y nadie sabe cuántas acabaron en la basura.',
          '**No vendes.** No muestras catálogo, no agendas, no cobras.',
          '**Dependes de que alguien teclee.** Un dígito mal copiado y ese cliente no llega.',
        ],
      },
      { type: 'h2', text: 'Frente a frente' },
      {
        type: 'table',
        head: ['', 'Tarjeta de papel', 'Perfil Connexo'],
        rows: [
          ['Cambiar un dato', 'Reimprimir', 'Se edita y se ve al instante'],
          ['Guardar tu contacto', 'Teclear a mano', 'Un botón (vCard)'],
          ['Mostrar lo que vendes', 'Lo que quepa en el cartón', 'Catálogo y galería (PRO y ULTRA)'],
          ['Saber si funcionó', 'No hay forma', 'Visitas, clics y conversión'],
          ['Entregarse', 'De mano en mano', 'Tarjeta NFC, QR o enlace'],
        ],
      },
      { type: 'h2', text: 'El cambio de verdad: saber qué pasa después' },
      {
        type: 'p',
        text: 'Cada perfil Connexo cuenta visitas, clics y **conversión**, es decir, cuántas visitas terminaron tocando algo. Un mismo visitante cuenta una vez cada media hora y tus propias visitas no se suman, así que el número no se infla solo.',
      },
      {
        type: 'p',
        text: 'Con eso dejas de adivinar. Si entra mucha gente y nadie toca nada, el problema no es la tarjeta: es lo que estás ofreciendo arriba.',
      },
      { type: 'quote', text: 'Deja tu tarjeta de papel en el pasado. Un toque abre tu perfil, y ese perfil trabaja.' },
      { type: 'h2', text: 'Cómo hacer el cambio sin perder clientes' },
      {
        type: 'ol',
        items: [
          'Escribe una biografía corta que diga **qué haces y dónde**, no adjetivos.',
          'Pon arriba lo que quieres que hagan primero: escribirte, agendar o ver tu catálogo.',
          'Sube fotos ligeras. Con datos móviles, una imagen de varios megas se nota.',
          'Imprime tu código QR donde antes dejabas tarjetas: mostrador, empaque, vitrina.',
          'Las tarjetas que te sobren, úsalas hasta el final. No hay que botar nada.',
        ],
      },
      { type: 'h2', text: 'Preguntas frecuentes' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Tengo que dejar de usar tarjetas de papel?',
            a: 'No. Puedes imprimir tu código QR en las nuevas para que sigan siendo el puente a tu perfil.',
          },
          {
            q: '¿Sirve para alguien que trabaja solo, sin local?',
            a: 'Sí. La plantilla Estándar está pensada para profesionales, consultores y empresas de servicios.',
          },
          {
            q: '¿Puedo ocultar mi perfil mientras lo preparo?',
            a: 'Sí. Hay un control para publicar u ocultar el perfil completo, así lo dejas listo antes de compartir el enlace.',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── 3 · gastronomía
  {
    slug: 'menu-digital-qr-restaurantes',
    title: 'La carta que sabe cuándo se acabó el coco',
    seoTitle: 'Menú digital con QR para restaurantes en Ecuador',
    excerpt:
      'Menú con QR, pedidos con código de rastreo, comandas en vivo e inventario que marca un plato como agotado. La plantilla Gastronomía por dentro.',
    date: '2026-12-29',
    category: 'rubros',
    ecosystem: 'gastronomia',
    cover: '/blog/menu-digital-qr-restaurantes.svg',
    ogImage: '/blog/menu-digital-qr-restaurantes.png',
    coverAlt: 'Un plato visto desde arriba con un código de puntos en el centro',
    body: [
      {
        type: 'scene',
        text: 'Viernes, nueve de la noche. La mesa cuatro pide el encocado. La cocina responde que el coco se acabó hace media hora y nadie avisó. El mesero vuelve a la mesa con cara de disculpa. Ese momento tiene arreglo.',
      },
      { type: 'h2', text: 'Un menú con QR no es un PDF' },
      {
        type: 'p',
        text: 'Muchos “menús digitales” son la carta impresa convertida en foto: hay que hacer zoom, no se puede pedir y nadie sabe qué se terminó. Un menú de verdad se toca: platos por categoría, con foto, precio, descripción y **alérgenos** en cada ficha, y un buscador que no se pierde con las tildes.',
      },
      { type: 'h2', text: 'Lo que ve tu cliente' },
      {
        type: 'ul',
        items: [
          'Tus **Platos Estrella** en un carrusel que se desliza.',
          'El menú completo, ordenado por categorías.',
          'La ficha de cada plato, con la opción de pedir desde la mesa o a domicilio.',
          '**Rastrear mi pedido**, con el código que recibe al pedir.',
        ],
      },
      { type: 'h2', text: 'El camino de un pedido (plan ULTRA)' },
      {
        type: 'ol',
        items: [
          'El cliente arma su pedido y recibe un código en pantalla.',
          'Paga con el método que tengas habilitado o te manda el comprobante por WhatsApp.',
          'Te suena el aviso y el pedido entra en Comandas como pendiente.',
          'Confirmas el pago, y recién ahí avanza: **preparando, listo, en camino y entregado**.',
          'El cliente sigue cada paso en vivo, sin escribirte “¿y mi pedido?”.',
        ],
      },
      {
        type: 'callout',
        title: 'La cocina no trabaja gratis',
        text: 'Un pedido no pasa de pendiente a preparando sin el pago confirmado. Es a propósito.',
      },
      { type: 'h2', text: 'El plato que se agota solo' },
      {
        type: 'p',
        text: 'En el inventario cargas tus insumos y enlazas cada plato con su receta. Cada venta descuenta lo que consume. Si falta cualquier ingrediente, el plato aparece como **agotado** y no se puede pedir; cuando repones, vuelve solo. Empieza por tus platos estrella: es donde más duele vender algo que ya no hay.',
      },
      { type: 'h2', text: 'Reservas que llegan con el pedido hecho' },
      {
        type: 'p',
        text: 'Las reservas de mesa permiten elegir fecha, hora y número de personas y, desde el mismo formulario, **adelantar los platos**. La cocina arranca antes y tu cliente espera menos.',
      },
      { type: 'h2', text: 'Qué trae cada plan' },
      {
        type: 'table',
        head: ['Para tu restaurante', 'PRO', 'ULTRA'],
        rows: [
          ['Platos en el menú', 'Hasta 25', 'Sin límite'],
          ['Galería y reseñas', 'Sí', 'Sí'],
          ['Club de clientes', 'Sí', 'Sí'],
          ['Comandas en vivo', 'No', 'Sí'],
          ['Reservas de mesa', 'No', 'Sí'],
          ['Inventario con recetas', 'No', 'Sí'],
        ],
      },
      { type: 'h2', text: 'Preguntas de dueños de restaurante' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Puedo cargar mi menú desde Excel?',
            a: 'Sí, en ULTRA: importación masiva desde Excel o CSV, con una vista previa antes de aplicar los cambios.',
          },
          {
            q: '¿Mis clientes pueden pedir factura?',
            a: 'Pueden solicitarla desde el perfil con su RUC y sus datos; la solicitud te llega dentro del pedido para que la emitas.',
          },
          {
            q: '¿Cómo cobro los pedidos?',
            a: 'Con link de pago, PayPhone, transferencia o WhatsApp. Lo explicamos en [un solo enlace que también cobra](/blog/link-en-bio-para-vender).',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── 4 · barbería
  {
    slug: 'agenda-para-barberias-reservas-y-sellos',
    title: 'La silla que nunca se queda esperando',
    seoTitle: 'Agenda online para barberías: reservas y club de sellos',
    excerpt:
      'Reservas por barbero con sus horarios reales, avisos al teléfono y un club de sellos que trae de vuelta al cliente. Sin libreta ni audios.',
    date: '2026-12-29',
    category: 'rubros',
    ecosystem: 'barberia',
    cover: '/blog/agenda-para-barberias-reservas-y-sellos.svg',
    ogImage: '/blog/agenda-para-barberias-reservas-y-sellos.png',
    coverAlt: 'Una esfera de reloj dividida en turnos, con seis sellos debajo',
    body: [
      {
        type: 'scene',
        text: '“¿Tienes chance a las cuatro?” El mensaje llega mientras tienes la máquina en la mano. Lo ves a las seis. Para entonces, ese cliente ya se cortó el pelo en otro lado.',
      },
      { type: 'h2', text: 'Reservar sin interrumpir el corte' },
      {
        type: 'p',
        text: 'En la plantilla Barbería, el cliente entra a tu perfil, toca **Reservar una cita**, elige servicio, barbero y fecha, y ve **solo las horas libres**. Las tomadas y las que ya pasaron no aparecen. Las reservas son del plan ULTRA.',
      },
      { type: 'h2', text: 'Cada barbero, su horario' },
      {
        type: 'ul',
        items: [
          'Nombre, especialidad y foto.',
          'Qué días trabaja y entre qué horas.',
          'Cuánto dura cada cita.',
        ],
      },
      {
        type: 'p',
        text: 'Si alguien atiende de martes a sábado y otra persona solo los fines de semana, cada quien muestra sus horas de verdad.',
      },
      {
        type: 'callout',
        title: 'Nada de citas dobles',
        text: 'Dos clientes no pueden quedarse con la misma hora del mismo barbero, ni aunque envíen el formulario en el mismo instante: el segundo recibe el aviso de que esa franja ya se tomó.',
      },
      { type: 'h2', text: 'La agenda del día, en el bolsillo' },
      {
        type: 'p',
        text: 'Cuando alguien reserva, te llega un aviso al teléfono. A las 18:00 recibes el resumen de mañana y a las 07:00 el de hoy. Para recordárselo al cliente, un botón abre WhatsApp con el mensaje ya escrito: solo lo envías. Los avisos se activan una vez por dispositivo, y en iPhone primero hay que instalar la app en la pantalla de inicio.',
      },
      { type: 'h2', text: 'El sexto corte, gratis' },
      {
        type: 'p',
        text: 'El **Club Barber**, desde el plan PRO, le da a cada cliente un código que empieza con B. Con cada visita sumas un sello, y tú decides qué gana al completarlos.',
      },
      {
        type: 'quote',
        text: '“El sexto corte gratis” trae más gente de vuelta que “premios para clientes frecuentes”.',
      },
      { type: 'h2', text: 'Además del corte, la cera' },
      {
        type: 'p',
        text: 'Servicios y productos van en secciones separadas, para que nadie confunda un degradado con una pomada. Y puedes activar hasta cuatro formas de cobro: link de pago, PayPhone, transferencia o WhatsApp.',
      },
      { type: 'h2', text: 'Preguntas de barberías' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Las reservas vienen en el plan PRO?',
            a: 'No: en Barbería son de ULTRA. PRO trae el club con sellos, el catálogo, la galería y las reseñas. Mira la [comparación de planes](/#planes).',
          },
          {
            q: '¿Sirve para peluquerías, estética o tatuajes?',
            a: 'Sí. La plantilla está pensada para barberías, peluquerías, salones de estética y estudios de tatuaje.',
          },
          {
            q: '¿Entonces ya no uso WhatsApp?',
            a: 'Lo sigues usando para conversar. Lo que deja de ser es tu libreta de citas.',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── 5 · inmobiliaria
  {
    slug: 'tarjetas-nfc-para-inmobiliarias',
    title: '“Ese cliente era mío”: cómo una tarjeta lo deja claro',
    seoTitle: 'Tarjetas NFC para inmobiliarias: un enlace por agente',
    excerpt:
      'Un perfil para la agencia y un enlace para cada agente: quien toca su tarjeta queda a su nombre y puede seguir su proceso con un código.',
    date: '2026-12-29',
    category: 'rubros',
    ecosystem: 'inmobiliaria',
    cover: '/blog/tarjetas-nfc-para-inmobiliarias.svg',
    ogImage: '/blog/tarjetas-nfc-para-inmobiliarias.png',
    coverAlt: 'Edificios en línea conectados a tres puntos, uno por agente',
    body: [
      {
        type: 'scene',
        text: 'Domingo de puertas abiertas. Tres agentes, veinte visitas y, el lunes, la discusión de siempre: “ese cliente era mío”.',
      },
      { type: 'h2', text: 'Un perfil de agencia, tantas tarjetas como agentes' },
      {
        type: 'p',
        text: 'En la plantilla Inmobiliaria cada agente tiene **su propio enlace** al perfil de la agencia (plan ULTRA). Ese enlace es el que se graba en su tarjeta NFC.',
      },
      {
        type: 'ol',
        items: [
          'La persona interesada acerca el teléfono a la tarjeta del agente.',
          'Los botones de contacto del perfil pasan a ser los de ese agente.',
          'Cada cotización, visita o reserva que haga desde ahí queda a su nombre, sin que nadie anote nada.',
        ],
      },
      {
        type: 'callout',
        title: 'Cuando un agente se va',
        text: 'Si lo desactivas, su tarjeta sigue abriendo la agencia y los contactos vuelven a la cuenta general. No se pierde ni un interesado.',
      },
      { type: 'h2', text: 'Un portafolio que se recorre con el dedo' },
      {
        type: 'p',
        text: 'Cada propiedad lleva precio, ubicación, metros cuadrados, habitaciones, baños, parqueaderos y varias fotos. Se marca como **pre-venta, disponible, reservada o vendida**, y el visitante busca por zona y filtra por estado.',
      },
      { type: 'h2', text: 'Calificar antes de manejar hasta allá' },
      {
        type: 'p',
        text: 'Al pedir una cotización, la persona dice cómo piensa pagar (contado, crédito bancario, hipotecario BIESS o fondos propios) y en qué rango está su presupuesto. El perfil le sugiere las propiedades disponibles dentro de ese rango.',
      },
      { type: 'h2', text: '“¿Y cómo va lo mío?”' },
      {
        type: 'p',
        text: 'Cada proceso genera un código de rastreo. Con él, tu cliente ve en qué va (recibido, contactado, en proceso o cerrado) y lee el mensaje que le dejes. Menos llamadas de seguimiento, más confianza.',
      },
      {
        type: 'p',
        text: 'Y cuando toca hacer cuentas, los procesos se exportan a CSV y las visitas de un periodo se descargan en Excel.',
      },
      { type: 'h2', text: 'Preguntas de agencias y corredores' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Me sirve si trabajo solo como corredor?',
            a: 'Sí. La plantilla es para agencias, corredores y proyectos inmobiliarios: si trabajas solo, el perfil de la agencia es el tuyo.',
          },
          {
            q: '¿Los enlaces por agente vienen en todos los planes?',
            a: 'No, son del plan ULTRA. Puedes ver qué incluye cada uno en [planes](/#planes).',
          },
          {
            q: '¿Cómo funciona la tarjeta en el teléfono del comprador?',
            a: 'La acerca y se abre el perfil en su navegador, sin instalar nada. Los detalles están en [cómo funciona una tarjeta NFC](/blog/tarjeta-nfc-como-funciona).',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── 6 · link en bio / cobros
  {
    slug: 'link-en-bio-para-vender',
    title: 'Un solo enlace, y que además cobre',
    seoTitle: 'Link en bio para vender y cobrar en Ecuador',
    excerpt:
      'Un enlace para Instagram, TikTok y WhatsApp que muestra lo que vendes y cobra con link de pago, PayPhone, transferencia o WhatsApp.',
    date: '2026-12-29',
    category: 'ventas',
    cover: '/blog/link-en-bio-para-vender.svg',
    ogImage: '/blog/link-en-bio-para-vender.png',
    coverAlt: 'Un enlace que se ramifica en cuatro caminos',
    body: [
      {
        type: 'scene',
        text: 'Subes el video. Explota. Alguien entra a tu biografía, toca el enlace y encuentra cuatro botones grises: WhatsApp, Facebook, “catálogo.pdf”, ubicación. Se va.',
      },
      { type: 'h2', text: 'Tu enlace es tu local abierto de noche' },
      {
        type: 'p',
        text: 'Mientras duermes, esa dirección es lo único que atiende. Si solo manda a la gente a otros lados, en cada salto se queda alguien.',
      },
      { type: 'h2', text: 'Qué puede hacer un solo enlace' },
      {
        type: 'ul',
        items: [
          'Enlaces ilimitados, redes sociales y horarios, en todos los planes.',
          'Catálogo con fotos y precios, desde PRO.',
          'Reseñas que tú apruebas antes de que se publiquen, desde PRO.',
          'Pedidos, citas o reservas, según tu rubro y tu plan.',
        ],
      },
      { type: 'h2', text: 'Cuatro formas de cobrar' },
      {
        type: 'table',
        head: ['Forma de pago', 'Cómo funciona', 'Te conviene si'],
        rows: [
          ['Link de pago', 'El cliente llega con el monto ya cargado', 'Ya usas un link de PayPhone, Datafast u otro'],
          ['PayPhone', 'Cobro integrado con las credenciales que te da PayPhone', 'Quieres cobrar sin salir del perfil'],
          ['Transferencia', 'Ve tus datos, copia el número y te manda el comprobante', 'Tus clientes prefieren el banco'],
          ['WhatsApp', 'Se abre el chat con el detalle y el monto escritos', 'Coordinas la entrega antes de cobrar'],
        ],
      },
      {
        type: 'callout',
        title: 'Dónde aplica',
        text: 'Las formas de pago se activan en las plantillas con catálogo. Tú decides cuáles mostrar; si no activas ninguna, se ofrece tu WhatsApp. Antes de usar una pasarela, revisa las comisiones de su proveedor.',
      },
      { type: 'h2', text: 'Dónde pegar tu enlace' },
      {
        type: 'ol',
        items: [
          'En la biografía de Instagram.',
          'En TikTok, si tu cuenta ya permite enlaces.',
          'En el perfil de tu WhatsApp Business y en tus estados.',
          'En la firma del correo, los empaques y, por supuesto, en tu [tarjeta NFC](/blog/tarjeta-nfc-como-funciona).',
        ],
      },
      { type: 'h2', text: 'Mira qué botón sí se toca' },
      {
        type: 'p',
        text: 'En Analíticas ves cuántos clics recibió cada enlace, de mayor a menor. Lo que nadie toca, sale; lo que todos tocan, sube.',
      },
      { type: 'h2', text: 'Preguntas frecuentes' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Puedo usar mi propio dominio?',
            a: 'No. La dirección de tu perfil es connexoapp.com/tu-negocio.',
          },
          {
            q: '¿Cuántos enlaces puedo poner?',
            a: 'Los que quieras: no hay límite en ningún plan.',
          },
          {
            q: '¿Me sirve si no vendo en línea?',
            a: 'Sí. Puede ser tu carta de presentación con contacto, ubicación y horarios.',
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────── veterinarias
  {
    slug: 'historia-medica-veterinaria',
    title: 'Se llama Canela y le toca vacuna el jueves',
    seoTitle: 'Historia clínica veterinaria y agenda para tu clínica',
    excerpt:
      'Ficha médica por mascota que el dueño consulta desde tu perfil, citas en línea, farmacia con stock y la próxima visita siempre a la vista.',
    date: '2026-12-29',
    category: 'rubros',
    ecosystem: 'petcare',
    cover: '/blog/historia-medica-veterinaria.svg',
    ogImage: '/blog/historia-medica-veterinaria.png',
    coverAlt: 'Una huella junto a una línea de tiempo de atenciones',
    body: [
      {
        type: 'scene',
        text: 'Suena el teléfono: “¿Cuándo fue la última desparasitación de Canela?”. Alguien busca en un cuaderno, luego en otro, luego pregunta a quien atendió ese día. Canela, mientras tanto, mueve la cola sin preocuparse.',
      },
      { type: 'h2', text: 'Una historia por cada mascota' },
      {
        type: 'p',
        text: 'En la plantilla Petcare cada propietario tiene su ficha y, dentro, la **historia médica** de sus mascotas (desde el plan PRO). Cada registro lleva fecha y tipo: consulta, vacuna, desparasitación, cirugía, control, dental, urgencia u otro. Además del diagnóstico, el tratamiento, los medicamentos, tus notas y la fecha de la próxima visita.',
      },
      { type: 'h2', text: 'El dueño también la ve' },
      {
        type: 'p',
        text: 'Desde tu perfil público, el propietario consulta su carnet con su código y despliega el historial. Menos llamadas de “¿me repite qué le recetó?” y más confianza.',
      },
      { type: 'h2', text: 'La próxima visita es tu mejor recordatorio' },
      {
        type: 'p',
        text: 'Esa fecha sirve para llamar antes de que se pase la vacuna o la desparasitación. El aviso al cliente lo das tú; lo bueno es que ya no depende de la memoria de nadie.',
      },
      { type: 'h2', text: 'Citas que llegan con el nombre de la mascota' },
      {
        type: 'ol',
        items: [
          'La persona pide la cita desde tu perfil y elige fecha y hora.',
          'Si ya es cliente, escribe su código y se llenan sus datos y el nombre de la mascota.',
          'Completa el motivo de la consulta y recibe un código de cita.',
          'En tu agenda cada cita muestra a quién pertenece y de qué mascota se trata.',
        ],
      },
      {
        type: 'p',
        text: 'La agenda es del plan ULTRA. Recibes el resumen a las 18:00 del día anterior y a las 07:00 del mismo día, y para recordarle a tu cliente basta un botón que abre WhatsApp con el mensaje escrito.',
      },
      { type: 'h2', text: 'La farmacia que se descuenta sola' },
      {
        type: 'p',
        text: 'Vacunas, antiparasitarios, jeringas: el inventario lleva el stock y, cuando vendes un servicio que los usa, se descuenta solo. Si algo falta, el servicio aparece como agotado.',
      },
      { type: 'h2', text: 'Qué trae cada plan' },
      {
        type: 'table',
        head: ['Para tu veterinaria', 'PRO', 'ULTRA'],
        rows: [
          ['Productos y servicios', 'Hasta 25', 'Sin límite'],
          ['Club e historia médica', 'Sí', 'Sí'],
          ['Agenda de citas', 'No', 'Sí'],
          ['Atenciones en vivo', 'No', 'Sí'],
          ['Inventario de farmacia', 'No', 'Sí'],
        ],
      },
      { type: 'h2', text: 'Preguntas de veterinarias' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Sirve para una peluquería canina o un pet shop?',
            a: 'Sí. La plantilla es para clínicas, pet shops, peluquerías caninas y servicios de cuidado animal.',
          },
          {
            q: '¿Mis clientes tienen que instalar algo?',
            a: 'No. Todo se consulta en el navegador, con el enlace de tu perfil.',
          },
          {
            q: '¿Puedo cargar mi lista de productos desde Excel?',
            a: 'Sí, en ULTRA, con una vista previa antes de aplicar los cambios.',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── consultorios
  {
    slug: 'agenda-para-consultorios-medicos',
    title: 'La segunda cita casi no se escribe',
    seoTitle: 'Agenda de citas e historia clínica para consultorios',
    excerpt:
      'Citas en línea, historia clínica ordenada, botón de emergencia y datos que se autocompletan. La plantilla Salud, sin tecnicismos.',
    date: '2026-12-29',
    category: 'rubros',
    ecosystem: 'medico',
    cover: '/blog/agenda-para-consultorios-medicos.svg',
    ogImage: '/blog/agenda-para-consultorios-medicos.png',
    coverAlt: 'Una línea de pulso que se convierte en una red de puntos',
    body: [
      {
        type: 'scene',
        text: 'Lunes temprano, sala de espera. Alguien deletrea su apellido por tercera vez en el mes. En recepción sonríen, copian y piensan que esto ya lo habían escrito.',
      },
      { type: 'h2', text: 'Escribir una vez, no cada vez' },
      {
        type: 'p',
        text: 'En la plantilla Salud, quien ya es paciente ingresa su código al inicio del formulario y se rellenan su nombre, teléfono y correo. Le queda completar lo que falta del paciente y elegir fecha y hora. La agenda es del plan ULTRA.',
      },
      { type: 'h2', text: 'Lo que ve el paciente en tu perfil' },
      {
        type: 'ul',
        items: [
          'Un botón de **Emergencia 24/7** que llama a tu línea de guardia.',
          'Tus servicios: consulta, chequeo, exámenes, especialidad y procedimientos.',
          'El botón para agendar su cita.',
          'Su carnet de paciente y su expediente de salud.',
        ],
      },
      { type: 'h2', text: 'Una historia clínica que se lee de corrido' },
      {
        type: 'p',
        text: 'Desde PRO, cada paciente tiene su registro cronológico: consulta, control, exámenes, imagenología, procedimiento, receta, terapia o urgencia, con diagnóstico, tratamiento, medicación, próxima visita y tus notas.',
      },
      {
        type: 'callout',
        title: 'El PDF se abre solo si tú lo permites',
        text: 'La descarga de la historia clínica por parte del paciente viene desactivada. La habilitas cuando quieras y puedes volver a apagarla.',
      },
      { type: 'h2', text: 'Una agenda que te avisa' },
      {
        type: 'p',
        text: 'Llega un aviso al teléfono cuando alguien agenda, y un resumen a las 18:00 del día anterior y a las 07:00 del día. El recordatorio al paciente sale con un toque por WhatsApp, y desde la pestaña de citas descargas un reporte en PDF por semana o por mes.',
      },
      { type: 'h2', text: 'Preguntas de consultorios' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Para qué profesionales sirve?',
            a: 'Para consultorios médicos, centros de diagnóstico, odontología, psicología, fisioterapia y servicios de salud en general.',
          },
          {
            q: '¿Qué plan necesito?',
            a: 'La historia clínica y el club de pacientes vienen desde PRO. La agenda de citas es de ULTRA. Mira la [comparación de planes](/#planes).',
          },
          {
            q: '¿El paciente tiene que crear una cuenta?',
            a: 'No. Agenda desde tu perfil, en su navegador y sin contraseñas.',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── artistas
  {
    slug: 'fan-base-para-artistas-y-musicos',
    title: '¿Llegaron por el flyer o por la bio?',
    seoTitle: 'Link en bio para músicos: fan base, gira y EPK',
    excerpt:
      'Lanzamientos, fechas de gira, merch y una base de fans que sabe de qué campaña llegó cada persona. La plantilla Artista.',
    date: '2026-12-29',
    category: 'rubros',
    ecosystem: 'artista',
    cover: '/blog/fan-base-para-artistas-y-musicos.svg',
    ogImage: '/blog/fan-base-para-artistas-y-musicos.png',
    coverAlt: 'Un disco de vinilo al que llegan tres caminos distintos',
    body: [
      {
        type: 'scene',
        text: 'Termina el show. Cincuenta personas te dicen que les encantó. Al día siguiente no tienes un solo correo, ni un número, ni idea de cuántas van a volver. El aplauso se apaga y no queda lista.',
      },
      { type: 'h2', text: 'Un escenario propio' },
      {
        type: 'p',
        text: 'La plantilla Artista es oscura, con tu color de neón, y está pensada para convertir oyentes en seguidores con datos de contacto. Desde PRO trae:',
      },
      {
        type: 'ul',
        items: [
          '**Lanzamientos:** tus temas o álbumes con portada y enlace a Spotify, YouTube, Apple Music o la plataforma que uses.',
          '**Tour:** fechas con ciudad, lugar y enlace de entradas, más un botón para contratarte.',
          '**Merch:** tu tienda de productos.',
          '**Fan Base:** el formulario para sumarse a tu lista.',
        ],
      },
      { type: 'h2', text: 'Saber de dónde vienen' },
      {
        type: 'p',
        text: 'Si compartes tu enlace con un identificador de campaña al final, cada persona que se registre por ahí queda marcada. Usa uno para la biografía de Instagram, otro para una historia con promoción y otro para el flyer del concierto. Después filtras y ves qué funcionó.',
      },
      {
        type: 'callout',
        title: 'Tu lista es tuya',
        text: 'Puedes exportar tus fans a un archivo CSV y usarlos en tu herramienta de correo o de WhatsApp.',
      },
      { type: 'h2', text: 'El dossier que piden los contratantes' },
      {
        type: 'p',
        text: 'En ULTRA sumas la sección de prensa o EPK: rider, fotos en alta, biografía y dossier listos para descargar. También puedes destacar hasta dos videos.',
      },
      { type: 'h2', text: 'Qué trae cada plan' },
      {
        type: 'table',
        head: ['Para tu proyecto', 'PRO', 'ULTRA'],
        rows: [
          ['Lanzamientos, tour y Fan Base', 'Sí', 'Sí'],
          ['Artículos de merch en el perfil', 'Hasta 10', 'Hasta 25'],
          ['Prensa / EPK', 'No', 'Sí'],
          ['Videos destacados', 'No', 'Sí'],
        ],
      },
      { type: 'h2', text: 'Preguntas de artistas' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Me sirve si todavía no tengo gira?',
            a: 'Sí. La sección de tour se muestra aunque no haya fechas, siempre que tengas tu enlace de contratación.',
          },
          {
            q: '¿Es para bandas o solo para solistas?',
            a: 'Para músicos, bandas, productores, DJ y artistas en general.',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── uniformes y sublimados
  {
    slug: 'cotizar-uniformes-por-volumen',
    title: 'Cuarenta camisetas y ni un audio de tres minutos',
    seoTitle: 'Cotizar uniformes y sublimados por volumen en línea',
    excerpt:
      'Precios por volumen que el cliente calcula solo, pedido mayorista con código y una cotización oficial que sigue paso a paso.',
    date: '2026-12-29',
    category: 'rubros',
    ecosystem: 'sublimados',
    cover: '/blog/cotizar-uniformes-por-volumen.svg',
    ogImage: '/blog/cotizar-uniformes-por-volumen.png',
    coverAlt: 'Camisetas apiladas en grupos cada vez más grandes',
    body: [
      {
        type: 'scene',
        text: '“Buenas, ¿a cómo las camisetas?” ¿Cuántas? “Unas cuarenta.” ¿Con logo? Llega un audio de tres minutos. Al final del día el logo sigue sin llegar y tú sigues calculando.',
      },
      { type: 'h2', text: 'El cliente se cotiza solo' },
      {
        type: 'p',
        text: 'En la plantilla Sublimados, cada producto muestra su mejor precio por volumen y, al abrirlo, la tabla de tramos. El cliente mueve la cantidad y ve en vivo el precio por unidad que le corresponde y el total estimado.',
      },
      { type: 'h2', text: 'El pedido al por mayor' },
      {
        type: 'ol',
        items: [
          'Arma el pedido con productos del catálogo, o escribe en texto libre lo que no está.',
          'Elige la técnica: sublimado, bordado, estampado o DTF.',
          'Indica para cuándo lo necesita y las notas: tallas, colores y dónde va el logo.',
          'Recibe un código de rastreo.',
        ],
      },
      { type: 'h2', text: 'Del estimado a la cotización oficial' },
      {
        type: 'p',
        text: 'El total que ve al pedir es referencial. Tú cargas la cotización real y la ve en su rastreador. Desde ahí el pedido avanza (recibido, cotizado, en producción, listo y entregado) y marcas el pago como pendiente, anticipo o pagado.',
      },
      {
        type: 'callout',
        title: 'Primero la muestra',
        text: 'El mismo camino sirve para pedir una muestra: tu cliente valida la calidad antes de comprometer un pedido grande.',
      },
      { type: 'h2', text: 'Empresas, colegios y equipos' },
      {
        type: 'p',
        text: 'El **Club Mayorista**, desde PRO, distingue entre persona, empresa e institución. Y el banner de tu perfil trae un botón para que te pidan un convenio.',
      },
      { type: 'h2', text: 'Preguntas de talleres' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Conviene cargar los tramos de precio?',
            a: 'Sí. Sin tramos, el cliente tiene que preguntar el precio; con tramos, se cotiza solo y llega decidido.',
          },
          {
            q: '¿Puedo exigir un pedido mínimo?',
            a: 'Sí, cada producto puede tener su pedido mínimo.',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── tiendas
  {
    slug: 'catalogo-online-con-pedidos-rastreables',
    title: '“¿Y mi pedido?”: la pregunta que puede desaparecer',
    seoTitle: 'Catálogo online con pedidos rastreables en Ecuador',
    excerpt:
      'Carrito, extras, precios por volumen, envío y un código para que tu cliente siga su pedido sin tener que escribirte.',
    date: '2026-12-29',
    category: 'rubros',
    ecosystem: 'ecommerce',
    cover: '/blog/catalogo-online-con-pedidos-rastreables.svg',
    ogImage: '/blog/catalogo-online-con-pedidos-rastreables.png',
    coverAlt: 'Un paquete sobre una ruta con cuatro paradas',
    body: [
      {
        type: 'scene',
        text: 'Nueve de la noche. “¿Ya salió mi pedido?” Diez minutos después: “¿Segurito que salió?”. No es mala onda: nadie le dio nada para mirar.',
      },
      { type: 'h2', text: 'Una vitrina con carrito' },
      {
        type: 'p',
        text: 'En la plantilla E-commerce el catálogo se ve en dos columnas, con buscador, categorías y un carrito flotante con el total. El catálogo llega desde PRO (hasta 25 artículos) y no tiene tope en ULTRA.',
      },
      {
        type: 'ul',
        items: [
          '**Extras:** tallas, sabores, colores o agregados, obligatorios u opcionales, que suman al precio.',
          '**Precios por volumen:** un valor desde 10 unidades y otro desde 50, por ejemplo.',
          '**Pedido mínimo** y **costo de envío**, que se suma cuando es a domicilio.',
        ],
      },
      { type: 'h2', text: 'El pedido, paso a paso' },
      {
        type: 'ol',
        items: [
          'El cliente arma su carrito y elige retiro en local o entrega a domicilio.',
          'Si es miembro, su código llena sus datos y aplica su descuento.',
          'Confirma y recibe el número de pedido.',
          'Paga o te envía el comprobante.',
          'Tú lo mueves: pendiente, empacado, enviado y entregado.',
        ],
      },
      {
        type: 'p',
        text: 'El panel de pedidos es del plan ULTRA. Tu cliente mira todo desde **Rastrear pedido**, sin escribirte.',
      },
      { type: 'h2', text: '¿Vendes y además atiendes con cita?' },
      {
        type: 'p',
        text: 'Para showrooms o asesorías, desde PRO tienes agenda con vendedores y un formulario que armas tú, con lo que necesitas saber antes de la visita.',
      },
      { type: 'h2', text: 'Preguntas de tiendas' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Puedo usar mi propio dominio?',
            a: 'No. Tu tienda vive en connexoapp.com/tu-negocio.',
          },
          {
            q: '¿Cómo cobro?',
            a: 'Con link de pago, PayPhone, transferencia o WhatsApp. Lo explicamos en [un solo enlace que además cobra](/blog/link-en-bio-para-vender).',
          },
          {
            q: '¿Puedo subir muchos productos de una vez?',
            a: 'En ULTRA, desde Excel o CSV, con vista previa antes de aplicar.',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── club de clientes
  {
    slug: 'club-de-clientes-codigo-de-miembro',
    title: 'El código que hace volver',
    seoTitle: 'Club de clientes y fidelización para tu negocio',
    excerpt:
      'Cada cliente recibe un código: con él se autocompletan sus datos, se aplica su descuento y ve sus beneficios.',
    date: '2026-12-29',
    category: 'ventas',
    cover: '/blog/club-de-clientes-codigo-de-miembro.svg',
    ogImage: '/blog/club-de-clientes-codigo-de-miembro.png',
    coverAlt: 'Una tarjeta de socio rodeada por un recorrido que regresa',
    body: [
      {
        type: 'scene',
        text: '“¿Me hace el mismo descuento de la otra vez?” No te acuerdas de la otra vez. Tu cliente tampoco está muy seguro. Ambos sonríen e improvisan.',
      },
      { type: 'h2', text: 'Cómo entra alguien al club' },
      {
        type: 'ul',
        items: [
          'Se une desde tu perfil y recibe su código en pantalla.',
          'Compra, reserva o agenda, y queda registrado.',
          'Lo agregas tú: por ejemplo, quienes ya tenías en una libreta.',
        ],
      },
      {
        type: 'p',
        text: 'Si alguien se vuelve a registrar con el mismo correo o teléfono, no se duplica: conserva su código.',
      },
      { type: 'h2', text: 'Lo que puedes hacer con cada cliente' },
      {
        type: 'ul',
        items: [
          'Marcarlo como VIP.',
          'Darle un descuento que se aplica solo cuando usa su código.',
          'Escribirle beneficios que verá en su carnet.',
          'Dejar notas que solo ves tú.',
          'Escribirle por WhatsApp con un toque.',
        ],
      },
      { type: 'h2', text: 'El carnet' },
      {
        type: 'p',
        text: 'En tu perfil, cada cliente consulta su membresía con su código, su correo o su teléfono, y ve su nombre, su descuento, sus beneficios y su historial.',
      },
      { type: 'h2', text: 'Cada rubro, su código' },
      {
        type: 'p',
        text: 'El código cambia según el negocio: empieza con **B** en barberías, con **E** en tiendas, con **R** en el Club de Inversionistas inmobiliario, con **S** en el club mayorista y con **F** en la base de fans. En restaurantes, veterinarias y consultorios hay código de miembro, y puedes ponerle tu nombre al club.',
      },
      {
        type: 'callout',
        title: 'La barbería suma sellos',
        text: 'Un sello por visita y la recompensa que tú definas. Escríbela en concreto: así lo cuenta [el artículo de barberías](/blog/agenda-para-barberias-reservas-y-sellos).',
      },
      { type: 'h2', text: '¿Cobras en cuotas?' },
      {
        type: 'p',
        text: 'Si vendes membresías o tratamientos a plazos, cada ficha lleva sus planes de pago con el saldo calculado, y un recordatorio por WhatsApp junta todo lo pendiente en un solo mensaje.',
      },
      { type: 'h2', text: 'Preguntas frecuentes' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Qué plan necesito para el club?',
            a: 'El club y la base de clientes vienen desde PRO. Mira la [comparación de planes](/#planes).',
          },
          {
            q: '¿El cliente necesita una app?',
            a: 'No. Se une y consulta su carnet desde el navegador.',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── analíticas
  {
    slug: 'como-leer-las-analiticas-de-tu-perfil',
    title: 'Cien visitas y tres toques: qué te está diciendo tu perfil',
    seoTitle: 'Cómo medir visitas y clics de tu link en bio',
    excerpt:
      'Visitas, clics, conversión y mapa de calor: qué significa cada número y qué cambiar cuando no se mueve.',
    date: '2026-12-29',
    category: 'producto',
    cover: '/blog/como-leer-las-analiticas-de-tu-perfil.svg',
    ogImage: '/blog/como-leer-las-analiticas-de-tu-perfil.png',
    coverAlt: 'Un mapa de calor de la semana con sus franjas más activas',
    body: [
      {
        type: 'scene',
        text: 'Miras el número: ciento doce visitas. Te sientes bien. Miras el de al lado: tres clics. Esa diferencia es la conversación que tu perfil está intentando tener contigo.',
      },
      { type: 'h2', text: 'Tres números que importan' },
      {
        type: 'table',
        head: ['Número', 'Qué cuenta'],
        rows: [
          ['Visitas', 'Cuántas veces se abrió tu perfil'],
          ['Clics', 'Cuántas veces tocaron un enlace'],
          ['Conversión', 'Qué porcentaje de las visitas terminó tocando algo'],
        ],
      },
      {
        type: 'p',
        text: 'Dos reglas para leerlos sin engañarte: un mismo visitante cuenta una vez cada media hora, y tus propias visitas no se suman.',
      },
      { type: 'h2', text: 'Muchas visitas y pocos toques' },
      {
        type: 'ul',
        items: [
          'Lo primero que se ve no es lo que la gente busca: sube lo que quieres que hagan.',
          'La biografía dice adjetivos en lugar de qué haces y dónde.',
          'Hay demasiadas opciones: quita las que nadie toca.',
        ],
      },
      { type: 'h2', text: 'Enlace por enlace' },
      {
        type: 'p',
        text: 'Cada enlace muestra cuántos clics recibió, de mayor a menor. Lo que está al fondo se revisa o se va.',
      },
      { type: 'h2', text: 'El mapa de calor' },
      {
        type: 'p',
        text: 'En ULTRA ves los siete días de la semana divididos en franjas de dos horas, con tu hora local. Debajo aparecen el día más activo, la franja pico y el mejor momento para publicar. Manda tu promoción justo antes de la hora en que la gente ya llega.',
      },
      {
        type: 'callout',
        title: 'Sin datos inventados',
        text: 'Si todavía no hay actividad suficiente, la pestaña lo dice en lugar de rellenar números.',
      },
      { type: 'h2', text: 'Preguntas frecuentes' },
      {
        type: 'faq',
        items: [
          {
            q: '¿Las analíticas cuestan aparte?',
            a: 'No. Visitas, clics y conversión están en todos los planes; el mapa de calor es de ULTRA.',
          },
          {
            q: '¿Puedo ver mis ventas?',
            a: 'Las plantillas Gastronomía, Petcare y Salud suman un panel de ventas por días, semanas, meses y años, con reporte en PDF.',
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────── causa
  {
    slug: 'diez-por-ciento-fundacion-arupo',
    title: 'Diez de cada cien no son nuestros',
    seoTitle: 'Connexo y la Fundación Arupo: el 10% de cada plan',
    excerpt:
      'De cada plan vendido, el 10% es de la Fundación Arupo: inclusión, derechos humanos e innovación social en Ecuador.',
    date: '2026-12-29',
    category: 'causa',
    cover: '/blog/diez-por-ciento-fundacion-arupo.svg',
    ogImage: '/blog/diez-por-ciento-fundacion-arupo.png',
    coverAlt: 'Diez piezas en círculo, una de ellas se desprende e ilumina',
    body: [
      {
        type: 'scene',
        text: 'Cuando alguien paga un plan Connexo, una parte de ese pago ya tiene destino antes de llegar a nosotros.',
      },
      { type: 'h2', text: 'El compromiso' },
      {
        type: 'p',
        text: '**El 10% de cada plan vendido es de la Fundación Arupo**, que trabaja en inclusión, derechos humanos e innovación social en Ecuador. No es un redondeo que te pedimos en la caja ni una campaña de temporada: está dentro del precio, en cada plan.',
      },
      {
        type: 'quote',
        text: 'No es un porcentaje de las ganancias ni de lo que sobre: es del plan.',
      },
      { type: 'h2', text: 'La inclusión también se nota en lo pequeño' },
      {
        type: 'p',
        text: 'Esta página tiene un panel de accesibilidad: tamaño de letra, interlineado, fuente para dislexia, alto contraste, escala de grises, guía de lectura, cursor grande y lector de voz, entre otros. Ábrelo con la figura que está arriba, junto al ojo.',
      },
      { type: 'h2', text: 'Cuando una organización abre la puerta' },
      {
        type: 'p',
        text: 'Connexo también firma convenios con organizaciones sociales para activar perfiles a las personas emprendedoras que acompañan. Entran a la [RED CONNEXO](/red) como cualquier otro negocio.',
      },
      { type: 'h2', text: '¿Quieres sumarte?' },
      {
        type: 'p',
        text: 'Si tienes un negocio, tu plan ya aporta. Si tienes tiempo, mira el [voluntariado](/trabaja). Y si representas a una organización, escríbenos.',
      },
      { type: 'h2', text: 'Preguntas frecuentes' },
      {
        type: 'faq',
        items: [
          {
            q: '¿El 10% se suma al precio?',
            a: 'No. Está dentro del precio del plan: el que ves es el que pagas.',
          },
          {
            q: '¿Dónde conozco a la fundación?',
            a: `En su sitio: [fundacionarupo.org](${site.arupo}).`,
          },
        ],
      },
    ],
  },
]
