import type { BlogPost } from './blog'
import { site } from '../config/site'

// ─────────────────────────────────────────────────────────────
//  BORRADORES DEL BLOG  ·  pendientes de aprobación del cliente.
//
//  Solo existen en desarrollo (`npm run dev`): en producción no se importan, así
//  que su texto no llega al sitio ni al bundle. Para publicar uno aprobado, se
//  MUEVE su objeto a `blog-posts.ts` y se le pone la fecha real.
//
//  Cada afirmación sobre el producto está contrastada con el manual (§0).
//  Es una función y no una constante para que el empaquetador pueda borrarla
//  entera en producción.
// ─────────────────────────────────────────────────────────────

export function draftPosts(): BlogPost[] {
  return [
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
}
