# Rendimiento y accesibilidad: cómo se midió y qué se corrigió

## Método
- **Accesibilidad:** `axe-core` (reglas WCAG 2.0/2.1 A y AA + buenas prácticas) ejecutado con Chromium (Playwright) sobre las 12 páginas, en vista de celular (390 × 844).
- **Carga:** `performance.getEntriesByType('navigation')` en el mismo Chromium, servidor local (`npm start`), 12 páginas.
- **Peso:** suma de los archivos propios de cada página (HTML, CSS, JS e imágenes; texto con gzip) antes y después de optimizar.
- **Límite de la medición:** el entorno donde se midió no tiene salida a Internet, así que Materialize se sirvió desde una copia local de la misma versión (1.0.0) y las fuentes de Google no cargaron. Los tiempos son de red local y sirven para comparar antes/después, no como resultado de producción. **Falta correr Lighthouse en Chrome con el sitio publicado** y pegar el puntaje aquí.

## Accesibilidad (axe-core)
| Revisión | Contraste | Tablas con scroll sin teclado | Regiones repetidas | Otros |
|---|---|---|---|---|
| Inicial | 52 elementos (contacto 3, pedido 2, investigación 36, estrategia 9, admin 2) | 4 (avances, justificación, investigación ×2) | 0 | `label-content-name-mismatch` ×13 |
| Final | 0 | 0 | 0 | `label-content-name-mismatch` ×13 |

Correcciones: etiquetas de formulario más claras sobre el fondo gris; tablas con fondo y texto explícitos (y versión clara sobre tarjetas negras); regiones con scroll con `tabindex="0"`, `role="region"` y nombre propio; enlaces de texto con contraste suficiente; texto de los datos pendientes en color oscuro.

Aviso que queda: `label-content-name-mismatch` (regla experimental) en el botón flotante de accesibilidad. Su nombre accesible es «Abrir menú de accesibilidad» y el texto visible es un ícono; en la medición la fuente de íconos no cargó y el nombre del ícono (`accessibility_new`) contó como texto visible.

Pendiente manual: probar con un lector de pantalla (NVDA o VoiceOver) y recorrer cada página solo con teclado.

## Rendimiento
| Técnica | Antes | Después |
|---|---|---|
| Imágenes (13 archivos de `img/`) | 1,88 MB | 0,40 MB (−78 %) |
| Logo (se muestra a 48 px) | 152 KB (498 × 501) | 6,4 KB (256 × 258) |
| Fotos del equipo | 424 KB + 213 KB (1024 × 1024) | 39 KB + 19 KB (640 × 640) |
| Peso de inicio (`index.html`) | 160 KB | 18 KB (−89 %) |
| Peso de Wireframe | 782 KB | 113 KB (−86 %) |
| Scripts | bloqueaban el análisis del HTML | `defer` en todos (el orden se mantiene) |
| Imágenes de contenido | cargaban al abrir | `loading="lazy"` y `decoding="async"` |
| Texto (HTML/CSS/JS/SVG) | sin comprimir | gzip desde el servidor |
| Recursos estáticos | — | caché de 1 día (HTML sin caché) |
| CDN | conexión al pedir el primer recurso | `preconnect` a cdnjs y fonts.gstatic |

Tiempos medidos en red local (12 páginas, Chromium): `DOMContentLoaded` promedio 55 ms (máximo 84 ms) y evento `load` promedio 58 ms (máximo 87 ms).

Cómo se hizo: imágenes redimensionadas al tamaño máximo en que se muestran y recomprimidas (PNG con paleta de 256 colores, JPEG calidad 80 progresivo), sin cambiar nombres de archivo.

## Navegadores y dispositivos (requisito «multiplataforma»)
- Chromium en celular (390 × 844) y escritorio: medido.
- Firefox, Safari y Edge: **pendiente probar a mano** (solo se usan HTML, CSS y JavaScript estándar y Materialize).
