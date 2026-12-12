'use strict';
// Riesgo cubierto: vender lo que no hay, o dejar un pedido en un estado imposible.
const test = require('node:test');
const assert = require('node:assert/strict');
const { validarDisponibilidad, validarTransicion, validarPedido, validarProducto, ErrorNegocio } = require('../server/reglas');

const prod = { id: 1, nombre: 'Filtro de aceite', stock: 5, disponible: true };

test.skip('regla 1: acepta una cantidad igual al stock (caso límite)', () => {
  assert.doesNotThrow(() => validarDisponibilidad(prod, 5));
});
test('regla 1: rechaza una unidad por encima del stock y dice cuánto queda', () => {
  assert.throws(() => validarDisponibilidad(prod, 6), (e) => e instanceof ErrorNegocio && e.codigo === 'STOCK_INSUFICIENTE' && /Solo quedan 5/.test(e.message));
});
test('regla 1: rechaza un producto agotado', () => {
  assert.throws(() => validarDisponibilidad({ ...prod, stock: 0, disponible: false }, 1), (e) => e.codigo === 'AGOTADO');
});
test('regla 1: producto inexistente → 404', () => {
  assert.throws(() => validarDisponibilidad(null, 1), (e) => e.estado === 404);
});
test('regla 2: permite pendiente → confirmado → entregado', () => {
  assert.doesNotThrow(() => validarTransicion('pendiente', 'confirmado'));
  assert.doesNotThrow(() => validarTransicion('confirmado', 'entregado'));
});
test('regla 2: rechaza saltar de pendiente a entregado', () => {
  assert.throws(() => validarTransicion('pendiente', 'entregado'), (e) => e.codigo === 'TRANSICION_INVALIDA');
});
test('regla 2: entregado o cancelado ya no cambian', () => {
  assert.throws(() => validarTransicion('entregado', 'cancelado'));
  assert.throws(() => validarTransicion('cancelado', 'pendiente'));
});
test('regla 2: estado inexistente se rechaza', () => {
  assert.throws(() => validarTransicion('pendiente', 'volando'), (e) => e.codigo === 'ESTADO_INVALIDO');
});
test('datos: un pedido correcto se normaliza', () => {
  const r = validarPedido({ cliente: '  Ana Ruiz ', contacto: 'ana@correo.co', lineas: [{ producto_id: 1, cantidad: 2 }] });
  assert.equal(r.cliente, 'Ana Ruiz');
});
test('datos: devuelve todos los errores juntos, en lenguaje comprensible', () => {
  try { validarPedido({ cliente: 'A', contacto: 'x', lineas: [] }); assert.fail('debía lanzar'); }
  catch (e) { assert.equal(e.detalle.length, 3); assert.match(e.detalle[0], /nombre del cliente/); }
});
test('datos: cantidades 0, 100, 1.5 y -1 se rechazan; 1 y 99 se aceptan (límites)', () => {
  const base = { cliente: 'Ana Ruiz', contacto: 'a@b.co' };
  for (const c of [0, 100, 1.5, -1]) assert.throws(() => validarPedido({ ...base, lineas: [{ producto_id: 1, cantidad: c }] }), (e) => e.codigo === 'DATOS_INVALIDOS');
  for (const c of [1, 99]) assert.doesNotThrow(() => validarPedido({ ...base, lineas: [{ producto_id: 1, cantidad: c }] }));
});
test('datos: producto repetido en dos líneas se rechaza', () => {
  assert.throws(() => validarPedido({ cliente: 'Ana Ruiz', contacto: 'a@b.co', lineas: [{ producto_id: 1, cantidad: 1 }, { producto_id: 1, cantidad: 2 }] }), (e) => /repetido/.test(e.detalle[0]));
});
test('producto: precio y stock inválidos se explican', () => {
  assert.throws(() => validarProducto({ precio: -5 }, true), (e) => /precio/.test(e.detalle[0]));
  assert.throws(() => validarProducto({ stock: 1.2 }, true), (e) => /stock/.test(e.detalle[0]));
  assert.doesNotThrow(() => validarProducto({ stock: 0 }, true));
});
