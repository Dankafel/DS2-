# Pruebas de rendimiento y accesibilidad (Lighthouse)

Responde a Proyecto Integrador I: requisito 8 (accesibilidad), 10 (pruebas de rendimiento, documentar)
y 15 (optimización de imágenes, scripts y recursos).

## Cómo se midió
- Herramienta: **Lighthouse 13.8** (Google Chrome, modo celular simulado: pantalla de 412 px y red 4G lenta, la configuración por defecto).
- Servidor local con `npm start`. La versión anterior se levantó en otro puerto desde el commit previo para comparar en las mismas condiciones.
- Lighthouse varía entre corridas, así que **cada página se midió 3 veces** y se reporta la **mediana**.
- Para repetirlo: `npx lighthouse http://localhost:3000/index.html --view`.

Los reportes completos de la versión final están en [`docs/lighthouse/`](lighthouse/): se abren con doble clic en el navegador.

## Resultados (mediana de 3 corridas, antes → después)

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP (s) | CLS | Peso (KB) |
|---|---|---|---|---|---|---|---|
| Inicio (`index`) | 82 → **98** | 100 → 100 | 96 → **100** | 100 | 2,7 → 2,1 | 0,261 → **0,013** | 556 → 329 |
| Nosotros | 85 → **98** | 100 → 100 | 96 → **100** | 100 | 1,9 → 1,9 | 0,262 → **0,013** | 1033 → **318** |
| Catálogo (`wireframe`) | 83 → **93** | 96 → 96 | 96 → **100** | 100 | 2,3 → 2,6 | 0,251 → **0,000** | 1048 → **380** |
| Guía de estilo (`justificacion`) | 85 → **98** | 100 → 100 | 96 → **100** | 100 | 1,8 → 1,8 | 0,256 → **0,000** | 810 → 326 |
| Mi pedido | 82 → **96** | 96 → 96 | 96 → **100** | 100 | 2,4 → 2,3 | 0,246 → **0,012** | 413 → 319 |
| Investigación | 87 → **98** | 95 → 95 | 96 → **100** | 100 | 1,8 → 1,8 | 0,231 → **0,010** | 412 → 319 |

**LCP** (*Largest Contentful Paint*): cuánto tarda en verse el elemento principal. Bueno: ≤ 2,5 s.
**CLS** (*Cumulative Layout Shift*): cuánto "salta" el contenido mientras carga. Bueno: ≤ 0,1.

## Qué se encontró y qué se cambió

| Problema encontrado | Cambio | Efecto |
|---|---|---|
| Imágenes pesadas: fotos de 1024×1024 px mostradas a 130 px, PNG de 150–260 KB | Conversión a **WebP** y redimensión al tamaño en que se muestran (fotos a 260 px, el doble para pantallas de alta densidad) | Imágenes: **1.924 KB → 222 KB (−88 %)**. Peso de Nosotros −69 %, Catálogo −64 % |
| Imágenes sin ancho y alto declarados | Atributos `width` y `height` en cada `<img>` | El navegador reserva el espacio antes de que llegue la imagen |
| Todas las imágenes se descargaban al abrir la página | `loading="lazy"` y `decoding="async"` en las que están más abajo | Se descargan solo si el usuario baja hasta ellas |
| El contenido "saltaba" al cargar (CLS ≈ 0,25 en **todas** las páginas): mientras carga la fuente de íconos, cada ícono se muestra como su nombre en texto ("trending_up") y el menú ocupa más | Ancho fijo de 1em para `.material-icons` y `preconnect` a Google Fonts | **CLS ≈ 0,25 → ≤ 0,013**. Es el cambio que más subió el puntaje |
| Error en consola en todas las páginas: `/favicon.ico` no existe (404) | Ícono `img/favicon.png` (48 px) enlazado en cada página | Buenas prácticas 96 → 100 |
| El servidor no conocía el tipo `.webp` (con `nosniff`, el navegador no lo mostraría) | `'.webp': 'image/webp'` en `server/app.js` | Las imágenes WebP se sirven correctamente |
| Logo PNG de 148 KB para el manifiesto y las notificaciones | Mismo logo, cuadrado de 512 px, paleta comprimida | 148 KB → 29 KB |

El formato WebP lo muestran todos los navegadores actuales (Chrome, Edge, Firefox, Safari 14 o posterior).

## Pendiente (encontrado en la auditoría, fuera de este cambio)
1. **Contraste de color** (accesibilidad 95–96 en tres páginas):
   - `pedido.html`: las etiquetas «Código del pedido» y «Correo» son gris claro sobre gris (#9e9e9e sobre #5c5c5c, contraste 2,5:1; se necesita 4,5:1).
   - `wireframe.html`: el número de página actual es blanco sobre rosa (#ee6e73, 2,95:1).
   - `investigacion.html`: las celdas de tabla gris claro y las marcas `[COMPLETAR]`.
2. ~~**Menú en celular**: los 8 enlaces ocupaban 3 renglones y solo el primero quedaba dentro de la barra roja.~~ **Resuelto:** por debajo de 993 px el menú se reemplaza por un botón ☰ que abre un menú lateral (*sidenav* de Materialize), armado en `js/main.js` a partir del menú principal. Es accesible: `aria-expanded`, el foco pasa al primer enlace al abrir, se cierra con Escape y el foco vuelve al botón.
3. **Recursos que bloquean el primer dibujo**: Materialize CSS y Google Fonts se cargan desde CDN antes de mostrar la página (unos 1,1 s en 4G lenta). Se podrían servir desde el propio servidor.
