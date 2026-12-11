# Entrega continua y observabilidad

## Flujo de entrega
1. **Automático:** push/PR → CI (pruebas, control, artefacto, imagen Docker).
2. **Decisión humana:** integrar a `main` solo con PR revisado y CI en verde (proteger la rama en GitHub: *Require status checks* + 1 aprobación).
3. **Automático:** al crear la etiqueta `vX.Y.Z`, `cd.yml` repite pruebas.
4. **Decisión humana:** el job `publicar` usa el entorno `produccion` (en GitHub: *Settings → Environments → Required reviewers*). Tras la aprobación publica la imagen `ghcr.io/<usuario>/los-pits:vX.Y.Z` y `:<commit>`.
5. Despliegue en el servidor del equipo: `docker pull` + `docker run` con las variables de entorno y el volumen `/app/data`.
Controles: pruebas obligatorias, revisión de PR, aprobación manual, ningún secreto en el repositorio (los secretos van en *Environments*/variables del servidor). No se usan servicios de pago.

## Estado del componente
`GET /health` → `{"estado":"ok","base_de_datos":"ok","version":"…","commit":"…","activo_segundos":N}`; responde 503 si la base falla. El `Dockerfile` incluye `HEALTHCHECK` sobre ese endpoint.

## Registros
Una línea JSON por evento: `peticion` (método, ruta, estado, ms), `pedido_creado` (código, total), `login_fallido`, `tasa_no_disponible`, `error_interno`. No incluyen claves, tokens ni correos (probado).

## Escenario de fallo para la sustentación
1. Iniciar con `DB_FILE=/ruta/inexistente/solo-lectura/x.db` o borrar permisos del archivo → `/health` devuelve 503 con `base_de_datos: "falla"`; en el log aparecen `error_interno` con la ruta afectada.
2. O bloquear la red: `GET /api/tasa` devuelve `fuente: "respaldo"` y el log muestra `tasa_no_disponible` con el motivo; el catálogo sigue funcionando.
3. Intentos fallidos de ingreso: aparecen `login_fallido` y, al sexto en un minuto, respuesta 429.
