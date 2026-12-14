'use strict';
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
const datos = require('./datos-iniciales');
const { ErrorNegocio, validarDisponibilidad, validarTransicion } = require('./reglas');

const ESQUEMA = `
CREATE TABLE IF NOT EXISTS proveedores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS productos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT NOT NULL UNIQUE,
  nombre TEXT NOT NULL,
  marca TEXT NOT NULL,
  categoria TEXT NOT NULL,
  material TEXT NOT NULL,
  precio INTEGER NOT NULL CHECK (precio > 0),
  stock INTEGER NOT NULL CHECK (stock >= 0),
  dias_entrega INTEGER NOT NULL,
  descripcion TEXT NOT NULL,
  imagen TEXT NOT NULL,
  proveedor_id INTEGER NOT NULL REFERENCES proveedores(id)
);
CREATE TABLE IF NOT EXISTS clientes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  email TEXT NOT NULL COLLATE NOCASE UNIQUE,
  password_hash TEXT NOT NULL,
  creado TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS pedidos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  codigo TEXT NOT NULL UNIQUE,
  cliente_id INTEGER REFERENCES clientes(id),
  cliente TEXT NOT NULL,
  contacto TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'pendiente',
  total INTEGER NOT NULL,
  dias_entrega INTEGER NOT NULL,
  creado TEXT NOT NULL,
  actualizado TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS lineas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pedido_id INTEGER NOT NULL REFERENCES pedidos(id),
  producto_id INTEGER NOT NULL REFERENCES productos(id),
  cantidad INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario INTEGER NOT NULL
);
`;

const SELECT_PRODUCTO = `
SELECT p.id, p.ref, p.nombre, p.marca, p.categoria, p.material, p.precio, p.stock,
       p.dias_entrega AS dias, p.descripcion, p.imagen, pr.nombre AS proveedor,
       (p.stock > 0) AS disponible
FROM productos p JOIN proveedores pr ON pr.id = p.proveedor_id`;

function aProducto(f) { return f ? { ...f, disponible: !!f.disponible } : null; }

function abrirBase(archivo) {
  if (archivo !== ':memory:') fs.mkdirSync(path.dirname(archivo), { recursive: true });
  const db = new DatabaseSync(archivo);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec(ESQUEMA);
  const columnasPedido = db.prepare('PRAGMA table_info(pedidos)').all();
  if (!columnasPedido.some((c) => c.name === 'cliente_id')) {
    db.exec('ALTER TABLE pedidos ADD COLUMN cliente_id INTEGER REFERENCES clientes(id)');
  }
  return db;
}

function sembrar(db) {
  let nuevos = 0;
  const insProv = db.prepare('INSERT OR IGNORE INTO proveedores (nombre) VALUES (?)');
  const idProv = db.prepare('SELECT id FROM proveedores WHERE nombre = ?');
  const ins = db.prepare(`INSERT OR IGNORE INTO productos (ref,nombre,marca,categoria,material,precio,stock,dias_entrega,descripcion,imagen,proveedor_id)
                          VALUES (?,?,?,?,?,?,?,?,?,?,?)`);
  const actualizaImagen = db.prepare('UPDATE productos SET imagen = ? WHERE ref = ?');
  db.exec('BEGIN');
  try {
    for (const p of datos) {
      insProv.run(p.proveedor);
      const prov = idProv.get(p.proveedor);
      nuevos += Number(ins.run(p.ref, p.nombre, p.marca, p.categoria, p.material, p.precio, p.stock, p.dias, p.descripcion, p.imagen, prov.id).changes);
      actualizaImagen.run(p.imagen, p.ref);
    }
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; }
  return nuevos;
}

function crearRepositorio(db, ahora = () => new Date()) {
  const iso = () => ahora().toISOString();

  function listarProductos(f = {}) {
    const where = []; const args = [];
    if (f.texto) { where.push('LOWER(p.nombre) LIKE ?'); args.push('%' + String(f.texto).toLowerCase() + '%'); }
    if (f.categoria) { where.push('p.categoria = ?'); args.push(f.categoria); }
    if (f.proveedor) { where.push('pr.nombre = ?'); args.push(f.proveedor); }
    if (f.material) { where.push('p.material = ?'); args.push(f.material); }
    if (f.soloDisponibles) where.push('p.stock > 0');
    const sql = SELECT_PRODUCTO + (where.length ? ' WHERE ' + where.join(' AND ') : '') + ' ORDER BY p.id';
    return db.prepare(sql).all(...args).map(aProducto);
  }
  const obtenerProducto = (id) => aProducto(db.prepare(SELECT_PRODUCTO + ' WHERE p.id = ?').get(id));
  const listarProveedores = () => db.prepare('SELECT id, nombre FROM proveedores ORDER BY nombre').all();

  function crearCliente({ nombre, email, password_hash }) {
    try {
      const r = db.prepare('INSERT INTO clientes (nombre,email,password_hash,creado) VALUES (?,?,?,?)')
        .run(nombre, email, password_hash, iso());
      const id = Number(r.lastInsertRowid);
      db.prepare('UPDATE pedidos SET cliente_id = ? WHERE LOWER(contacto) = LOWER(?) AND cliente_id IS NULL').run(id, email);
      return { id, nombre, email };
    } catch (e) {
      if (String(e.message).includes('UNIQUE')) throw new ErrorNegocio('Ya existe una cuenta con ese correo. Inicia sesión.', 'CORREO_REGISTRADO', 409);
      throw e;
    }
  }
  const obtenerClientePorCorreo = (email) => db.prepare('SELECT id,nombre,email,password_hash FROM clientes WHERE email = ? COLLATE NOCASE').get(email) || null;
  const listarPedidosCliente = (clienteId) => db.prepare('SELECT * FROM pedidos WHERE cliente_id = ? ORDER BY id DESC').all(clienteId)
    .map((p) => ({ ...p, lineas: lineasDe(p.id) }));

  function actualizarProducto(id, cambios) {
    const p = obtenerProducto(id);
    if (!p) throw new ErrorNegocio('El producto no existe.', 'PRODUCTO_NO_EXISTE', 404);
    const precio = cambios.precio !== undefined ? cambios.precio : p.precio;
    const stock = cambios.stock !== undefined ? cambios.stock : p.stock;
    db.prepare('UPDATE productos SET precio = ?, stock = ? WHERE id = ?').run(precio, stock, id);
    return obtenerProducto(id);
  }

  function codigoSiguiente() {
    const { m } = db.prepare('SELECT COALESCE(MAX(id),0) AS m FROM pedidos').get();
    return 'PED-' + String(1000 + m + 1);
  }

  /** Crea el pedido de forma atómica: si una línea falla, no se descuenta nada. */
  function crearPedido({ cliente, contacto, lineas, cliente_id = null }) {
    db.exec('BEGIN IMMEDIATE');
    try {
      let total = 0; let dias = 0;
      const detalle = lineas.map((l) => {
        const p = obtenerProducto(l.producto_id);
        validarDisponibilidad(p, l.cantidad);
        total += p.precio * l.cantidad;
        dias = Math.max(dias, p.dias);
        return { p, cantidad: l.cantidad };
      });
      const codigo = codigoSiguiente();
      const t = iso();
      const r = db.prepare('INSERT INTO pedidos (codigo,cliente_id,cliente,contacto,estado,total,dias_entrega,creado,actualizado) VALUES (?,?,?,?,?,?,?,?,?)')
        .run(codigo, cliente_id, cliente, contacto, 'pendiente', total, dias, t, t);
      const insL = db.prepare('INSERT INTO lineas (pedido_id,producto_id,cantidad,precio_unitario) VALUES (?,?,?,?)');
      const desc = db.prepare('UPDATE productos SET stock = stock - ? WHERE id = ?');
      for (const d of detalle) {
        insL.run(r.lastInsertRowid, d.p.id, d.cantidad, d.p.precio);
        desc.run(d.cantidad, d.p.id);
      }
      db.exec('COMMIT');
      return obtenerPedido(codigo);
    } catch (e) { db.exec('ROLLBACK'); throw e; }
  }

  function lineasDe(pedidoId) {
    return db.prepare(`SELECT l.producto_id, p.nombre, p.ref, l.cantidad, l.precio_unitario
                       FROM lineas l JOIN productos p ON p.id = l.producto_id WHERE l.pedido_id = ? ORDER BY l.id`).all(pedidoId);
  }
  function obtenerPedido(codigo) {
    const p = db.prepare('SELECT * FROM pedidos WHERE codigo = ?').get(codigo);
    return p ? { ...p, lineas: lineasDe(p.id) } : null;
  }
  const listarPedidos = () => db.prepare('SELECT * FROM pedidos ORDER BY id DESC').all()
    .map((p) => ({ ...p, lineas: lineasDe(p.id) }));

  function cambiarEstado(codigo, nuevo) {
    db.exec('BEGIN IMMEDIATE');
    try {
      const p = obtenerPedido(codigo);
      if (!p) throw new ErrorNegocio('El pedido no existe.', 'PEDIDO_NO_EXISTE', 404);
      validarTransicion(p.estado, nuevo);
      if (nuevo === 'cancelado') {
        const dev = db.prepare('UPDATE productos SET stock = stock + ? WHERE id = ?');
        p.lineas.forEach((l) => dev.run(l.cantidad, l.producto_id));
      }
      db.prepare('UPDATE pedidos SET estado = ?, actualizado = ? WHERE id = ?').run(nuevo, iso(), p.id);
      db.exec('COMMIT');
      return obtenerPedido(codigo);
    } catch (e) { db.exec('ROLLBACK'); throw e; }
  }

  function metricas() {
    const porEstado = db.prepare('SELECT estado, COUNT(*) AS n FROM pedidos GROUP BY estado').all();
    const ingresos = db.prepare("SELECT COALESCE(SUM(total),0) AS t FROM pedidos WHERE estado IN ('confirmado','entregado')").get().t;
    const total = db.prepare('SELECT COUNT(*) AS n FROM pedidos').get().n;
    const entregados = porEstado.find((e) => e.estado === 'entregado');
    const cancelados = porEstado.find((e) => e.estado === 'cancelado');
    const top = db.prepare(`SELECT p.nombre, SUM(l.cantidad) AS unidades FROM lineas l
      JOIN productos p ON p.id = l.producto_id JOIN pedidos pe ON pe.id = l.pedido_id
      WHERE pe.estado != 'cancelado' GROUP BY p.id ORDER BY unidades DESC LIMIT 5`).all();
    const stockBajo = db.prepare('SELECT id, nombre, stock FROM productos WHERE stock <= 5 ORDER BY stock, nombre').all();
    return {
      pedidos_total: total,
      ingresos_cop: ingresos,
      pedidos_por_estado: porEstado,
      tasa_cancelacion: total ? Number(((cancelados ? cancelados.n : 0) / total).toFixed(3)) : 0,
      tasa_entrega: total ? Number(((entregados ? entregados.n : 0) / total).toFixed(3)) : 0,
      mas_pedidos: top,
      stock_bajo: stockBajo
    };
  }

  const baseViva = () => db.prepare('SELECT 1 AS ok').get().ok === 1;

  return { listarProductos, obtenerProducto, listarProveedores, crearCliente, obtenerClientePorCorreo, listarPedidosCliente, actualizarProducto, crearPedido, obtenerPedido, listarPedidos, cambiarEstado, metricas, baseViva };
}

module.exports = { abrirBase, sembrar, crearRepositorio };
