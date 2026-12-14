'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const { ErrorNegocio, validarPedido, validarProducto } = require('./reglas');
const { crearAuth, crearLimitador, hashClaveCliente, verificarClaveCliente } = require('./auth');
const { crearLogger } = require('./logger');
const { crearServicioTasa } = require('./tasa');

const RAIZ = path.join(__dirname, '..');
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon'
};
const COMPRIMIBLES = new Set(['.html', '.css', '.js', '.json', '.svg', '.xml', '.txt', '.webmanifest']);
const DIRS_PUBLICOS = new Set(['css', 'js', 'img']);
const CSP = "default-src 'self'; script-src 'self' https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'";

function crearApp({ repo, config, log = crearLogger('info'), tasa, auth, limitarLogin, ahora = () => Date.now() }) {
  auth = auth || crearAuth({ usuario: config.adminUsuario, clave: config.adminClave, secreto: config.secretoToken });
  tasa = tasa || crearServicioTasa({ url: config.tasaUrl, timeoutMs: config.tasaTimeoutMs, log });
  limitarLogin = limitarLogin || crearLimitador();
  const inicio = ahora();

  const cabecerasBase = {
    'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': CSP
  };
  function json(res, estado, cuerpo) {
    const data = JSON.stringify(cuerpo);
    res.writeHead(estado, { ...cabecerasBase, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(data);
  }
  function leerCuerpo(req) {
    return new Promise((resolve, reject) => {
      let data = ''; let largo = 0;
      req.on('data', (c) => {
        largo += c.length;
        if (largo > 50_000) { reject(new ErrorNegocio('La solicitud es demasiado grande.', 'CUERPO_GRANDE', 413)); req.destroy(); }
        else data += c;
      });
      req.on('end', () => {
        if (!data) return resolve({});
        try { resolve(JSON.parse(data)); } catch { reject(new ErrorNegocio('El cuerpo debe ser JSON válido.', 'JSON_INVALIDO', 400)); }
      });
    });
  }
  function exigirAdmin(req) {
    const h = req.headers.authorization || '';
    const sesion = auth.verificar(h.startsWith('Bearer ') ? h.slice(7) : '');
    if (!sesion) throw new ErrorNegocio('Inicia sesión como administrador para continuar.', 'NO_AUTORIZADO', 401);
    return sesion;
  }

  async function api(req, res, url) {
    const m = req.method; const p = url.pathname; const q = url.searchParams;
    let r;
    if (m === 'GET' && p === '/api/productos') {
      return json(res, 200, repo.listarProductos({
        texto: q.get('texto') || '', categoria: q.get('categoria') || '', proveedor: q.get('proveedor') || '',
        material: q.get('material') || '', soloDisponibles: q.get('soloDisponibles') === '1'
      }));
    }
    if (m === 'GET' && (r = p.match(/^\/api\/productos\/(\d+)$/))) {
      const prod = repo.obtenerProducto(Number(r[1]));
      if (!prod) throw new ErrorNegocio('El producto no existe.', 'PRODUCTO_NO_EXISTE', 404);
      return json(res, 200, prod);
    }
    if (m === 'GET' && p === '/api/proveedores') return json(res, 200, repo.listarProveedores());
    if (m === 'GET' && p === '/api/tasa') return json(res, 200, await tasa.obtener());
    if (m === 'POST' && p === '/api/clientes/registro') {
      if (!config.secretoToken) throw new ErrorNegocio('El sistema de cuentas no está configurado en el servidor.', 'CUENTAS_INACTIVAS', 503);
      const c = await leerCuerpo(req);
      const nombre = typeof c.nombre === 'string' ? c.nombre.trim() : '';
      const email = typeof c.email === 'string' ? c.email.trim().toLowerCase() : '';
      const password = typeof c.password === 'string' ? c.password : '';
      if (nombre.length < 3 || nombre.length > 80) throw new ErrorNegocio('Escribe tu nombre completo (entre 3 y 80 caracteres).', 'DATOS_INVALIDOS', 400);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ErrorNegocio('Escribe un correo válido.', 'EMAIL_INVALIDO', 400);
      if (password.length < 8 || password.length > 128) throw new ErrorNegocio('La contraseña debe tener al menos 8 caracteres.', 'CLAVE_INVALIDA', 400);
      const cliente = repo.crearCliente({ nombre, email, password_hash: hashClaveCliente(password) });
      return json(res, 201, { token: auth.crearSesionCliente(cliente), cliente });
    }
    if (m === 'POST' && p === '/api/clientes/login') {
      if (!config.secretoToken) throw new ErrorNegocio('El sistema de cuentas no está configurado en el servidor.', 'CUENTAS_INACTIVAS', 503);
      const c = await leerCuerpo(req);
      const email = typeof c.email === 'string' ? c.email.trim().toLowerCase() : '';
      const cliente = repo.obtenerClientePorCorreo(email);
      if (!cliente || !verificarClaveCliente(c.password || '', cliente.password_hash)) {
        throw new ErrorNegocio('Correo o contraseña incorrectos.', 'CREDENCIALES', 401);
      }
      const perfil = { id: cliente.id, nombre: cliente.nombre, email: cliente.email };
      return json(res, 200, { token: auth.crearSesionCliente(perfil), cliente: perfil });
    }
    if (m === 'GET' && p === '/api/clientes/pedidos') {
      const h = req.headers.authorization || '';
      const sesion = auth.verificarSesionCliente(h.startsWith('Bearer ') ? h.slice(7) : '');
      if (!sesion) throw new ErrorNegocio('Inicia sesión para consultar tus pedidos.', 'NO_AUTORIZADO', 401);
      return json(res, 200, repo.listarPedidosCliente(sesion.id));
    }
    if (m === 'POST' && p === '/api/pedidos') {
      const datos = validarPedido(await leerCuerpo(req));
      const h = req.headers.authorization || '';
      const sesion = auth.verificarSesionCliente(h.startsWith('Bearer ') ? h.slice(7) : '');
      if (h.startsWith('Bearer ') && !sesion) throw new ErrorNegocio('Tu sesión de cliente venció. Inicia sesión de nuevo.', 'NO_AUTORIZADO', 401);
      if (sesion) { datos.cliente = sesion.nombre; datos.contacto = sesion.email; datos.cliente_id = sesion.id; }
      const pedido = repo.crearPedido(datos);
      log.info('pedido_creado', { codigo: pedido.codigo, lineas: pedido.lineas.length, total: pedido.total });
      return json(res, 201, pedido);
    }
    if (m === 'GET' && (r = p.match(/^\/api\/pedidos\/(PED-\d+)$/))) {
      const ped = repo.obtenerPedido(r[1]);
      // Se exige el correo del pedido: así un código adivinado no expone datos de otra persona.
      if (!ped || String(q.get('contacto') || '').toLowerCase() !== ped.contacto.toLowerCase()) {
        throw new ErrorNegocio('No encontramos un pedido con ese código y correo.', 'PEDIDO_NO_EXISTE', 404);
      }
      return json(res, 200, ped);
    }
    if (m === 'POST' && p === '/api/admin/login') {
      const ip = req.socket.remoteAddress || 'ip';
      if (!limitarLogin(ip)) throw new ErrorNegocio('Demasiados intentos. Espera un minuto e inténtalo de nuevo.', 'DEMASIADOS_INTENTOS', 429);
      const c = await leerCuerpo(req);
      if (!auth.activo) throw new ErrorNegocio('El panel no está configurado en este servidor (faltan ADMIN_PASSWORD y TOKEN_SECRET).', 'PANEL_INACTIVO', 503);
      const token = auth.login(c.usuario, c.clave);
      if (!token) { log.warn('login_fallido', { ip }); throw new ErrorNegocio('Usuario o contraseña incorrectos.', 'CREDENCIALES', 401); }
      log.info('login_ok', {});
      return json(res, 200, { token });
    }
    if (p.startsWith('/api/admin/')) {
      exigirAdmin(req);
      if (m === 'GET' && p === '/api/admin/pedidos') return json(res, 200, repo.listarPedidos());
      if (m === 'GET' && p === '/api/admin/metricas') return json(res, 200, repo.metricas());
      if (m === 'PATCH' && (r = p.match(/^\/api\/admin\/pedidos\/(PED-\d+)$/))) {
        const c = await leerCuerpo(req);
        const ped = repo.cambiarEstado(r[1], c.estado);
        log.info('pedido_estado', { codigo: ped.codigo, estado: ped.estado });
        return json(res, 200, ped);
      }
      if (m === 'PATCH' && (r = p.match(/^\/api\/admin\/productos\/(\d+)$/))) {
        const c = await leerCuerpo(req);
        validarProducto(c, true);
        const prod = repo.actualizarProducto(Number(r[1]), c);
        log.info('producto_editado', { id: prod.id });
        return json(res, 200, prod);
      }
    }
    throw new ErrorNegocio('Ruta no encontrada.', 'NO_ENCONTRADA', 404);
  }

  function estatico(req, res, url) {
    let rel = decodeURIComponent(url.pathname);
    if (rel === '/') rel = '/index.html';
    const partes = rel.split('/').filter(Boolean);
    const archivoRaiz = partes.length === 1 && /\.(html|xml|txt|webmanifest)$/.test(partes[0]) || partes[0] === 'sw.js' && partes.length === 1;
    const dirPublico = partes.length > 1 && DIRS_PUBLICOS.has(partes[0]);
    if (!(archivoRaiz || dirPublico) || partes.includes('..')) return false;
    const ruta = path.join(RAIZ, ...partes);
    if (!ruta.startsWith(RAIZ) || !fs.existsSync(ruta) || !fs.statSync(ruta).isFile()) return false;
    const ext = path.extname(ruta);
    const cab = { ...cabecerasBase, 'Content-Type': TIPOS[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' || partes[0] === 'sw.js' ? 'no-cache' : 'public, max-age=86400' };
    let cuerpo = fs.readFileSync(ruta);
    if (COMPRIMIBLES.has(ext) && /gzip/.test(req.headers['accept-encoding'] || '')) {
      cuerpo = zlib.gzipSync(cuerpo); cab['Content-Encoding'] = 'gzip'; cab.Vary = 'Accept-Encoding';
    }
    res.writeHead(200, cab); res.end(cuerpo);
    return true;
  }

  return http.createServer(async (req, res) => {
    const t0 = Date.now();
    let url;
    try { url = new URL(req.url, 'http://localhost'); } catch {
      return json(res, 400, { error: { codigo: 'URL_INVALIDA', mensaje: 'La dirección solicitada no es válida.' } });
    }
    try {
      if (req.method === 'GET' && url.pathname === '/health') {
        let db = false; try { db = repo.baseViva(); } catch { db = false; }
        return json(res, db ? 200 : 503, {
          estado: db ? 'ok' : 'degradado', base_de_datos: db ? 'ok' : 'falla',
          version: config.version, commit: config.commit, activo_segundos: Math.round((ahora() - inicio) / 1000)
        });
      }
      if (url.pathname.startsWith('/api/')) await api(req, res, url);
      else if (req.method === 'GET' && estatico(req, res, url)) { /* servido */ }
      else json(res, 404, { error: { codigo: 'NO_ENCONTRADA', mensaje: 'Ruta no encontrada.' } });
    } catch (e) {
      if (e instanceof ErrorNegocio) {
        json(res, e.estado, { error: { codigo: e.codigo, mensaje: e.message, detalle: e.detalle } });
      } else {
        log.error('error_interno', { ruta: url.pathname, mensaje: e.message });
        json(res, 500, { error: { codigo: 'ERROR_INTERNO', mensaje: 'Ocurrió un error inesperado. Inténtalo de nuevo en unos minutos.' } });
      }
    } finally {
      if (url.pathname.startsWith('/api/') || url.pathname === '/health') {
        log.info('peticion', { metodo: req.method, ruta: url.pathname, estado: res.statusCode, ms: Date.now() - t0 });
      }
    }
  });
}
module.exports = { crearApp };
