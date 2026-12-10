# Decisiones principales, responsabilidades y riesgos

## Responsabilidades (recorrido: pedir un repuesto)
| Componente | Responsabilidad | Depende de |
|---|---|---|
| `server/reglas.js` | Reglas de negocio y validación (puro, sin E/S) | nada |
| `server/db.js` | Persistencia y transacciones | reglas |
| `server/app.js` | HTTP, sesión, cabeceras, archivos estáticos | repo, auth, tasa |
| `server/tasa.js` | Tasa de cambio externa con respaldo | API externa |
| `server/auth.js` | Sesión firmada y límite de intentos | variables de entorno |
| `js/wireframe.js` | Interfaz: catálogo, ficha, carrito | API |

## Riesgos identificados
1. **Vender más de lo que hay** (calidad/negocio) — **priorizado**.
2. Caída de la API externa de tasa (entrega).
3. Se suben secretos al repositorio (seguridad/entrega).
4. Pruebas deshabilitadas para “poner el pipeline en verde” (calidad).

## Decisión para el riesgo priorizado (1)
- **Problema:** dos pedidos seguidos o una línea fallida podrían descontar stock de forma inconsistente.
- **Decisión:** reglas puras en `reglas.js` + creación del pedido **en una transacción** (`BEGIN IMMEDIATE … COMMIT/ROLLBACK`) que valida y descuenta; `CHECK (stock >= 0)` en la base como segunda barrera.
- **Beneficio:** nunca queda stock negativo ni pedidos a medias (probado en `tests/repositorio.test.js`).
- **Costo/limitación:** SQLite serializa las escrituras, por lo que no escala a mucha concurrencia; se acepta para el alcance del curso.

## Otras decisiones
| Decisión | Por qué | Costo |
|---|---|---|
| Node sin dependencias (`node:http`, `node:sqlite`, `node:test`) | Instalación y CI sin descargas; menos superficie de ataque | Más código propio; `node:sqlite` es experimental en Node 22 (se silencia el aviso) |
| SQLite en archivo | Persistencia simple de preparar y ejecutar | Un solo servidor |
| Tasa externa con tiempo de espera (2,5 s), caché 6 h y respaldo | El catálogo no depende de un tercero | La tasa de respaldo es solo referencia |
| Pedido consultable solo con código **y** correo | Un código adivinado no expone datos | Sin cuentas de cliente |
| Sesión de admin con token HMAC + límite de 5 intentos/min | Seguridad básica sin librerías | Un único administrador definido por variables |
| Sin pasarela de pagos | Fuera del alcance; no se manejan datos de pago | El pago se confirma fuera del sistema |
| Notificaciones del navegador al detectar cambio de estado | Funciona sin servicios de pago | No es Web Push real (requeriría claves VAPID) |
