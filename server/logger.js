'use strict';
// Registros en una línea JSON. Nunca se escriben claves, tokens ni datos de contacto.
const CAMPOS_PRIVADOS = ['clave', 'password', 'token', 'correo', 'telefono', 'authorization'];
const NIVELES = { debug: 10, info: 20, warn: 30, error: 40 };

function limpiar(obj) {
  const salida = {};
  for (const [k, v] of Object.entries(obj || {})) {
    salida[k] = CAMPOS_PRIVADOS.some((c) => k.toLowerCase().includes(c)) ? '[oculto]' : v;
  }
  return salida;
}

function crearLogger(nivel = 'info', escribir = (l) => process.stdout.write(l + '\n')) {
  const min = NIVELES[nivel] || 20;
  const log = (n, evento, datos) => {
    if (NIVELES[n] < min) return;
    escribir(JSON.stringify({ t: new Date().toISOString(), nivel: n, evento, ...limpiar(datos) }));
  };
  return {
    debug: (e, d) => log('debug', e, d),
    info: (e, d) => log('info', e, d),
    warn: (e, d) => log('warn', e, d),
    error: (e, d) => log('error', e, d)
  };
}
module.exports = { crearLogger, limpiar };
