/* =====================================================================
   CONFIGURACIÓN DEL SITIO
   Acá se cambia el nombre, el eslogan, el contacto, los precios y los clips.
   Editá solo lo que está entre comillas y guardá el archivo.
   Guía paso a paso: README.md
   ===================================================================== */
window.SITE_CONFIG = {
  // ---- Marca --------------------------------------------------------
  marca: "KYOSHI Producciones",
  eslogan: "Tus personajes, en movimiento.",
  ubicacion: "Buenos Aires, Argentina",

  // ---- Contacto (lo que quede vacío o como ejemplo no se muestra)
  contacto: {
    whatsapp: "5491127223607",           // solo números, con código de país
    whatsappVisible: "+54 9 11 2722-3607", // cómo se muestra el número
    mensajeWhatsapp: "Hola KYOSHI Producciones, quiero pedir un presupuesto", // texto ya escrito al abrir WhatsApp
    email: "slobodianiuk.e.d@gmail.com",
    instagram: "",                       // vacío = no se muestra. Para sumarla: "@tucuenta"
    tiktok: "",                          // vacío = no se muestra. Para sumarla: "@tucuenta"
    youtube: "",                         // vacío = no se muestra. Para sumarla: "@tucuenta"
    // Opcional: pegá tu dirección de Formspree para recibir el formulario sin abrir el correo.
    // formspree: "https://formspree.io/f/TU_CODIGO",
    formspree: ""
  },

  // ---- Video principal de la portada (opcional) ----------------------
  reel: "",                              // opcional: video dentro del recuadro de la portada. ej. "assets/videos/reel.mp4"
  heroFondo: true,                       // video de fondo de la portada (assets/videos/06-hero-reel.*)

  // ---- Precios -------------------------------------------------------
  notaPrecios: "Precios en pesos sujetos a actualización mensual. Referencia: dólar blue $1.705 al 22/12/2026.",

  // Cada paquete puede tener una o dos líneas de precio.
  precios: {
    basico:    [{ ars: "$190.000", usd: "~USD 110", detalle: "por video" }],
    estandar:  [{ ars: "$450.000", usd: "~USD 265", detalle: "45 segundos" },
                { ars: "$550.000", usd: "~USD 320", detalle: "60 segundos" }],
    premium:   [{ ars: "$950.000",   usd: "~USD 560", detalle: "de 1 a 2 minutos" },
                { ars: "$1.350.000", usd: "~USD 790", detalle: "hasta 3 minutos" }],
    mensual:   [{ ars: "$600.000", usd: "~USD 350", detalle: "por mes" }],
    personaje: [{ ars: "$220.000", usd: "USD 130",  detalle: "por personaje" }],
    tucorto:   [{ ars: "$750.000", usd: "~USD 440", detalle: "por corto" }],
    spot:      [{ ars: "$480.000", usd: "~USD 280", detalle: "por spot" }],
    campana:   [{ ars: "$850.000", usd: "~USD 500", detalle: "por campaña" }]
  },

  adicionales: {
    revision:   { ars: "$35.000", usd: "~USD 21" },
    personaje:  { ars: "$90.000", usd: "~USD 53" },
    voz:        { ars: "$20.000", usd: "~USD 12" },
    subtitulos: { ars: "$20.000", usd: "~USD 12" },
    formato:    { ars: "$30.000", usd: "~USD 18" },
    loop:       { ars: "$45.000", usd: "~USD 26" },
    urgente:    { ars: "+30%",    usd: "+30%" }
  },

  // ---- Clips de muestra ----------------------------------------------
  // Para sumar un clip real: copiá el archivo a assets/videos/ y completá "mp4" (y/o "webm").
  // Sin "mp4" ni "webm", la tarjeta muestra el poster con la etiqueta "Muy pronto".
  // categoria: cortos | personajes | publicidad | redes   (define el filtro)
  // etiqueta:  texto chico debajo del título
  // formato:   horizontal | vertical
  clips: [
    { titulo: "Historias cortas que emocionan.",                        etiqueta: "Cortometrajes",    categoria: "cortos",     formato: "horizontal", mp4: "assets/videos/04-cortometraje.mp4",    webm: "assets/videos/04-cortometraje.webm",    poster: "assets/videos/04-cortometraje.jpg" },
    { titulo: "Personaje en 3D para tu juego o app.",                   etiqueta: "Devs y creadores", categoria: "personajes", formato: "horizontal", mp4: "assets/videos/02-personaje-juego.mp4", webm: "assets/videos/02-personaje-juego.webm", poster: "assets/videos/02-personaje-juego.jpg" },
    { titulo: "Una mascota que le da la bienvenida a tus clientes.",    etiqueta: "Comercios",        categoria: "personajes", formato: "vertical",   mp4: "assets/videos/01-mascota-comercio.mp4", webm: "assets/videos/01-mascota-comercio.webm", poster: "assets/videos/01-mascota-comercio.jpg" },
    { titulo: "Personajes que dan vida a tus redes.",                   etiqueta: "Redes",            categoria: "redes",      formato: "vertical",   mp4: "assets/videos/05-contenido-redes.mp4",  webm: "assets/videos/05-contenido-redes.webm",  poster: "assets/videos/05-contenido-redes.jpg" },
    { titulo: "Tu producto como protagonista.",                        etiqueta: "Publicidad",       categoria: "publicidad", formato: "horizontal", mp4: "assets/videos/03-spot-publicitario.mp4", webm: "assets/videos/03-spot-publicitario.webm", poster: "assets/videos/03-spot-publicitario.jpg" }
  ]
};
