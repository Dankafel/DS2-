'use strict';
// Riesgo cubierto: que reglas + base de datos funcionen juntas (atomicidad y stock).
const test = require('node:test');
const assert = require('node:assert/strict');
const { abrirBase, sembrar, crearRepositorio } = require('../server/db');

function nuevo() { const db = abrirBase(':memory:'); sembrar(db); return crearRepositorio(db, () => new Date('2026-12-01T10:00:00Z')); }
const cli = { cliente: 'Ana Ruiz', contacto: 'ana@correo.co' };

test('catálogo inicial: 12 productos, 2 agotados', () => {
  const r = nuevo();
  assert.equal(r.listarProductos().length, 12);
  assert.equal(r.listarProductos().filter((p) => !p.disponible).length, 2);
});
test('filtros combinan categoría y proveedor', () => {
  const l = nuevo().listarProductos({ categoria: 'Freno', proveedor: 'Repuestos del Valle' });
  assert.ok(l.length > 0 && l.every((p) => p.categoria === 'Freno' && p.proveedor === 'Repuestos del Valle'));
});
test('crear pedido descuenta stock y calcula el total', () => {
  const r = nuevo(); const antes = r.obtenerProducto(1).stock;
  const ped = r.crearPedido({ ...cli, lineas: [{ producto_id: 1, cantidad: 2 }, { producto_id: 2, cantidad: 1 }] });
  assert.equal(ped.total, 28000 * 2 + 35000); assert.equal(ped.codigo, 'PED-1001');
  assert.equal(r.obtenerProducto(1).stock, antes - 2);
});
test('si una línea falla no se descuenta nada de las otras (atomicidad)', () => {
  const r = nuevo(); const antes = r.obtenerProducto(1).stock;
  assert.throws(() => r.crearPedido({ ...cli, lineas: [{ producto_id: 1, cantidad: 2 }, { producto_id: 4, cantidad: 1 }] }), (e) => e.codigo === 'AGOTADO');
  assert.equal(r.obtenerProducto(1).stock, antes); assert.equal(r.listarPedidos().length, 0);
});
test('no se puede vender más que el stock en pedidos sucesivos', () => {
  const r = nuevo(); const stock = r.obtenerProducto(9).stock;
  r.crearPedido({ ...cli, lineas: [{ producto_id: 9, cantidad: stock }] });
  assert.throws(() => r.crearPedido({ ...cli, lineas: [{ producto_id: 9, cantidad: 1 }] }), (e) => e.codigo === 'AGOTADO');
  assert.equal(r.obtenerProducto(9).disponible, false);
});
test('cancelar devuelve el stock; un pedido entregado ya no se cancela', () => {
  const r = nuevo(); const antes = r.obtenerProducto(1).stock;
  const a = r.crearPedido({ ...cli, lineas: [{ producto_id: 1, cantidad: 3 }] });
  r.cambiarEstado(a.codigo, 'cancelado'); assert.equal(r.obtenerProducto(1).stock, antes);
  const b = r.crearPedido({ ...cli, lineas: [{ producto_id: 1, cantidad: 1 }] });
  r.cambiarEstado(b.codigo, 'confirmado'); r.cambiarEstado(b.codigo, 'entregado');
  assert.throws(() => r.cambiarEstado(b.codigo, 'cancelado'), (e) => e.codigo === 'TRANSICION_INVALIDA');
});
test('métricas cuentan pedidos, ingresos y stock bajo', () => {
  const r = nuevo(); const a = r.crearPedido({ ...cli, lineas: [{ producto_id: 1, cantidad: 2 }] });
  r.cambiarEstado(a.codigo, 'confirmado'); const m = r.metricas();
  assert.equal(m.pedidos_total, 1); assert.equal(m.ingresos_cop, 56000); assert.ok(m.stock_bajo.some((p) => p.stock === 0));
});
