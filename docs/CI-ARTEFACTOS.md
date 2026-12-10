# Integración continua y artefactos

**Archivo:** `.github/workflows/ci.yml`. **Eventos:** `push` y `pull_request` hacia `main`.

Pasos: obtener código → preparar Node 22 → `npm test` → `npm run check` → `npm run build` → publicar artefacto → construir imagen Docker.
Si cualquier paso obligatorio falla, el job queda en rojo y **no se publica artefacto** (los pasos siguientes no corren). Ninguna prueba está deshabilitada; `npm run check` falla si encuentra `.skip/.only/.todo`.

**Control de calidad ligado a riesgos** (`scripts/control-calidad.js`): R1 secretos en el repo · R2 pruebas ocultas · R3 reglas sin pruebas.
*Demostración de fallo:* escribir `ADMIN_PASSWORD=MiClaveSegura123` en cualquier `.js` o `.yml` y ejecutar `npm run check` → «R1 posible secreto en …», código de salida 1; en GitHub se ve la X roja en el commit/PR.

**Artefacto:** `los-pits-<commit completo>` (Actions → ejecución → *Artifacts*), que contiene `los-pits-<versión>-<commit7>.tar.gz` con el servidor, la interfaz y `BUILD_INFO.json` (versión, commit, fecha). Sirve para desplegar exactamente la versión del código que pasó las pruebas.
