'use strict';
// Reglas de negocio puras (sin base de datos ni HTTP) para poder probarlas aisladas.

class ErrorNegocio extends Error {
  constructor(mensaje, codigo = 'REGLA_NEGOCIO', estado = 422, detalle = null) {
    super(mensaje);
    this.codigo = codigo;
    this.estado = estado;
    this.detalle = detalle;
  }
}

const MAX_POR_LINEA = 99;
const ESTADOS = ['pendiente', 'confirmado', 'entregado', 'cancelado'];
// Regla 2: transiciones permitidas del pedido.
const TRANSICIONES = {
  pendiente: ['confirmado', 'cancelado'],
  confirmado: ['entregado', 'cancelado'],
  entregado: [],
  cancelado: []
};

/** Regla 1: no se vende un producto agotado ni más unidades que el stock. */
function validarDisponibilidad(producto, cantidad) {
  if (!producto) throw new ErrorNegocio('El producto no existe.', 'PRODUCTO_NO_EXISTE', 404);
  if (!producto.disponible || producto.stock <= 0) {
    throw new ErrorNegocio(`"${producto.nombre}" está agotado y no se puede pedir.`, 'AGOTADO');
  }
  if (cantidad > producto.stock) {
    throw new ErrorNegocio(
      `Solo quedan ${producto.stock} unidades de "${producto.nombre}"; reduce la cantidad a ${producto.stock} o menos.`,
      'STOCK_INSUFICIENTE', 422, { producto_id: producto.id, stock: producto.stock }
    );
  }
}

/** Regla 2: un pedido solo cambia de estado por transiciones permitidas. */
function validarTransicion(actual, nuevo) {
  if (!ESTADOS.includes(nuevo)) {
    throw new ErrorNegocio(`Estado desconocido "${nuevo}". Usa: ${ESTADOS.join(', ')}.`, 'ESTADO_INVALIDO', 400);
  }
  if (!(TRANSICIONES[actual] || []).includes(nuevo)) {
    throw new ErrorNegocio(`Un pedido "${actual}" no puede pasar a "${nuevo}".`, 'TRANSICION_INVALIDA');
  }
}

/** Regla 3 (datos): valida el cuerpo de un pedido y devuelve líneas normalizadas. */
function validarPedido(cuerpo) {
  const errores = [];
  const c = cuerpo || {};
  const cliente = typeof c.cliente === 'string' ? c.cliente.trim() : '';
  const contacto = typeof c.contacto === 'string' ? c.contacto.trim() : '';
  if (cliente.length < 3) errores.push('Escribe el nombre del cliente (mínimo 3 letras).');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contacto)) errores.push('Escribe un correo de contacto válido, por ejemplo nombre@dominio.com.');
  if (!Array.isArray(c.lineas) || c.lineas.length === 0) errores.push('El pedido debe tener al menos un producto.');
  const vistos = new Set();
  const lineas = [];
  (Array.isArray(c.lineas) ? c.lineas : []).forEach((l, i) => {
    const pid = Number(l && l.producto_id);
    const cant = Number(l && l.cantidad);
    if (!Number.isInteger(pid) || pid <= 0) errores.push(`Línea ${i + 1}: indica un producto válido.`);
    else if (vistos.has(pid)) errores.push(`Línea ${i + 1}: el producto ${pid} está repetido; suma las cantidades en una sola línea.`);
    else vistos.add(pid);
    if (!Number.isInteger(cant) || cant < 1 || cant > MAX_POR_LINEA) {
      errores.push(`Línea ${i + 1}: la cantidad debe ser un entero entre 1 y ${MAX_POR_LINEA}.`);
    }
    lineas.push({ producto_id: pid, cantidad: cant });
  });
  if (errores.length) throw new ErrorNegocio('Revisa los datos del pedido.', 'DATOS_INVALIDOS', 400, errores);
  return { cliente, contacto, lineas };
}

function validarProducto(cuerpo, parcial = false) {
  const errores = [];
  const c = cuerpo || {};
  if (!parcial || c.precio !== undefined) {
    if (!Number.isInteger(c.precio) || c.precio <= 0) errores.push('El precio debe ser un entero mayor que 0 (pesos).');
  }
  if (!parcial || c.stock !== undefined) {
    if (!Number.isInteger(c.stock) || c.stock < 0) errores.push('El stock debe ser un entero mayor o igual que 0.');
  }
  if (errores.length) throw new ErrorNegocio('Revisa los datos del producto.', 'DATOS_INVALIDOS', 400, errores);
}

module.exports = { ErrorNegocio, ESTADOS, TRANSICIONES, MAX_POR_LINEA, validarDisponibilidad, validarTransicion, validarPedido, validarProducto };
