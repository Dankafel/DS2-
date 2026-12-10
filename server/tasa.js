'use strict';
// Integración con API externa (tasa de cambio COP→USD) para mostrar el precio en dólares.
// Si el servicio no responde: se usa el último valor guardado (<= 6 h) o una tasa de respaldo
// marcada como "respaldo", para que el catálogo nunca dependa de un tercero.
const TASA_RESPALDO = 4000;          // referencia aproximada, solo si nunca hubo respuesta
const VIGENCIA_MS = 6 * 60 * 60 * 1000;

function crearServicioTasa({ url, timeoutMs, fetchFn = globalThis.fetch, ahora = () => Date.now(), log }) {
  let cache = null; // { valor, obtenida }

  async function consultar() {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), timeoutMs);
    try {
      const r = await fetchFn(url, { signal: ctl.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      const v = j && j.rates && Number(j.rates.COP);
      if (!Number.isFinite(v) || v <= 0) throw new Error('respuesta sin tasa COP');
      return v;
    } finally { clearTimeout(t); }
  }

  async function obtener() {
    if (cache && ahora() - cache.obtenida < VIGENCIA_MS) {
      return { cop_por_usd: cache.valor, fuente: 'externa', actualizada: new Date(cache.obtenida).toISOString() };
    }
    try {
      const valor = await consultar();
      cache = { valor, obtenida: ahora() };
      return { cop_por_usd: valor, fuente: 'externa', actualizada: new Date(cache.obtenida).toISOString() };
    } catch (e) {
      if (log) log.warn('tasa_no_disponible', { motivo: e.message });
      if (cache) return { cop_por_usd: cache.valor, fuente: 'cache', actualizada: new Date(cache.obtenida).toISOString() };
      return { cop_por_usd: TASA_RESPALDO, fuente: 'respaldo', actualizada: null };
    }
  }
  return { obtener };
}
module.exports = { crearServicioTasa, TASA_RESPALDO };
