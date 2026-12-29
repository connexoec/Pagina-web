import { plans } from './pricing'
import type { BlogPost } from './blog'

// ─────────────────────────────────────────────────────────────
//  BORRADORES DEL BLOG  ·  pendientes de aprobación del cliente.
//
//  Solo existen en desarrollo (`npm run dev`): en producción no se importan, así
//  que su texto no llega al sitio ni al bundle. Para publicar uno aprobado, se
//  MUEVE su objeto a `published` en `blog.ts` y se le pone la fecha real.
//
//  Cada afirmación sobre el producto está contrastada con el manual (§0).
//  Es una función y no una constante para que el empaquetador pueda borrarla
//  entera en producción.
// ─────────────────────────────────────────────────────────────

export function draftPosts(): BlogPost[] {
  const pro = plans.find((p) => p.id === 'pro')!
  const ultra = plans.find((p) => p.id === 'ultra')!

  return [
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
  ]
}
