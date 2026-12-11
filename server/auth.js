'use strict';
// Sesión de administrador con token firmado (HMAC-SHA256) y vencimiento.
const crypto = require('node:crypto');

const b64 = (b) => Buffer.from(b).toString('base64url');
const hash = (s) => crypto.createHash('sha256').update(String(s)).digest();

function igual(a, b) { return crypto.timingSafeEqual(hash(a), hash(b)); }

function crearAuth({ usuario, clave, secreto, duracionMs = 2 * 60 * 60 * 1000, ahora = () => Date.now() }) {
  const activo = Boolean(clave && secreto);
  const firmar = (p) => crypto.createHmac('sha256', secreto).update(p).digest('base64url');

  function login(u, c) {
    if (!activo) return null;
    const okU = igual(u || '', usuario);
    const okC = igual(c || '', clave);
    if (!(okU && okC)) return null;
    const payload = b64(JSON.stringify({ u: usuario, exp: ahora() + duracionMs }));
    return payload + '.' + firmar(payload);
  }

  function verificar(token) {
    if (!activo || typeof token !== 'string' || !token.includes('.')) return null;
    const [payload, firma] = token.split('.');
    const esperada = firmar(payload);
    const a = Buffer.from(firma || ''); const b = Buffer.from(esperada);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    try {
      const d = JSON.parse(Buffer.from(payload, 'base64url').toString());
      return d.exp > ahora() ? d : null;
    } catch { return null; }
  }
  return { login, verificar, activo };
}

/** Limitador simple de intentos por IP (5 por minuto) contra fuerza bruta. */
function crearLimitador(max = 5, ventanaMs = 60000, ahora = () => Date.now()) {
  const intentos = new Map();
  return (clave) => {
    const t = ahora();
    const lista = (intentos.get(clave) || []).filter((x) => t - x < ventanaMs);
    lista.push(t); intentos.set(clave, lista);
    return lista.length <= max;
  };
}
module.exports = { crearAuth, crearLimitador };
