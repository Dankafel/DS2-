'use strict';
// Riesgo cubierto: recorrido HTTP → reglas → base de datos, y protección del panel.
const test = require('node:test');
const assert = require('node:assert/strict');
const { abrirBase, sembrar, crearRepositorio } = require('../server/db');
const { crearApp } = require('../server/app');
const { crearLogger } = require('../server/logger');

const CLAVE = 'clave-de-prueba-123';
async function levantar(extra = {}) {
  const db = abrirBase(':memory:'); sembrar(db);
  const config = { adminUsuario: 'admin', adminClave: CLAVE, secretoToken: 'secreto-de-prueba-bien-largo', version: 't', commit: 'abc', ...extra };
  const lineas = [];
  const tasa = { obtener: async () => ({ cop_por_usd: 4000, fuente: 'respaldo', actualizada: null }) };
  const srv = crearApp({ repo: crearRepositorio(db), config, tasa, log: crearLogger('info', (l) => lineas.push(l)) });
  await new Promise((r) => srv.listen(0, r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  const pedir = async (ruta, { body, headers, ...op } = {}) => {
    const r = await fetch(base + ruta, { ...op, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
    return { estado: r.status, cuerpo: await r.json().catch(() => null), cab: r.headers };
  };
  return { base, pedir, lineas, cerrar: () => new Promise((r) => srv.close(r)) };
}
const ped = (lineas) => ({ cliente: 'Ana Ruiz', contacto: 'ana@correo.co', lineas });
const login = (s) => s.pedir('/api/admin/login', { method: 'POST', body: { usuario: 'admin', clave: CLAVE } });

test('recorrido principal: consultar → pedir → stock baja → consultar pedido con correo', async () => {
  const s = await levantar();
  try {
    const antes = (await s.pedir('/api/productos/1')).cuerpo.stock;
    const c = await s.pedir('/api/pedidos', { method: 'POST', body: ped([{ producto_id: 1, cantidad: 2 }]) });
    assert.equal(c.estado, 201);
    assert.equal((await s.pedir('/api/productos/1')).cuerpo.stock, antes - 2);
    assert.equal((await s.pedir('/api/pedidos/' + c.cuerpo.codigo + '?contacto=ANA@correo.co')).estado, 200);
    assert.equal((await s.pedir('/api/pedidos/' + c.cuerpo.codigo + '?contacto=otro@correo.co')).estado, 404);
  } finally { await s.cerrar(); }
});
test('rechazo: más unidades que el stock → 422 con mensaje comprensible', async () => {
  const s = await levantar();
  try {
    const r = await s.pedir('/api/pedidos', { method: 'POST', body: ped([{ producto_id: 9, cantidad: 50 }]) });
    assert.equal(r.estado, 422); assert.equal(r.cuerpo.error.codigo, 'STOCK_INSUFICIENTE'); assert.match(r.cuerpo.error.mensaje, /Solo quedan 8/);
  } finally { await s.cerrar(); }
});
test('datos inválidos → 400 con lista de correcciones', async () => {
  const s = await levantar();
  try {
    const r = await s.pedir('/api/pedidos', { method: 'POST', body: { cliente: '', contacto: 'x', lineas: [] } });
    assert.equal(r.estado, 400); assert.equal(r.cuerpo.error.detalle.length, 3);
  } finally { await s.cerrar(); }
});
test('panel: sin sesión 401, clave mala 401, con sesión 200, token alterado 401', async () => {
  const s = await levantar();
  try {
    assert.equal((await s.pedir('/api/admin/pedidos')).estado, 401);
    assert.equal((await s.pedir('/api/admin/login', { method: 'POST', body: { usuario: 'admin', clave: 'mala' } })).estado, 401);
    const t = (await login(s)).cuerpo.token; const h = { Authorization: 'Bearer ' + t };
    assert.equal((await s.pedir('/api/admin/pedidos', { headers: h })).estado, 200);
    assert.equal((await s.pedir('/api/admin/metricas', { headers: h })).estado, 200);
    assert.equal((await s.pedir('/api/admin/pedidos', { headers: { Authorization: 'Bearer ' + t + 'x' } })).estado, 401);
  } finally { await s.cerrar(); }
});
test('panel: estado válido, estado inválido y edición de stock', async () => {
  const s = await levantar();
  try {
    const h = { Authorization: 'Bearer ' + (await login(s)).cuerpo.token };
    const p = (await s.pedir('/api/pedidos', { method: 'POST', body: ped([{ producto_id: 2, cantidad: 1 }]) })).cuerpo;
    assert.equal((await s.pedir('/api/admin/pedidos/' + p.codigo, { method: 'PATCH', headers: h, body: { estado: 'entregado' } })).estado, 422);
    assert.equal((await s.pedir('/api/admin/pedidos/' + p.codigo, { method: 'PATCH', headers: h, body: { estado: 'confirmado' } })).cuerpo.estado, 'confirmado');
    assert.equal((await s.pedir('/api/admin/productos/4', { method: 'PATCH', headers: h, body: { stock: 7 } })).cuerpo.disponible, true);
    assert.equal((await s.pedir('/api/admin/productos/4', { method: 'PATCH', headers: h, body: { stock: -2 } })).estado, 400);
  } finally { await s.cerrar(); }
});
test('sin ADMIN_PASSWORD el panel queda inactivo (503), no abierto', async () => {
  const s = await levantar({ adminClave: '' });
  try { assert.equal((await s.pedir('/api/admin/login', { method: 'POST', body: { usuario: 'admin', clave: '' } })).estado, 503); }
  finally { await s.cerrar(); }
});
test('/health informa versión y commit; el código fuente y la base no se sirven', async () => {
  const s = await levantar();
  try {
    const h = await s.pedir('/health');
    assert.equal(h.cuerpo.estado, 'ok'); assert.equal(h.cuerpo.commit, 'abc');
    assert.equal((await s.pedir('/server/db.js')).estado, 404); assert.equal((await s.pedir('/data/lospits.db')).estado, 404);
    assert.ok(h.cab.get('x-content-type-options'));
  } finally { await s.cerrar(); }
});
test('los registros no contienen la contraseña ni el correo del cliente', async () => {
  const s = await levantar();
  try {
    await login(s); await s.pedir('/api/pedidos', { method: 'POST', body: ped([{ producto_id: 1, cantidad: 1 }]) });
    const todo = s.lineas.join('\n');
    assert.ok(todo.includes('pedido_creado')); assert.ok(!todo.includes(CLAVE) && !todo.includes('ana@correo.co'));
  } finally { await s.cerrar(); }
});

test('las páginas públicas se sirven (200) con cabeceras de seguridad', async () => {
  const s = await levantar();
  try {
    for (const ruta of ['/', '/wireframe.html', '/pedido.html', '/admin.html', '/sitemap.xml', '/js/wireframe.js', '/img/productos/bujia.svg']) {
      const r = await fetch(s.base + ruta);
      assert.equal(r.status, 200, ruta);
      assert.ok(r.headers.get('content-security-policy'), 'CSP en ' + ruta);
    }
    assert.equal((await fetch(s.base + '/package.json')).status, 404, 'no se exponen archivos de configuración');
    assert.equal((await fetch(s.base + '/%2e%2e/package.json')).status, 404);
  } finally { await s.cerrar(); }
});

test('una dirección malformada devuelve 400 y el servidor sigue vivo', async () => {
  const s = await levantar();
  try {
    const http = require('node:http');
    const estado = await new Promise((ok, mal) => {
      const r = http.request({ host: '127.0.0.1', port: Number(s.base.split(':').pop()), path: '//', method: 'GET' }, (res) => { res.resume(); ok(res.statusCode); });
      r.on('error', mal); r.end();
    });
    assert.equal(estado, 400);
    assert.equal((await s.pedir('/health')).estado, 200);
  } finally { await s.cerrar(); }
});


test('clientes: registro, inicio de sesión y pedidos privados de la cuenta', async () => {
  const s = await levantar();
  try {
    const registro = await s.pedir('/api/clientes/registro', { method: 'POST', body: { nombre: 'Laura Pérez', email: 'laura@correo.co', password: 'clave-segura-123' } });
    assert.equal(registro.estado, 201);
    assert.ok(registro.cuerpo.token);
    assert.equal(registro.cuerpo.cliente.email, 'laura@correo.co');
    const cab = { Authorization: 'Bearer ' + registro.cuerpo.token };
    const pedido = await s.pedir('/api/pedidos', { method: 'POST', headers: cab, body: ped([{ producto_id: 1, cantidad: 1 }]) });
    assert.equal(pedido.estado, 201);
    assert.equal((await s.pedir('/api/clientes/pedidos', { headers: cab })).cuerpo.length, 1);
    const segundoPedido = await s.pedir('/api/pedidos', { method: 'POST', headers: cab, body: ped([{ producto_id: 2, cantidad: 1 }]) });
    assert.equal(segundoPedido.estado, 201, 'la misma cuenta puede hacer compras consecutivas');
    assert.equal((await s.pedir('/api/clientes/pedidos', { headers: cab })).cuerpo.length, 2, 'ambos pedidos quedan asociados a la cuenta');
    assert.equal((await s.pedir('/api/admin/metricas', { headers: cab })).estado, 401, 'la sesión de cliente no puede acceder al panel admin');
    const login = await s.pedir('/api/clientes/login', { method: 'POST', body: { email: 'LAURA@CORREO.CO', password: 'clave-segura-123' } });
    assert.equal(login.estado, 200);
    const otra = await s.pedir('/api/clientes/registro', { method: 'POST', body: { nombre: 'Carlos Díaz', email: 'carlos@correo.co', password: 'otra-clave-123' } });
    assert.equal(otra.estado, 201);
    assert.equal((await s.pedir('/api/clientes/pedidos', { headers: { Authorization: 'Bearer ' + otra.cuerpo.token } })).cuerpo.length, 0);
    assert.equal((await s.pedir('/api/pedidos', { method: 'POST', headers: { Authorization: 'Bearer invalido' }, body: ped([{ producto_id: 2, cantidad: 1 }]) })).estado, 401);
    assert.equal((await s.pedir('/api/clientes/registro', { method: 'POST', body: { nombre: 'Laura Pérez', email: 'laura@correo.co', password: 'clave-segura-123' } })).estado, 409);
  } finally { await s.cerrar(); }
});
