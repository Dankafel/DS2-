# Los Pits — Gestión Automotriz Online

Taller virtual para **consultar repuestos automotrices con stock real, hacer pedidos sin errores y seguir su estado**.
Proyecto de *Desarrollo de Software II* y *Proyecto Integrador I* (Universidad del Valle, Ing. de Sistemas).

## Necesidad que atiende
Talleres y propietarios de vehículos compran repuestos por WhatsApp o en persona: no ven stock ni precios comparables, duplican compras y pierden facturas.
**Recorrido principal:** Catálogo → Ficha de producto → Carrito → Pedido registrado → Seguimiento (cliente) / Confirmación (administrador).

## Qué incluye
| Parte | Dónde |
|---|---|
| Sitio y prototipo (HTML/CSS/JS, accesible y responsivo) | `*.html`, `css/`, `js/` |
| API propia (Node.js, sin dependencias externas) | `server/` |
| Base de datos SQLite (persistente) | `data/lospits.db` (se crea sola) |
| Pruebas automáticas | `tests/` |
| Control de calidad, empaquetado | `scripts/` |
| CI/CD (GitHub Actions) y Docker | `.github/workflows/`, `Dockerfile`, `docker-compose.yml` |
| Documentación | `docs/` |

**Datos relacionados:** `proveedores` ↔ `productos` ↔ `lineas` ↔ `pedidos`.
**Reglas de negocio:** (1) no se vende un producto agotado ni más unidades que el stock; (2) un pedido solo cambia de estado por transiciones permitidas (`pendiente → confirmado → entregado`, y `cancelado` desde pendiente/confirmado; cancelar devuelve el stock); más validación de datos con mensajes comprensibles.
**API externa:** tasa de cambio COP→USD (`open.er-api.com`) para mostrar el precio en dólares; si cae, se usa el último valor guardado o una tasa de referencia marcada como tal.

## Requisitos
Node.js ≥ 22.5 (usa `node:sqlite`) — o Docker.

## Configurar y ejecutar
```bash
cp .env.example .env        # y edita ADMIN_PASSWORD y TOKEN_SECRET (texto largo y aleatorio)
set -a; . ./.env; set +a    # carga las variables (Linux/macOS). En Windows: define las variables en la terminal
npm start                   # http://localhost:3000
```
La primera vez se crea la base y se carga el catálogo de ejemplo (12 productos). Sin `ADMIN_PASSWORD` y `TOKEN_SECRET` el panel (`/admin.html`) queda **desactivado**, no abierto.
Las claves nunca van en el código ni en el repositorio (`.env` está en `.gitignore`).

## Despliegue en Render

La base SQLite guarda las cuentas y los pedidos. El disco del sistema de archivos de un servicio web de Render puede ser efímero: para no perder las cuentas al reiniciar o desplegar, agrega un **Persistent Disk** al servicio desde Render, con punto de montaje `/var/data`, y define la variable `DB_FILE=/var/data/lospits.db`. Mantén también un valor estable y secreto para `TOKEN_SECRET`; si lo cambias, las sesiones guardadas deberán iniciar sesión de nuevo. Sin un disco persistente, la base local puede reiniciarse y las cuentas registradas desaparecer.

## Con Docker
```bash
docker build -t lospits .
docker run -p 3000:3000 -e ADMIN_PASSWORD=... -e TOKEN_SECRET=... -v lospits-datos:/app/data lospits
# o: docker compose up --build
```
El volumen `lospits-datos` conserva la base al reiniciar el contenedor.

## Probar
```bash
npm test         # pruebas automáticas (reglas, base de datos, API, API externa, sesión)
npm run check    # control de calidad (secretos, pruebas deshabilitadas, reglas sin pruebas)
npm run build    # genera dist/los-pits-<versión>-<commit>.tar.gz
```

## Estado y diagnóstico
`GET /health` → estado, versión, commit y estado de la base. Registros en una línea JSON por la salida estándar (sin claves ni correos).

## Documentación
`docs/DECISIONES.md` · `docs/PRUEBAS.md` · `docs/CI-ARTEFACTOS.md` · `docs/ENTREGA-Y-OBSERVABILIDAD.md` · `docs/GIT.md` · `docs/CUMPLIMIENTO.md` (requisito → evidencia).
