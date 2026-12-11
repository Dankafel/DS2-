# Pruebas: casos, riesgos y cómo se ve un fallo

Ejecutar: `npm test` (runner nativo de Node). Una prueba fallida devuelve código ≠ 0 y detiene el pipeline.

| Grupo (archivo) | Riesgo que cubre | Casos clave |
|---|---|---|
| `reglas.test.js` | Vender lo que no hay; estados imposibles; datos mal escritos | cantidad = stock (válido), stock+1 (rechazo), agotado, inexistente; transiciones válidas/ inválidas; cantidades 0/1/99/100/1.5; producto repetido; mensajes comprensibles |
| `repositorio.test.js` | Inconsistencias entre reglas y base | descuento de stock y total; **atomicidad** (si una línea falla no se descuenta nada); cancelar devuelve stock; entregado no se cancela; métricas |
| `api.test.js` (integración) | Que HTTP + reglas + base funcionen juntos; acceso no autorizado | recorrido consultar→pedir→stock baja→consultar con correo; 422/400 con mensajes; panel 401/200/token alterado; 503 si no hay clave; no se sirven `server/` ni `data/`; logs sin clave ni correo |
| `tasa-auth.test.js` | Caída de la API externa; sesiones manipuladas | respaldo, cache, respuesta inválida, servicio colgado (timeout); token vencido/alterado; límite de intentos |

**Cómo identificar un fallo:** la salida muestra `not ok N - <nombre>` con valor esperado y obtenido. Ejemplo de demostración: cambiar `cantidad > producto.stock` por `cantidad > producto.stock + 1` en `reglas.js` hace fallar «regla 1: rechaza una unidad por encima del stock».

La cobertura por sí sola no demuestra protección: `npm run check` además exige que cada función `validar*` aparezca nombrada en alguna prueba.
