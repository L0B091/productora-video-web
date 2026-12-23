/* =====================================================================
   CONFIGURACIÓN DEL SITIO
   Acá se cambia el nombre, el eslogan, el contacto, los precios y los clips.
   Editá solo lo que está entre comillas y guardá el archivo.
   Guía paso a paso: README.md
   ===================================================================== */
window.SITE_CONFIG = {
  // ---- Marca --------------------------------------------------------
  marca: "Productora De Video",          // TODO: nombre definitivo
  eslogan: "Tus personajes, en movimiento.",
  ubicacion: "Buenos Aires, Argentina",

  // ---- Contacto (TODO: completar; lo que quede como está no se activa)
  contacto: {
    whatsapp: "WHATSAPP_NUMERO",         // TODO: solo números, ej. 54911XXXXXXXX
    email: "email@tudominio.com",        // TODO
    instagram: "@usuario",               // TODO
    tiktok: "@usuario",                  // TODO
    youtube: "@usuario",                 // TODO
    // Opcional: pegá tu dirección de Formspree para recibir el formulario sin abrir el correo.
    // formspree: "https://formspree.io/f/TU_CODIGO",
    formspree: ""
  },

  // ---- Video principal de la portada (opcional) ----------------------
  reel: "",                              // ej. "assets/videos/reel.mp4"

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
  // categoria: cortos | personajes | publicidad | redes
  // formato:   horizontal | vertical
  clips: [
    { titulo: "Cortometraje",            categoria: "cortos",     formato: "horizontal", mp4: "", webm: "", poster: "assets/img/posters/corto.svg" },
    { titulo: "Mascota de marca",        categoria: "personajes", formato: "vertical",   mp4: "", webm: "", poster: "assets/img/posters/mascota.svg" },
    { titulo: "Spot publicitario",       categoria: "publicidad", formato: "horizontal", mp4: "", webm: "", poster: "assets/img/posters/spot.svg" },
    { titulo: "Promo para redes",        categoria: "redes",      formato: "vertical",   mp4: "", webm: "", poster: "assets/img/posters/promo.svg" },
    { titulo: "Loops para juegos",       categoria: "personajes", formato: "horizontal", mp4: "", webm: "", poster: "assets/img/posters/loops.svg" },
    { titulo: "Anuncio con variantes",   categoria: "publicidad", formato: "vertical",   mp4: "", webm: "", poster: "assets/img/posters/anuncio.svg" },
    { titulo: "Trailer / cinemática",    categoria: "cortos",     formato: "horizontal", mp4: "", webm: "", poster: "assets/img/posters/trailer.svg" },
    { titulo: "Serie mensual",           categoria: "redes",      formato: "vertical",   mp4: "", webm: "", poster: "assets/img/posters/serie.svg" }
  ]
};
