'use strict';
// Riesgo cubierto: caída de la API externa y sesiones manipuladas o vencidas.
const test = require('node:test');
const assert = require('node:assert/strict');
const { crearServicioTasa, TASA_RESPALDO } = require('../server/tasa');
const { crearAuth, crearLimitador } = require('../server/auth');
const ok = (v) => async () => ({ ok: true, json: async () => ({ rates: { COP: v } }) });

test('tasa: usa el servicio externo y guarda el valor en memoria', async () => {
  let n = 0; const s = crearServicioTasa({ url: 'x', timeoutMs: 50, fetchFn: async () => { n++; return ok(3900)(); } });
  assert.equal((await s.obtener()).cop_por_usd, 3900); assert.equal((await s.obtener()).fuente, 'externa'); assert.equal(n, 1);
});
test('tasa: servicio caído y sin dato previo → respaldo marcado', async () => {
  const r = await crearServicioTasa({ url: 'x', timeoutMs: 50, fetchFn: async () => { throw new Error('sin red'); } }).obtener();
  assert.equal(r.fuente, 'respaldo'); assert.equal(r.cop_por_usd, TASA_RESPALDO);
});
test('tasa: cae después de funcionar → último valor (cache)', async () => {
  let t = 0; let falla = false;
  const s = crearServicioTasa({ url: 'x', timeoutMs: 50, ahora: () => t, fetchFn: async () => { if (falla) throw new Error('caído'); return ok(3950)(); } });
  await s.obtener(); falla = true; t = 7 * 3600 * 1000;
  const r = await s.obtener(); assert.equal(r.fuente, 'cache'); assert.equal(r.cop_por_usd, 3950);
});
test('tasa: respuestas inválidas no se aceptan', async () => {
  for (const f of [async () => ({ ok: true, json: async () => ({ rates: {} }) }), async () => ({ ok: false, status: 500 })]) {
    assert.equal((await crearServicioTasa({ url: 'x', timeoutMs: 50, fetchFn: f }).obtener()).fuente, 'respaldo');
  }
});
test('tasa: un servicio colgado se corta por tiempo de espera', async () => {
  const colgado = (u, { signal }) => new Promise((_, rej) => signal.addEventListener('abort', () => rej(new Error('abortado'))));
  const t0 = Date.now(); const r = await crearServicioTasa({ url: 'x', timeoutMs: 30, fetchFn: colgado }).obtener();
  assert.equal(r.fuente, 'respaldo'); assert.ok(Date.now() - t0 < 1000);
});
test('auth: el token sirve, vence y no se puede alterar', () => {
  let t = 1000; const a = crearAuth({ usuario: 'admin', clave: 'c', secreto: 'secreto-largo', duracionMs: 500, ahora: () => t });
  const tok = a.login('admin', 'c'); assert.ok(a.verificar(tok));
  assert.equal(a.verificar(tok.slice(0, -2) + 'xx'), null);
  const f = tok.split('.')[1]; const falso = Buffer.from(JSON.stringify({ u: 'admin', exp: 9e15 })).toString('base64url');
  assert.equal(a.verificar(falso + '.' + f), null);
  t = 2000; assert.equal(a.verificar(tok), null);
});
test('auth: sin clave/secreto nunca autentica', () => {
  const a = crearAuth({ usuario: 'admin', clave: '', secreto: '' }); assert.equal(a.login('admin', ''), null); assert.equal(a.activo, false);
});
test('auth: el limitador bloquea el sexto intento por minuto', () => {
  const lim = crearLimitador(5, 60000, () => 0);
  for (let i = 0; i < 5; i++) assert.equal(lim('ip'), true);
  assert.equal(lim('ip'), false); assert.equal(lim('otra'), true);
});
