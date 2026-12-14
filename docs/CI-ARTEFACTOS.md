# Integración continua y artefactos

**Archivo:** `.github/workflows/ci.yml`. **Eventos:** `push` y `pull_request` hacia `main`.

Pasos: obtener código → preparar Node 22 → `npm test` → `npm run check` → `npm run build` → publicar artefacto → construir imagen Docker.
Si cualquier paso obligatorio falla, el job queda en rojo y **no se publica artefacto** (los pasos siguientes no corren). Ninguna prueba está deshabilitada; `npm run check` falla si encuentra `.skip/.only/.todo`.

**Control de calidad ligado a riesgos** (`scripts/control-calidad.js`): R1 secretos en el repo · R2 pruebas ocultas · R3 reglas sin pruebas.
*Demostración de fallo:* escribir `ADMIN_PASSWORD=MiClaveSegura123` en cualquier `.js` o `.yml` y ejecutar `npm run check` → «R1 posible secreto en …», código de salida 1; en GitHub se ve la X roja en el commit/PR.

**Artefacto:** `los-pits-<commit completo>` (en un PR, el último commit de la rama; en `main`, el commit integrado) (Actions → ejecución → *Artifacts*), que contiene `los-pits-<versión>-<commit7>.tar.gz` con el servidor, la interfaz y `BUILD_INFO.json` (versión, commit, fecha). Sirve para desplegar exactamente la versión del código que pasó las pruebas.

## Evidencia en GitHub (PR #4)
En la PR #4 se ve la secuencia completa, con sus ejecuciones en *Actions*:
1. Commit `974f5d6` (documentación) → **verde**, con artefacto publicado.
2. Commit `ecfe603` (DEMO: `test.skip` en `tests/reglas.test.js`) → **rojo**. `npm test` pasa (37 OK y 1 omitida), pero el paso *Control de calidad* falla con «R2 prueba deshabilitada en tests/reglas.test.js»; los pasos de artefacto e imagen quedan *skipped* y **no se publica artefacto**.
3. Commit `86433df` revierte la demostración y el siguiente corrige el nombre del artefacto → **verde** otra vez.

Esto muestra por qué existe R2: una prueba omitida no hace fallar `npm test`, así que sin este control el pipeline quedaría en verde con una regla sin proteger.
