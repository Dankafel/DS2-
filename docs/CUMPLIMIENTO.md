# Requisito → evidencia (y qué falta por hacer)

## Desarrollo de Software II
| Requisito | Evidencia | Estado |
|---|---|---|
| Recorrido principal, 2 tipos de información relacionados | catálogo→carrito→pedido; `productos`↔`pedidos` | Hecho |
| Registrar, consultar y editar | POST/GET pedidos; PATCH producto/estado en panel | Hecho |
| ≥ 2 reglas de negocio | stock y transiciones de estado | Hecho |
| Mensajes comprensibles | `reglas.js`, mostrados en carrito/panel | Hecho |
| Persistencia | SQLite + volumen Docker | Hecho |
| Decisiones y riesgos | `docs/DECISIONES.md` | Hecho |
| Pruebas incl. integración | `tests/` (38) | Hecho |
| CI con artefacto y control de calidad | `ci.yml`, `control-calidad.js`, PR #4 | Hecho y ejecutado en GitHub: verde con artefacto, rojo cuando falla el control R2 (sin artefacto) y verde de nuevo; ver `docs/CI-ARTEFACTOS.md` |
| Docker | `Dockerfile`, compose | Hecho y verificado el 12-dic-2026: `docker build`, `docker run` y `docker compose up` arrancan; `/health` responde `ok`; un pedido descontó stock (25→22) y el valor se conservó al reiniciar el contenedor con el volumen |
| Entrega continua, salud y logs | `cd.yml`, `/health`, logs JSON | Hecho (configurar entorno `produccion` con aprobadores) |
| Git: ramas, commits, PR con revisión, participación de todos | `docs/GIT.md`, plantilla de PR, PR #1–#3 en GitHub | Hecho |
| Sustentación (13–19 dic) | guion en `docs/ENTREGA-Y-OBSERVABILIDAD.md` | Responsabilidad del equipo |

## Proyecto Integrador I
| Requisito | Evidencia | Estado |
|---|---|---|
| Problema y usuarios, objetivos | `index/objetivos/nosotros.html` | Hecho |
| Investigación de usuarios, competencia, personas (4), sitemap | `investigacion.html` | Estructura hecha; **completar datos reales** |
| Wireframes | `wireframe.html` (bocetos) | Hecho |
| Prototipo interactivo en Figma/Adobe XD | — | **Pendiente: enlace de Figma** |
| Pruebas de usabilidad con ≥ 5 usuarios | tabla en `investigacion.html` | **Pendiente: datos y fotos** |
| Accesibilidad | `accesibilidad.css/js`, etiquetas, saltar al contenido, roles | Hecho; Lighthouse 95–100 en `docs/RENDIMIENTO.md` (quedan algunos contrastes) |
| HTML/CSS/JS responsivo | todo el sitio | Hecho |
| Pruebas funcionales y de rendimiento | `npm test`; Lighthouse en `docs/RENDIMIENTO.md` y `docs/lighthouse/` | Hecho |
| Guía de estilo | `justificacion.html` | Existente |
| Marketing, sostenibilidad, monetización, métricas (≥3), ágil | `estrategia.html` | Hecho (agregar enlace del tablero) |
| Seguridad básica | sesión firmada, límite de intentos, cabeceras, escape XSS, sin secretos | Hecho |
| Gestión de usuarios y panel con métricas | `admin.html` (un administrador) | Hecho (básico) |
| i18n | `js/i18n.js` con diccionario ES/EN, traducción de nodos de texto, atributos accesibles y observación de contenido dinámico | Parcial: se tradujeron las etiquetas y numerosos textos estáticos de las páginas; las cadenas no incluidas en el diccionario, datos remotos y mensajes de servidor pueden permanecer en español y requieren revisión manual |
| SEO | meta, `sitemap.xml`, `robots.txt` (cambiar `EJEMPLO.com`) | Hecho |
| API externa | tasa de cambio | Hecho |
| Notificaciones push | notificaciones del navegador al cambiar el estado | Parcial: Web Push real requiere claves VAPID |
