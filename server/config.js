'use strict';
// Toda la configuración llega por variables de entorno (ver .env.example).
// Ningún secreto vive en el código.
const path = require('node:path');

function cargar(env = process.env) {
  return {
    puerto: Number(env.PORT || 3000),
    dbArchivo: env.DB_FILE || path.join(__dirname, '..', 'data', 'lospits.db'),
    adminUsuario: env.ADMIN_USER || 'admin',
    adminClave: env.ADMIN_PASSWORD || '',          // obligatoria para activar el panel
    secretoToken: env.TOKEN_SECRET || '',          // obligatoria para firmar sesiones
    tasaUrl: env.TASA_URL || 'https://open.er-api.com/v6/latest/USD',
    tasaTimeoutMs: Number(env.TASA_TIMEOUT_MS || 2500),
    version: env.APP_VERSION || 'desarrollo',
    commit: env.GIT_COMMIT || 'local',
    logNivel: env.LOG_LEVEL || 'info'
  };
}
module.exports = { cargar };
