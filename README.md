# KYOSHI Producciones — sitio web

Sitio estático (HTML, CSS y JavaScript). No necesita instalar nada ni compilar: los archivos que ves son los que se publican.

## Marca y contacto

| Dato | Valor | Dónde |
| --- | --- | --- |
| Nombre | KYOSHI Producciones | `assets/js/config.js` (`marca`) e `index.html` (título, etiquetas `og:`, datos para Google, encabezado y pie) |
| Eslogan | Tus personajes, en movimiento. | `assets/js/config.js` |
| WhatsApp | +54 9 11 2722-3607 → https://wa.me/5491127223607 | `assets/js/config.js` (`whatsapp`, `whatsappVisible`, `mensajeWhatsapp`) e `index.html` (enlaces sin JavaScript) |
| Email | slobodianiuk.e.d@gmail.com | `assets/js/config.js` (`email`) e `index.html` (sección contacto y `action` del formulario) |
| Instagram, TikTok, YouTube | Todavía no hay: están ocultas | `assets/js/config.js` |

## Qué falta completar

| Dato | Dónde |
| --- | --- |
| Dominio (`TUDOMINIO.com`) | `index.html`, `robots.txt`, `sitemap.xml` |

Si un contacto queda vacío o como ejemplo (`WHATSAPP_NUMERO`, etc.), el sitio avisa "todavía no está configurado" en vez de abrir un enlace roto.

### Redes sociales

Instagram, TikTok y YouTube están preparadas pero ocultas, porque todavía no hay cuentas. Para mostrar una, abrí `assets/js/config.js` y escribí la cuenta entre las comillas, por ejemplo `instagram: "@kyoshiproducciones"`. Si la dejás vacía (`""`), no aparece.

## Cambiar nombre, contacto y precios

Abrí `assets/js/config.js`, cambiá **solo lo que está entre comillas** y guardá. Desde el celular podés hacerlo en github.com: entrás al archivo, tocás el lápiz y después **Commit changes**.

- WhatsApp: solo números, con código de país. Para Argentina: `549` + característica sin el 0 + número sin el 15. Ej.: `54911XXXXXXXX`.
- Precios: cada paquete tiene `ars`, `usd` y `detalle`. Actualizá también `notaPrecios` con la cotización y la fecha.

### Lo que además hay que cambiar en `index.html`

Google y las vistas previas de WhatsApp o redes leen el HTML, no el archivo de configuración. Si cambiás el nombre, el email o el WhatsApp, actualizá también `index.html` con "buscar y reemplazar":

1. `KYOSHI Producciones` → el nombre nuevo (título, etiquetas `og:`, encabezado y pie). También en `404.html`.
2. `slobodianiuk.e.d@gmail.com` → el email nuevo.
3. `5491127223607` y `+54 9 11 2722-3607` → el WhatsApp nuevo.
4. Los precios, si querés que se vean bien aunque el navegador no tenga JavaScript (opcional: con JavaScript mandan los de `config.js`).
5. La imagen que se ve al compartir el link es `assets/img/og.png` (1200×630) y tiene el nombre escrito: reemplazala cuando cambies el nombre.

Los textos (servicios, qué incluye cada paquete, preguntas frecuentes) se editan directo en `index.html`.

## Clips de muestra

En `assets/videos/` están los clips que pasaron la revisión de coherencia, cada uno en `.mp4`, `.webm` y `.jpg` (imagen de portada):

| Archivo | Formato | Tarjeta |
| --- | --- | --- |
| `01-mascota-comercio` | 9:16 | Comercios |
| `02-personaje-juego` | 16:9 | Devs y creadores |
| `04-cortometraje` | 16:9 | Cortometrajes |
| `05-contenido-redes` | 9:16 | Redes |
| `03-spot-publicitario` | 16:9 | Publicidad |
| `06-hero-reel` | 16:9 | Fondo de la portada |

La galería y los filtros se arman desde la lista `clips` de `config.js`.

Los clips se reproducen solos, en silencio y en loop, cuando aparecen en pantalla, y se pausan al salir. Si el visitante pausa uno con los controles, no se reanuda solo.

El fondo de la portada es `06-hero-reel`, con una capa oscura encima para que el título se lea. Si el visitante pidió reducir el movimiento o tiene activado el ahorro de datos, se muestra solo la imagen fija. Para desactivarlo: `heroFondo: false` en `config.js`.

### Sumar o cambiar un clip

1. Exportá el video en MP4 (H.264) y, si podés, también en WebM. Ideal: 1280×720 (horizontal) o 720×1280 (vertical), menos de 10 MB.
2. Copialo a `assets/videos/` junto con una captura `.jpg`. Nombres sin espacios ni acentos: `spot-cafe.mp4`.
3. En `config.js`, completá la línea del clip :

```js
{ titulo: "Spot del café", etiqueta: "Publicidad", categoria: "publicidad", formato: "horizontal", mp4: "assets/videos/spot-cafe.mp4", webm: "assets/videos/spot-cafe.webm", poster: "assets/videos/spot-cafe.jpg" },
```

- `categoria`: `cortos`, `personajes`, `publicidad` o `redes` (define en qué filtro aparece).
- `etiqueta`: el texto chico debajo del título.
- `formato`: `horizontal` o `vertical`.
- `poster`: la imagen que se ve antes de que cargue el video.
- Para sumar clips, copiá una línea entera. Para sacar uno, borrala.

## Formulario de contacto

Sin servidor: el botón de WhatsApp abre el chat con el mensaje armado y el de email abre el correo del visitante.

Opcional, para recibir las consultas sin que el visitante abra su correo: creá un formulario en [formspree.io](https://formspree.io) y pegá la dirección en `formspree:` dentro de `config.js`.

## Publicar en Hostinger (con tu dominio)

1. En GitHub: botón **Code → Download ZIP**.
2. En hPanel: **Sitios web → Administrar → Administrador de archivos → public_html**.
3. Subí el ZIP, extraelo y mové el **contenido** de la carpeta a `public_html`, de modo que `index.html` quede directamente ahí. Revisá antes que ese sitio no tenga otra página que quieras conservar.
4. Conectá el dominio desde hPanel y activá el certificado SSL.
5. Reemplazá `https://TUDOMINIO.com` por tu dirección en `index.html`, `robots.txt` y `sitemap.xml`, y volvé a subir esos tres archivos.

El archivo `.hostinger/site.json`, si existe, indica en qué sitio de Hostinger está publicado.

## Alternativa: GitHub Pages

**Settings → Pages → Deploy from a branch → main / (root)**. Ojo: con el repositorio privado, Pages requiere un plan pago de GitHub, y la página publicada es pública igual. El dominio se carga en **Settings → Pages → Custom domain**.

## Probar en la compu

Abrí `index.html` con doble clic, o corré `python3 -m http.server` en la carpeta y entrá a http://localhost:8000.
