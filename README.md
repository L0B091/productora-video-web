# Productora De Video — sitio web

Sitio estático (HTML, CSS y JavaScript). No necesita instalar nada ni compilar: los archivos que ves son los que se publican.

## Qué falta completar

| Dato | Dónde |
| --- | --- |
| Nombre definitivo y eslogan | `assets/js/config.js` |
| WhatsApp, email, Instagram, TikTok, YouTube | `assets/js/config.js` |
| Clips de muestra y reel de portada | `assets/videos/` + `assets/js/config.js` |
| Dominio (`TUDOMINIO.com`) | `index.html`, `robots.txt`, `sitemap.xml` |

Mientras un contacto siga como está (`WHATSAPP_NUMERO`, `@usuario`, etc.), el sitio avisa "todavía no está configurado" en vez de abrir un enlace roto.

## Cambiar nombre, contacto y precios

Abrí `assets/js/config.js`, cambiá **solo lo que está entre comillas** y guardá. Desde el celular podés hacerlo en github.com: entrás al archivo, tocás el lápiz y después **Commit changes**.

- WhatsApp: solo números, con código de país. Para Argentina: `549` + característica sin el 0 + número sin el 15. Ej.: `54911XXXXXXXX`.
- Precios: cada paquete tiene `ars`, `usd` y `detalle`. Actualizá también `notaPrecios` con la cotización y la fecha.

### Lo que además hay que cambiar en `index.html`

Google y las vistas previas de WhatsApp o redes leen el HTML, no el archivo de configuración. Cuando tengas el nombre definitivo, usá "buscar y reemplazar":

1. `Productora De Video` → tu nombre (título, etiquetas `og:`, encabezado y pie).
2. `email@tudominio.com` → tu email.
3. Los precios, si querés que se vean bien aunque el navegador no tenga JavaScript (opcional: con JavaScript mandan los de `config.js`).
4. La imagen que se ve al compartir el link es `assets/img/og.png` (1200×630) y tiene el nombre escrito: reemplazala cuando cambies el nombre.

Los textos (servicios, qué incluye cada paquete, preguntas frecuentes) se editan directo en `index.html`.

## Sumar clips

1. Exportá el video en MP4 (H.264). Ideal: 1280×720 (horizontal) o 720×1280 (vertical), menos de 10 MB.
2. Copialo a `assets/videos/`. Nombres sin espacios ni acentos: `spot-cafe.mp4`.
3. En `config.js`, completá la línea del clip:

```js
{ titulo: "Spot del café", categoria: "publicidad", formato: "horizontal", mp4: "assets/videos/spot-cafe.mp4", webm: "", poster: "assets/img/posters/spot.svg" },
```

- `categoria`: `cortos`, `personajes`, `publicidad` o `redes`.
- `formato`: `horizontal` o `vertical`.
- `poster`: la imagen que se ve antes de tocar play. Podés poner una captura tuya (`.jpg`).
- Para sumar clips, copiá una línea entera. Para sacar uno, borrala.
- Video de la portada: `reel: "assets/videos/reel.mp4"`.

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
